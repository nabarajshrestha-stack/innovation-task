# Development Phases Document

## Project: Aadim Innovation — Home + Student Dashboard

- **Branch:** `main`
- **Technology:** React, Vite, React Router, CSS and browser `localStorage`
- **Document purpose:** Describe every development phase of the pages on the `main` branch in a simple format for a college report or project presentation.

---

## 1. Project Overview

The `main` branch contains the original Home website and practice pages inside `src/components/others/`, plus the Student Management Dashboard at `/dashboard` inside `src/components/student-management/`. The separate `student-management` branch keeps only the Student Management System with the Dashboard at `/`.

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
| Styles | `legacy.css`, page CSS files | Old page styles scoped under `.legacy-app` |
| Student layout | `AppLayout.jsx` | Student header, navigation, modal and toast |
| Student pages | `DashboardPage.jsx`, `StudentsPage.jsx`, `AddStudentPage.jsx`, `EditStudentPage.jsx` | Dashboard CRUD routes |
| Student components | `Dashboard.jsx`, `StudentList.jsx`, `StudentForm.jsx`, `StudentDetails.jsx` | Student UI |
| Student state | `StudentContext.jsx`, `StudentProvider.jsx`, `studentData.jsx` | Shared data, validation, `localStorage` |
| Dashboard styles | `App.css` | Dashboard styling |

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
| `/dashboard` | Student Dashboard |
| `/dashboard/students` | All Students |
| `/dashboard/students/add` | Add Student |
| `/dashboard/students/:studentId/edit` | Edit Student |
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
- Add the Student Management Dashboard at `/dashboard` with BCA, CSIT, BBA and BBM courses.
- Make `/` redirect to `/home` as the main page.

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
- Keep old styles in `legacy.css` and student Dashboard styles in `App.css`.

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

#### 6.7 Student Dashboard
- Add `StudentProvider` and student context.
- Add student data loading with `localStorage`.
- Add Dashboard, All Students, Add Student and Edit Student routes under `/dashboard`.
- Add the student form, list, details modal and toast.
- Add course options: BCA, CSIT, BBA and BBM.
- Add Dashboard link in the Header and Home link in the student navigation.
- Add `App.css` for Dashboard styles.

### Deliverables
- Complete React app with others pages and Student Dashboard
- All routes working
- All forms, product actions and student CRUD actions working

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
| Branch check | `main` has Home at `/home` and Dashboard at `/dashboard`; `student-management` stays student-only |

### Browser test checklist

- `/` redirects to `/home`, which opens the Home page with Header, Hero, sections, products, Contact and Footer.
- Header has a Dashboard link to `/dashboard`.
- `/home` uses `LegacyLayout` and `legacy.css`.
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
- `/dashboard` opens the student Dashboard.
- Student add, view, edit, delete, search, filter and reload persistence work.
- Dashboard has BCA, CSIT, BBA and BBM courses.

### Test result

- Lint: passed
- Build: passed
- Others browser checks: 32 checks passed
- Dashboard browser checks: 23 checks passed

### Status
Completed.

---

## 8. Phase 6 — Deployment

### Goal
Prepare a clean production build and keep the repository organized.

### Tasks
- Run `npm run build`.
- Confirm the output is created in `dist/`.
- Keep others pages and the `/dashboard` student section on the `main` branch.
- Keep the `student-management` branch student-only with root routes.
- Push the branch to GitHub.
- Confirm only two branches remain: `main` and `student-management`.

### Deliverables
- Production build in `dist/`
- Working `main` branch with `/home` and `/dashboard`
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
- Student Dashboard at `/dashboard`, `/dashboard/students`, `/dashboard/students/add` and `/dashboard/students/:studentId/edit`
- Courses BCA, CSIT, BBA and BBM
- Student add, view, edit, delete, search, filter and localStorage saving
- Shared Header, Footer and ScrollToHash helper
- Scoped legacy styles in `legacy.css` and Dashboard styles in `App.css`
