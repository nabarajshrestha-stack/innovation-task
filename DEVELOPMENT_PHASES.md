# Development Phases Document

## Project: Aadim Innovation — Others Pages

- **Branch:** `main`
- **Technology:** React, Vite, React Router, CSS and browser state
- **Document purpose:** Describe every development phase of the pages kept on the `main` branch in a simple format for a college report or project presentation.

---

## 1. Project Overview

This branch contains the original Home website and practice pages. All files for these pages live inside `src/components/others/`. The Student Management System is kept separately on the `student-management` branch.

### Main modules

| Module | Files | Purpose |
|---|---|---|
| Layout | `LegacyLayout.jsx`, `Header.jsx`, `Footer.jsx`, `ScrollToHash.jsx` | Shared page frame and navigation |
| Home sections | `Hero.jsx`, `About.jsx`, `Features.jsx`, `Product.jsx`, `Contact.jsx` | Home page content |
| Product pages | `Product.jsx`, `DetailPage.jsx`, `Popup.jsx`, `SelectedProduct.jsx` | Product list, details and popup |
| Account pages | `Register.jsx`, `Profile.jsx` | Registration form and profile view |
| Practice pages | `State.jsx`, `Rendering.jsx`, `UseEffect.jsx` | React hook and rendering practice |
| Shared helper | `SectionHeading.jsx` | Reusable section heading |
| Product data | `src/data/products.jsx` | Product list used by shop pages |
| Styles | `legacy.css`, page CSS files | All styles scoped under `.legacy-app` |

### Routes

| Route | Page |
|---|---|
| `/` | Redirects to `/home` |
| `/home` | Home (main page) |
| `/about` | About |
| `/features` | Services |
| `/products` | Products |
| `/contact` | Contact |
| `/detail-page/:index` | Product details |
| `/pop` | Product popup |
| `/state` | State practice |
| `/render` | Rendering practice |
| `/use-effect` | UseEffect practice |
| `/register` | Register |
| `/profile` | Profile |
| Any other URL | Page not found |

---

## 2. Development Model

The project follows a simple **phase-based development model**. Each phase has a goal, tasks and a deliverable.

```text
Phase 1: Requirement Analysis
        ↓
Phase 2: Planning
        ↓
Phase 3: Design
        ↓
Phase 4: Implementation
        ↓
Phase 5: Testing
        ↓
Phase 6: Deployment
        ↓
Phase 7: Maintenance
```

---

## 3. Phase 1 — Requirement Analysis

### Goal
Understand what the website pages must do.

### Tasks
- Build a Home page with Hero, About, Services, Products and Contact sections.
- Build a product list with prices, discounts, ratings and descriptions.
- Build product details and popup views with quantity controls.
- Build a contact form with a success message.
- Build a registration form with validation and a profile page.
- Build practice pages for `useState`, rendering and `useEffect`.
- Keep all old pages inside `src/components/others/`.
- Remove the Dashboard link and student management files from this branch.

### Deliverables
- Page list
- Feature list
- Route list
- Branch scope

### Status
Completed.

---

## 4. Phase 2 — Planning

### Goal
Plan the file structure, routes and shared layout.

### Tasks
- Keep all page files inside `src/components/others/`.
- Keep product data in `src/data/products.jsx`.
- Use `LegacyLayout` for all pages.
- Plan a shared header and footer.
- Plan a scroll helper for page changes and `#hash` links.
- Plan one scoped CSS file for the old pages.
- Do not use `App.css` or any student management files on this branch.

### Planned folder structure

```text
src/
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
        ├── Home sections
        ├── Product pages
        ├── Account pages
        ├── Practice pages
        └── CSS files
```

### Deliverables
- File plan
- Route plan
- Shared layout plan

### Status
Completed.

---

## 5. Phase 3 — Design

### Goal
Design the page layout, navigation and styles.

### Tasks
- Design the top header with the Aadim Innovation logo and page links.
- Design the Home page sections: Hero, About, Services, Products and Contact.
- Design product cards with image, category, name, price, discount, rating and View Details link.
- Design the product detail layout with quantity controls and action buttons.
- Design the product popup with an overlay and close button.
- Design the registration and profile cards.
- Design simple practice pages for state, rendering and effects.
- Design a footer with the copyright line.
- Scope all old styles under `.legacy-app` so they do not affect other branches.

### Layout flow

```text
App
└── BrowserRouter
    └── Routes
        ├── LegacyLayout
        │   ├── ScrollToHash
        │   ├── Header
        │   ├── current page
        │   └── Footer
        └── Page not found
```

### Deliverables
- Component tree
- Page layouts
- `legacy.css` and page styles

### Status
Completed.

---

## 6. Phase 4 — Implementation

### Goal
Build all pages and interactions.

### Tasks

#### 6.1 Application setup
- Create `main.jsx` and render `<App />`.
- Import global styles from `index.css`.
- Add all routes in `App.jsx`.
- Add a not found route with a Go Home link.

#### 6.2 Layout
- Create `LegacyLayout.jsx` with Header, Footer, ScrollToHash and `<Outlet />`.
- Import `legacy.css` only in `LegacyLayout.jsx`.
- Remove the Dashboard link from `Header.jsx`.

