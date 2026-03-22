# Deployment Checklist

Перевірка перед розгортанням на GitHub Pages:

## Before First Push / Перед першим push

- [ ] Clone the repository locally / Клонуйте репозиторій локально
- [ ] Install dependencies: `cd frontend && npm install`
- [ ] Test locally: `npm start`
- [ ] Verify build: `npm run build`
- [ ] Check `build/` folder is created

## GitHub Repository Setup / Налаштування GitHub репозиторію

- [ ] Push code to main branch / Відправте код в main гілку
- [ ] Go to **Settings** → **Pages**
- [ ] Set **Source** to "Github Actions"
- [ ] Wait for first deployment (usually 3-5 minutes)
- [ ] Check Actions tab for build status

## Verify Deployment / Перевірка розгортання

- [ ] Visit: `https://GeraNet.github.io/Ukrmarket/`
- [ ] Homepage loads without errors
- [ ] Navigation works
- [ ] Language switcher works
- [ ] Can register new user
- [ ] Can add product with image
- [ ] Can view products
- [ ] Telegram button works
- [ ] Legal pages load (Datenschutz, Impressum)

## Testing Features / Тестування функцій

### User Registration / Реєстрація користувача
- [ ] Can register with username and password
- [ ] Password validation works (min 6 chars)
- [ ] Username validation works (min 3 chars)
- [ ] Duplicate username is rejected
- [ ] User is logged in after registration

### Product Management / Управління товарами
- [ ] Can create product with all fields
- [ ] Image upload works (at least 1 required)
- [ ] Can add up to 5 images
- [ ] Payment methods selection works
- [ ] Product appears in "My Products"
- [ ] Product appears in main listing
- [ ] Can delete product
- [ ] Search works
- [ ] Category filter works

### Telegram Integration / Інтеграція з Telegram
- [ ] Telegram username field is required
- [ ] Telegram button opens correct URL
- [ ] Button format: @username

### Multi-language / Багатомовність
- [ ] All 4 languages load correctly
- [ ] Language preference is saved
- [ ] All pages are translated
- [ ] Language selector shows flag emoji

### Payment Methods / Методи оплати
- [ ] Cash payment shows city field
- [ ] Monobank shows link field
- [ ] PayPal shows link field
- [ ] Other method shows link field
- [ ] All methods display in product details

## Performance Checks / Перевірка продуктивності

- [ ] Page loads in < 3 seconds
- [ ] Images load properly
- [ ] No console errors
- [ ] Responsive on mobile
- [ ] Responsive on tablet
- [ ] Responsive on desktop

## Browser Compatibility / Сумісність браузерів

- [ ] Chrome/Chromium
- [ ] Firefox
- [ ] Safari
- [ ] Edge

## Mobile Testing / Мобільне тестування

- [ ] Navigation works on mobile
- [ ] Forms are usable on mobile
- [ ] Images display correctly
- [ ] Touch interactions work
- [ ] Text is readable

## Security Checks / Перевірка безпеки

- [ ] HTTPS is enabled
- [ ] .nojekyll file exists
- [ ] 404.html is present
- [ ] No sensitive data in localStorage
- [ ] CSRF tokens if applicable

## Documentation / Документація

- [ ] README.md is complete
- [ ] SETUP.md has instructions
- [ ] GITHUB_PAGES.md explains deployment
- [ ] Code comments are present
- [ ] API documentation (for backend)

## Post-Deployment / Після розгортання

- [ ] Set up custom domain (optional)
- [ ] Configure DNS records (optional)
- [ ] Enable CNAME in GitHub Pages
- [ ] Add social media links
- [ ] Monitor GitHub Actions
- [ ] Check analytics

## Maintenance / Обслуговування

- [ ] Backup data regularly
- [ ] Monitor build failures
- [ ] Keep dependencies updated
- [ ] Archive old products data
- [ ] Monitor localStorage usage

---

## Quick Commands / Швидкі команди

```bash
# Development
npm start

# Build for production
npm run build

# Test build locally
cd build && npx serve -l 3000

# Check for errors
npm run build 2>&1 | grep -i error
```

## Emergency Rollback / Надзвичайний повернення

If deployment fails:
1. Check GitHub Actions logs
2. Verify package.json is correct
3. Check Node.js version compatibility
4. Delete build artifacts and rebuild
5. Push fix to main branch

---

**Last Updated**: 2024
**Status**: Ready for Production
