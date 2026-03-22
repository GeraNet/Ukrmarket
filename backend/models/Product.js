const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  currency: {
    type: String,
    enum: ['EUR', 'UAH'],
    default: 'EUR'
  },
  category: {
    type: String,
    required: true
  },
  seller: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  sellerName: {
    type: String,
    required: true
  },
  sellerTelegram: {
    type: String,
    required: true
  },
  sellerCity: {
    type: String,
    required: true
  },
  images: [{
    type: String
  }],
  paymentMethods: {
    cash: {
      type: Boolean,
      default: false
    },
    cashCity: {
      type: String,
      required: false
    },
    monobank: {
      type: Boolean,
      default: false
    },
    monobankLink: {
      type: String,
      required: false
    },
    paypal: {
      type: Boolean,
      default: false
    },
    paypalLink: {
      type: String,
      required: false
    },
    other: {
      type: Boolean,
      default: false
    },
    otherLink: {
      type: String,
      required: false
    }
  },
  isActive: {
    type: Boolean,
    default: true
  },
  views: {
    type: Number,
    default: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Product', productSchema);