#### 6.3 Home sections
- Create `Hero.jsx` with title, text and action links.
- Create `About.jsx` with text, photo and checklist.
- Create `Features.jsx` with service cards.
- Create `Product.jsx` with a product grid from `products.jsx`.
- Create `Contact.jsx` with a form and success message.
- Create `SectionHeading.jsx` for shared headings.

#### 6.4 Product pages
- Create `DetailPage.jsx` with product details, related products, quantity controls, Add to Cart and Buy Now actions.
- Create `Popup.jsx` with product cards and a selected product popup.
- Create `SelectedProduct.jsx` with product details, quantity controls and close action.

#### 6.5 Account pages
- Create `Register.jsx` with fields, validation and navigation to Profile.
- Create `Profile.jsx` to show registered data or a No User Data message.
- Add a link back to Registration from Profile.

#### 6.6 Practice pages
- Create `State.jsx` with counter, step, name, email, age and visibility examples.
- Create `Rendering.jsx` with conditional rendering, login and role examples.
- Create `UseEffect.jsx` with run-on-change, run-once and timer cleanup examples.

### Deliverables
- Complete React app for others pages
- All routes working
- All forms and product actions working

### Status
Completed.

---

## 7. Phase 5 — Testing

### Goal
Check that every page and interaction works without errors.

### Test types

| Test | What is checked |
|---|---|
| Lint test | `npm run lint` reports no problems |
| Build test | `npm run build` creates the production build |
| Browser test | Pages and actions work in a real browser |
| Navigation test | Header links and routes open the correct page |
| Form test | Validation errors and success states work |
| Branch check | No student management files or Dashboard link on `main` |

### Browser test checklist

- `/` redirects to `/home`, which opens the Home page with Header, Hero, sections, products, Contact and Footer.
- Header has no Dashboard link.
- Home does not load `App.css`.
- About, Services, Products and Contact links open their pages.
- Contact form submits and shows a success message.
- Product details show the product and four related items.
- Product detail quantity and Add to Cart work.
- Popup page lists products and opens the selected product.
- Popup Add to Cart and Close work.
- State page opens and the counter increases.
- Rendering page opens as guest and Login changes the view.
- UseEffect page updates the title, starts the timer and hides it cleanly.
- Leaving UseEffect restores the Home title.
- Register form shows four validation errors when empty.
- Valid registration opens Profile with user data.
- Profile opened directly shows No User Data.
- `/home` opens the Home page.
- Unknown URLs show Page not found with Go Home.

### Test result

- Lint: passed
- Build: passed
- Browser checks: 31 checks passed

### Status
Completed.

---

## 8. Phase 6 — Deployment

### Goal
Prepare a clean production build and keep the repository organized.

### Tasks
- Run `npm run build`.
- Confirm the output is created in `dist/`.
- Keep only others pages on the `main` branch.
- Keep student management files on the `student-management` branch.
- Push the branch to GitHub.
- Confirm only two branches remain: `main` and `student-management`.

### Deliverables
- Production build in `dist/`
- Clean branch with others pages only
- GitHub branch `main`

### Status
Completed.

---

## 9. Phase 7 — Maintenance

### Goal
Keep the project easy to update and fix.

### Common maintenance tasks

| Task | File to change |
|---|---|
| Add a product | `src/data/products.jsx` |
| Change product details | `DetailPage.jsx` and `SelectedProduct.jsx` |
| Add a header link | `Header.jsx` and `App.jsx` |
| Add a page | `src/components/others/` and `App.jsx` |
| Change page styles | `src/components/others/legacy.css` |
| Change registration rules | `Register.jsx` |
| Change profile fields | `Profile.jsx` |

### Future improvements
- Connect the contact form to a real service.
- Add product filtering and categories.
- Add a shopping cart page.
- Connect registration and profile to a backend.
- Improve mobile navigation.

### Status
Ongoing as the project grows.

---

## 10. Phase Summary Table

| Phase | Main work | Main files | Status |
|---|---|---|---|
| 1. Requirement Analysis | Page list, routes, features | `README.md` | Completed |
| 2. Planning | Folder structure, shared layout | `App.jsx`, `src/components/others/` | Completed |
| 3. Design | Layout, product cards, popup, styles | `legacy.css` | Completed |
| 4. Implementation | Home, product, account and practice pages | `src/components/others/` | Completed |
| 5. Testing | Lint, build and browser tests | Test checklist | Completed |
| 6. Deployment | Production build and GitHub branches | `dist/`, GitHub | Completed |
| 7. Maintenance | Product, page and style updates | Project files | Ongoing |

---

## 11. Final Result

The `main` branch is a complete React website with:

- `/` redirects to `/home`, the main Home page
- About, Services, Products and Contact pages
- Product details at `/detail-page/:index`
- Product popup at `/pop`
- Registration and Profile pages
- State, Rendering and UseEffect practice pages
- Shared Header, Footer and ScrollToHash helper
- Scoped legacy styles in `legacy.css`
- No Dashboard link and no student management files
