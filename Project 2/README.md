# Accel Athletics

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


### Static hosting fallback

If Pages serves the repository source instead of the Actions artifact, `index.html` automatically loads the compiled app in `public/standalone` and the images in `public/images`. The normal Vite dev server and Actions build still use `src/main.jsx`. After editing the storefront, regenerate the fallback with `npm run build:standalone` and commit its two generated files with your source changes.

## Product image references

The following corrected catalog images are stored locally in `public/images` rather than hotlinked. They depict the intended shoe models. Review permissions before using third-party product photography outside this classroom project.

- `fresh-foam-1080.jpg`: [New Balance product listing](https://www.newbalance.co.il/he/Shoes_BTS/W1080V14-25.html).
- `fuelcell-rebel-v4.jpg`: [Endource product listing](https://www.endource.com/product/new-balance-fuelcell-rebel-v4-trainers/Z63nybp_1gAB5csz).
- `quest-4-gtx.jpg`: [Outdoors Inc product listing](https://www.outdoorsinc.com/products/mn-quest-4-gtx).
- `adidas-recovery-slide.jpg`: [adidas slide listing](https://store.shopping.yahoo.co.jp/snkrs-aclo/ad-288022.html).
