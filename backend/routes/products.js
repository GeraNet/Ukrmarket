const express = require('express');
const { body, validationResult } = require('express-validator');
const jwt = require('jsonwebtoken');
const Product = require('../models/Product');
const User = require('../models/User');
const upload = require('../middleware/upload');
const fs = require('fs');
const path = require('path');

const router = express.Router();

// Middleware для перевірки автентифікації
const verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) {
    return res.status(401).json({ message: 'No token provided' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.userId;
    next();
  } catch(err) {
    res.status(401).json({ message: 'Invalid token' });
  }
};

// Отримати всі товари
router.get('/', async (req, res) => {
  try {
    const products = await Product.find({ isActive: true })
      .populate('seller', 'username telegramNickname city')
      .sort({ createdAt: -1 });
    
    res.json(products);
  } catch(err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Отримати товар за ID
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      { $inc: { views: 1 } },
      { new: true }
    ).populate('seller', 'username telegramNickname city email');

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.json(product);
  } catch(err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Отримати товари продавця
router.get('/seller/:userId', async (req, res) => {
  try {
    const products = await Product.find({ seller: req.params.userId })
      .populate('seller', 'username telegramNickname city');
    
    res.json(products);
  } catch(err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Створити товар
router.post('/', verifyToken, upload.array('images', 5), [
  body('title').notEmpty().withMessage('Title is required'),
  body('description').notEmpty().withMessage('Description is required'),
  body('price').isNumeric().withMessage('Price must be a number'),
  body('category').notEmpty().withMessage('Category is required'),
  body('sellerTelegram').notEmpty().withMessage('Telegram nickname is required'),
  body('sellerCity').notEmpty().withMessage('City is required')
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Перевірка наявності фото
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ message: 'At least one image is required' });
    }

    const imageFilenames = req.files.map(file => file.filename);

    const {
      title,
      description,
      price,
      currency,
      category,
      sellerTelegram,
      sellerCity,
      paymentCash,
      paymentCashCity,
      paymentMonobank,
      paymentMonobankLink,
      paymentPaypal,
      paymentPaypalLink,
      paymentOther,
      paymentOtherLink
    } = req.body;

    const product = new Product({
      title,
      description,
      price,
      currency: currency || 'EUR',
      category,
      seller: req.userId,
      sellerName: user.username,
      sellerTelegram,
      sellerCity,
      images: imageFilenames,
      paymentMethods: {
        cash: paymentCash === 'true',
        cashCity: paymentCash === 'true' ? paymentCashCity : undefined,
        monobank: paymentMonobank === 'true',
        monobankLink: paymentMonobank === 'true' ? paymentMonobankLink : undefined,
        paypal: paymentPaypal === 'true',
        paypalLink: paymentPaypal === 'true' ? paymentPaypalLink : undefined,
        other: paymentOther === 'true',
        otherLink: paymentOther === 'true' ? paymentOtherLink : undefined
      }
    });

    await product.save();

    res.status(201).json({
      message: 'Product created successfully',
      product
    });
  } catch(err) {
    // Видалити завантажені файли при помилці
    if (req.files) {
      req.files.forEach(file => {
        fs.unlink(file.path, (err) => {
          if (err) console.log(err);
        });
      });
    }
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Оновити товар
router.put('/:id', verifyToken, upload.array('images', 5), async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    // Перевірка прав доступу
    if (product.seller.toString() !== req.userId) {
      return res.status(403).json({ message: 'Not authorized to update this product' });
    }

    const {
      title,
      description,
      price,
      currency,
      category,
      sellerTelegram,
      sellerCity,
      paymentCash,
      paymentCashCity,
      paymentMonobank,
      paymentMonobankLink,
      paymentPaypal,
      paymentPaypalLink,
      paymentOther,
      paymentOtherLink
    } = req.body;

    // Оновити основні поля
    if (title) product.title = title;
    if (description) product.description = description;
    if (price) product.price = price;
    if (currency) product.currency = currency;
    if (category) product.category = category;
    if (sellerTelegram) product.sellerTelegram = sellerTelegram;
    if (sellerCity) product.sellerCity = sellerCity;

    // Оновити fото якщо виконана нова загрузка
    if (req.files && req.files.length > 0) {
      // Видалити старі фото
      product.images.forEach(image => {
        fs.unlink(path.join(__dirname, '../uploads', image), (err) => {
          if (err) console.log(err);
        });
      });
      product.images = req.files.map(file => file.filename);
    }

    // Оновити методи оплати
    product.paymentMethods = {
      cash: paymentCash === 'true',
      cashCity: paymentCash === 'true' ? paymentCashCity : undefined,
      monobank: paymentMonobank === 'true',
      monobankLink: paymentMonobank === 'true' ? paymentMonobankLink : undefined,
      paypal: paymentPaypal === 'true',
      paypalLink: paymentPaypal === 'true' ? paymentPaypalLink : undefined,
      other: paymentOther === 'true',
      otherLink: paymentOther === 'true' ? paymentOtherLink : undefined
    };

    product.updatedAt = Date.now();

    await product.save();

    res.json({
      message: 'Product updated successfully',
      product
    });
  } catch(err) {
    if (req.files) {
      req.files.forEach(file => {
        fs.unlink(file.path, (err) => {
          if (err) console.log(err);
        });
      });
    }
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Видалити товар
router.delete('/:id', verifyToken, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    // Перевірка прав доступу
    if (product.seller.toString() !== req.userId) {
      return res.status(403).json({ message: 'Not authorized to delete this product' });
    }

    // Видалити фото
    product.images.forEach(image => {
      fs.unlink(path.join(__dirname, '../uploads', image), (err) => {
        if (err) console.log(err);
      });
    });

    await Product.findByIdAndDelete(req.params.id);

    res.json({ message: 'Product deleted successfully' });
  } catch(err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Пошук товарів
router.get('/search/query', async (req, res) => {
  try {
    const { q, category } = req.query;
    
    let query = { isActive: true };

    if (q) {
      query.$or = [
        { title: { $regex: q, $options: 'i' } },
        { description: { $regex: q, $options: 'i' } }
      ];
    }

    if (category) {
      query.category = category;
    }

    const products = await Product.find(query)
      .populate('seller', 'username telegramNickname city')
      .sort({ createdAt: -1 });

    res.json(products);
  } catch(err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;
