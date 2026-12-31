# Aadim Innovation — Others Pages

A beginner-friendly React website with the old Home, shop, practice and account pages. This branch (`main`) contains only these pages inside `src/components/others/`. The Student Management System lives on the separate `student-management` branch.

See [`DEVELOPMENT_PHASES.md`](./DEVELOPMENT_PHASES.md) for the full development phase document.

## 1. How to run

```bash
npm install
npm run dev
```

Open the link shown in the terminal, usually `http://localhost:5173/`.

Other commands:

```bash
npm run build
npm run preview
npm run lint
```

## 2. Technologies used

| Tool | Purpose |
|---|---|
| React | Builds pages from components |
| Vite | Runs the development server and builds the app |
| React Router | Handles links and page URLs |
| CSS | Styles the pages through `src/index.css` and `src/components/others/legacy.css` |

## 3. Project structure

```text
my-react-app/
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── README.md
├── public/
│   ├── favicon.svg
│   └── photo.svg
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── data/
    │   └── products.jsx
    └── components/
        └── others/
            ├── LegacyLayout.jsx
            ├── Header.jsx
            ├── Footer.jsx
            ├── ScrollToHash.jsx
            ├── Hero.jsx
            ├── About.jsx
            ├── Features.jsx
            ├── Product.jsx
            ├── Contact.jsx
            ├── DetailPage.jsx
            ├── Popup.jsx
            ├── SelectedProduct.jsx
            ├── Register.jsx
            ├── Profile.jsx
            ├── State.jsx
            ├── Rendering.jsx
            ├── UseEffect.jsx
            ├── SectionHeading.jsx
            ├── legacy.css
            ├── Product.css
            ├── Profile.css
            ├── Register.css
            ├── Rendering.css
            └── State.css
```

All pages for this branch live inside `src/components/others/`.

## 4. Routes

| URL | Page | Components |
|---|---|---|
| `/` | Redirects to `/home` | `Navigate` |
| `/home` | Home (main page) | `LegacyLayout` + `Hero`, `About`, `Features`, `Product`, `Contact` |
| `/about` | About | `About` |
| `/features` | Services | `Features` |
| `/products` | Products | `Product` |
| `/contact` | Contact | `Contact` |
| `/detail-page/:index` | Product details | `DetailPage` |
| `/pop` | Product popup demo | `Popup`, `SelectedProduct` |
| `/state` | `useState` practice | `State` |
| `/render` | Rendering practice | `Rendering` |
| `/use-effect` | `useEffect` practice | `UseEffect` |
| `/register` | Registration form | `Register` |
| `/profile` | Profile page | `Profile` |
| Any other URL | Page not found | Defined in `App.jsx` |

## 5. How the app works

```text
main.jsx
   └── renders <App />
          └── BrowserRouter
                 └── Routes
                        ├── LegacyLayout
                        │      ├── ScrollToHash
                        │      ├── Header
                        │      ├── current page
                        │      └── Footer
                        └── Page not found
```

- `LegacyLayout` wraps every page with the header, footer and scroll helper.
- `LegacyLayout` imports `legacy.css`, which contains all page styles scoped under `.legacy-app`.
- `Header` links to every main page. There is no Dashboard link on this branch.
- `App.jsx` contains routes only and does not import `App.css`.

## 6. File guide

### `src/main.jsx`
Starts React and renders `<App />` inside `#root`. It also imports `index.css`.

### `src/App.jsx`
Contains `BrowserRouter`, `Routes` and `Route`. Opening `/` redirects to `/home`, the main page. Every page uses `LegacyLayout`. Unknown URLs show **Page not found** with a **Go Home** link to `/home`.

### `src/index.css`
Global reset and base styles: font, background, box sizing and input styles.

### `src/data/products.jsx`
Product list used by the Products page, Product details page and Popup page. Each product has a name, category, price, discount, rating, reviews, description and image.

### `src/components/others/LegacyLayout.jsx`
Wraps all pages with `Header`, `Footer`, `ScrollToHash` and imports `legacy.css`.

### `src/components/others/Header.jsx`
Top navigation with links to Home, About, Services, Products, Popup, State, Render, UseEffect, Contact, Register and Profile.

### `src/components/others/Footer.jsx`
Simple copyright footer.

### `src/components/others/ScrollToHash.jsx`
Scrolls to the top when the page changes and scrolls to a section when the URL has a `#hash`.

### Home sections

| File | What it shows |
|---|---|
| `Hero.jsx` | Big title, buttons and shop highlights |
| `About.jsx` | About text, photo and list |
| `Features.jsx` | Service cards |
| `Product.jsx` | Product grid from `products.jsx` with links to details |
| `Contact.jsx` | Contact form with a success message |
| `SectionHeading.jsx` | Reusable heading with eyebrow, title and subtitle |

### Other pages

| File | What it does |
|---|---|
| `DetailPage.jsx` | Product detail page for `/detail-page/:index` with quantity and cart actions |
| `Popup.jsx` | Shows products as cards and opens the selected product popup |
| `SelectedProduct.jsx` | Popup with product details, quantity and action buttons |
| `Register.jsx` | Registration form with validation; sends user data to `/profile` |
| `Profile.jsx` | Shows registered data passed from Register, or a "No User Data" message |
| `State.jsx` | `useState` practice: counter, step, name, email, age and visibility |
| `Rendering.jsx` | Lists, keys and conditional rendering examples |
| `UseEffect.jsx` | `useEffect` practice: run on change, run once, cleanup and timer |

### Styles

- `legacy.css` holds all old page styles scoped under `.legacy-app` and is imported only by `LegacyLayout.jsx`.
- `Product.css`, `Profile.css`, `Register.css`, `Rendering.css` and `State.css` keep the original page styles with selectors scoped under `.legacy-app`.

## 7. Coding style

- Functional components only.
- Hooks used: `useState`, `useEffect`, `useLocation`, `useNavigate`, `useParams`.
- Simple `if / else`, loops and helper functions are used where possible.
- No comments in active code.
- No inline SVG icons; emojis, text and image files are used instead.
- No extra libraries beyond React and React Router.
- Component and data files use `.jsx`.

## 8. Testing checklist

Run `npm run dev` and test:

1. `/` redirects to `/home`, which opens the Home page with Header, hero, about, services, products, contact and footer.
2. Header links to About, Services, Products, Contact, Register and Profile.
3. Popup, State, Render and UseEffect pages open from the header.
4. Product **View Details** opens `/detail-page/:index` and quantity buttons work.
5. Contact form shows a success message after submitting.
6. Register form validates fields and sends you to Profile.
7. Profile opened directly shows "No User Data".
8. UseEffect timer starts, resets and stops cleanly when leaving the page.
9. An unknown URL shows the Page not found screen with **Go Home**.
10. Resize the browser to mobile width — the layout stays usable.
