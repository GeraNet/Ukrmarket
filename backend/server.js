require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const path = require('path');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('uploads'));

// MongoDB conexão
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log('MongoDB error:', err));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/products', require('./routes/products'));

// Статичні файли - виставлення картинок
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Правові сторінки
app.get('/api/legal/datenschutz', (req, res) => {
  res.json({
    title: 'Datenschutzerklärung',
    content: `
# Datenschutzerklärung

## 1. Verantwortlicher
UkrMarket
Kontakt: support@ukrmarket.de

## 2. Datenverarbeitung
Wir verarbeiten Ihre personenbezogenen Daten nur zur Erfüllung von Vertragsverpflichtungen und auf Basis Ihrer Einwilligung.

## 3. Ihre Rechte
Sie haben das Recht, Auskunft über Ihre Daten zu erhalten, diese zu berichtigen oder löschen zu lassen.

## 4. Sicherheit
Ihre Daten sind durch SSL-Verschlüsselung geschützt.

## 5. Kontakt
Bei Fragen kontaktieren Sie uns unter: privacy@ukrmarket.de
    `
  });
});

app.get('/api/legal/impressum', (req, res) => {
  res.json({
    title: 'Impressum',
    content: `
# Impressum

## Betreiber
UkrMarket - Marketplace für Ukrainer in Deutschland

## Kontakt
E-Mail: info@ukrmarket.de
Telefon: +49 (0) XXX XXXXXXXXX

## Geschäftsführer
To be added

## Handelsregister
Registernummer: To be added

## Umsatzsteuer-ID
To be added

## Verantwortlich für redaktionelle Inhalte
UkrMarket Team

## Widerrufsrecht
Verbraucher haben das Recht, Verträge im Zusammenhang mit Waren zu widerrufen.
    `
  });
});

// Legal pages in other languages
app.get('/api/legal/privacy-en', (req, res) => {
  res.json({
    title: 'Privacy Policy',
    content: `
# Privacy Policy

## 1. Responsible Party
UkrMarket
Contact: support@ukrmarket.de

## 2. Data Processing
We process your personal data only to fulfill contractual obligations and based on your consent.

## 3. Your Rights
You have the right to obtain information about your data, have it corrected, or deleted.

## 4. Security
Your data is protected by SSL encryption.

## 5. Contact
For questions, contact us at: privacy@ukrmarket.de
    `
  });
});

app.get('/api/legal/privacy-uk', (req, res) => {
  res.json({
    title: 'Політика конфіденційності',
    content: `
# Політика конфіденційності

## 1. Відповідальна сторона
UkrMarket
Контакт: support@ukrmarket.de

## 2. Обробка даних
Ми обробляємо ваші персональні дані лише для виконання договірних зобов'язань та на основі вашої згоди.

## 3. Ваші права
Ви маєте право отримати інформацію про ваші дані, виправити їх або видалити.

## 4. Безпека
Ваші дані захищені шифруванням SSL.

## 5. Контакт
Для запитань звертайтеся до нас: privacy@ukrmarket.de
    `
  });
});

app.get('/api/legal/privacy-ru', (req, res) => {
  res.json({
    title: 'Политика конфиденциальности',
    content: `
# Политика конфиденциальности

## 1. Ответственная сторона
UkrMarket
Контакт: support@ukrmarket.de

## 2. Обработка данных
Мы обрабатываем ваши персональные данные только для выполнения договорных обязательств и на основе вашего согласия.

## 3. Ваши права
Вы имеете право получить информацию о ваших данных, исправить их или удалить.

## 4. Безопасность
Ваши данные защищены шифрованием SSL.

## 5. Контакт
Для вопросов обратитесь к нам: privacy@ukrmarket.de
    `
  });
});

// 404 Error handler
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Server error', error: err.message });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
