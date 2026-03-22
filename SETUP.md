# Setup Instructions / Інструкції по встановленню

## For GitHub Pages / Для GitHub Pages

### 1. Update GitHub Pages Settings
Go to your repository → Settings → Pages:
- Set Source to: Deploy from a branch
- Select branch: `gh-pages`
- Folder: `/ (root)`

### 2. (Optional) Add Custom Domain
If you have a custom domain:
- Add CNAME file in your repository
- Add domain in GitHub Pages settings

### 3. Deploy
The application will automatically deploy when you push to `main` branch.

---

## Local Development / Локальна розробка

### Prerequisites
- Node.js 18+
- npm or yarn

### Frontend Setup
```bash
cd frontend
npm install
npm start
```

The app will run on `http://localhost:3000`

### Backend Setup (Optional)
For backend development:
```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

The backend will run on `http://localhost:5000`

---

## Production Build / Продакшн збірка

```bash
cd frontend
npm run build
```

This creates an optimized build in `frontend/build/`

---

## Using the Marketplace / Користування маркетплейсом

### Registration / Реєстрація
1. Click "Register" button / Натисніть "Реєстрація"
2. Enter username and password / Введіть ім'я користувача та пароль
3. Click "Create Account" / Натисніть "Створити акаунт"

### Create a Product / Створити товар
1. Log in to your account / Увійдіть в свій акаунт
2. Click "Add Product" / Натисніть "Додати товар"
3. Fill in details:
   - Product name / Назва товару
   - Description / Опис
   - Price / Ціна
   - Currency / Валюта
   - Category / Категорія
   - Telegram username / Ім'я користувача Telegram
   - City / Місто
4. Add photos (at least 1, max 5) / Додайте фото (мінімум 1, максимум 5)
5. Select payment methods / Виберіть методи оплати
6. Click "Add Product" / Натисніть "Додати товар"

### Browse Products / Переглянути товари
1. Click "Products" / Натисніть "Товари"
2. Use search / Використовуйте пошук
3. Filter by category / Фільтруйте за категорією
4. Click on product to view details / Натисніть на товар для деталей
5. Contact seller via Telegram / Зв'яжіться з продавцем через Telegram

### My Products / Мої товари
1. Log in / Увійдіть
2. Click "My Products" / Натисніть "Мої товари"
3. View your listings / Переглянути ваші оголошення
4. Delete products / Видалити товари

### Profile / Профіль
1. Log in / Увійдіть
2. Click "Profile" / Натисніть "Профіль"
3. Update Telegram username and city / Оновіть ім'я користувача Telegram та місто
4. Click "Update Profile" / Натисніть "Оновити профіль"

---

## Features / Можливості

✅ Multi-language support (UA, EN, DE, RU) / Багатомовна підтримка
✅ User authentication / Аутентифікація користувача
✅ Product management / Управління товарами
✅ Image uploads / Завантаження зображень
✅ Payment methods / Методи оплати
✅ Telegram integration / Інтеграція з Telegram
✅ Legal pages (Datenschutz, Impressum) / Юридичні страницы
✅ Responsive design / Адаптивний дизайн

---

## Troubleshooting / Вирішення проблем

### Build fails / Збірка не вдається
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again

### Routes not working / Маршрути не працюють
- Ensure `homepage` is set in `package.json`
- Check `.nojekyll` exists in `public/`

### Images not loading / Зображення не завантажуються
- Check localStorage has image data
- Use base64 encoded images for GitHub Pages

---

## Support / Підтримка

📧 Email: info@ukrmarket.de
💬 Telegram: @UkrMarketDE
