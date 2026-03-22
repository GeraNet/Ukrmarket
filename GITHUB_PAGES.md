# GitHub Pages Configuration

This project uses GitHub Actions to automatically deploy to GitHub Pages.

## Automatic Deployment

When you push to the `main` branch, the following happens:

1. **GitHub Actions** triggers the workflow
2. **Dependencies** are installed (`npm install`)
3. **Build** is created (`npm run build`)
4. **Artifact** is uploaded to pages
5. **Deploy** happens to GitHub Pages

## Configuration

- **Branch**: `main`
- **Workflow file**: `.github/workflows/pages.yml`
- **Output directory**: `frontend/build`
- **URL**: `https://GeraNet.github.io/Ukrmarket/`

## Settings Required in GitHub

1. Go to **Settings** → **Pages**
2. Set **Source** to "GitHub Actions"
3. (Optional) Add custom domain in "Custom domain"

## Data Storage

Since GitHub Pages is static hosting, the application uses:

- **localStorage** - for user data, products, and images (as base64)
- **Client-side rendering** - all data persists in browser storage
- (Optional) Backend API - can be added separately for production

## Build Output

The React app is built to:
```
frontend/build/
├── index.html        # Main entry point
├── static/           # JS, CSS files
├── public/           # Images, manifests
└── ...
```

## Testing Locally

```bash
cd frontend
npm install
npm start          # For development
npm run build      # For production build
npm run deploy     # To deploy (requires gh-pages package)
```

## Custom Domain

To use a custom domain (e.g., `ukrmarket.de`):

1. Add CNAME record in your DNS provider pointing to `GeraNet.github.io`
2. Go to GitHub Settings → Pages
3. Enter custom domain in "Custom domain" field
4. GitHub will create a CNAME file automatically
5. Might take a few hours to propagate

## Troubleshooting

### Build fails
- Check `package.json` version compatibility
- Delete `node_modules` and reinstall
- Check Node.js version is 18+

### Routes don't work
- Ensure `homepage` in `package.json` is correct
- Check `.nojekyll` file exists in `public/`
- Verify router basename is set correctly

### Data disappears
- localStorage has limited storage (~5-10MB)
- Clear browsing data might delete data
- Consider migrating to backend for production

## Performance

- Gzip compression: Enabled by default
- Branch deployments: Available
- HTTPS: Automatic
- Caching: Configurable

## Limits

- **Storage**: 1GB per repository
- **Build time**: Up to 1 hour
- **Concurrent deployments**: 1 per workflow
- **Artifact retention**: 90 days

---

For more information, see the [GitHub Pages documentation](https://docs.github.com/en/pages).
