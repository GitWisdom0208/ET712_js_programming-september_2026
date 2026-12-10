# MyStore Athletics

A React storefront built with Vite. It includes product categories, a slideshow, product detail dialogs, and a shopping cart.

## Run locally

From the repository root:

```powershell
cd "Project 2"
npm ci
npm run dev
```

## Check a production build

```powershell
npm run build
npm run preview
```

## GitHub Pages

The workflow at `.github/workflows/deploy-project2.yml` builds this app and publishes the repository while replacing the `Project 2` folder with the generated site. The app uses relative asset paths and `HashRouter`, so the nested route works on GitHub Pages.

In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**. After pushing changes to `master`, the site will be available at:

`https://gitwisdom0208.github.io/ET712_js_programming-september_2026/Project%202/`
