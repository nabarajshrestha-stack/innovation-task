# Student Management System — Easy Code Documentation

A beginner-friendly React project that contains two parts:

1. **Home website** — the first page (`/`) with Hero, About, Services, Products and Contact.
2. **Student Management Dashboard** — at `/dashboard`, where you can add, view, edit, delete, search and filter students. All data is saved in the browser using `localStorage`.

No backend, no API, no database. Everything runs in the browser.

---

## 1. How to run the project

```bash
npm install      # only the first time
npm run dev      # start the development server
```

Open the link shown in the terminal, usually `http://localhost:5173/`.

Other commands:

```bash
npm run build    # create a production build in the dist folder
npm run preview  # preview the production build
npm run lint     # check the code for problems
```

---

## 2. Technologies used

| Tool | What it does |
|---|---|
| React | Builds the page from components |
| Vite | Starts the dev server and builds the project |
| React Router (`react-router-dom`) | Opens different pages using URLs |
| CSS | All styling (`App.css`, `index.css`, `legacy.css` and old CSS files) |
| `localStorage` | Saves student records inside the browser |

---

## 3. Project structure

```text
my-react-app/
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── App.css
    ├── index.css
    │
    ├── data/
    │   ├── studentData.jsx
    │   └── products.jsx
    │
    ├── context/
    │   ├── StudentContext.jsx
    │   └── StudentProvider.jsx
    │
    ├── pages/
    │   ├── DashboardPage.jsx
    │   ├── StudentsPage.jsx
    │   ├── AddStudentPage.jsx
    │   ├── EditStudentPage.jsx
    │   └── SettingsPage.jsx
    │
    └── components/
        ├── layout/
        │   ├── AppLayout.jsx
        │   ├── Sidebar.jsx
        │   └── Navbar.jsx
        │
        ├── dashboard/
        │   ├── Dashboard.jsx
        │   └── StatsCard.jsx
        │
        ├── students/
        │   ├── StudentList.jsx
        │   ├── StudentForm.jsx
        │   └── StudentDetails.jsx
        │
        └── legacy/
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

---

## 4. All page routes

| URL | Page | File |
|---|---|---|
| `/` | Home (first page) | `LegacyLayout` + `Hero`, `About`, `Features`, `Product`, `Contact` |
| `/home` | Same Home page | same as `/` |
| `/about` | About page | `About.jsx` |
| `/features` | Services page | `Features.jsx` |
| `/products` | Products page | `Product.jsx` |
| `/contact` | Contact page | `Contact.jsx` |
| `/detail-page/:index` | Product details | `DetailPage.jsx` |
| `/pop` | Product popup demo | `Popup.jsx` |
| `/state` | useState demo | `State.jsx` |
| `/render` | Rendering demo | `Rendering.jsx` |
| `/use-effect` | useEffect demo | `UseEffect.jsx` |
| `/register` | Register form | `Register.jsx` |
| `/profile` | Profile page | `Profile.jsx` |
| `/dashboard` | Student Dashboard | `DashboardPage.jsx` |
| `/dashboard/students` | All Students | `StudentsPage.jsx` |
| `/dashboard/students/add` | Add Student | `AddStudentPage.jsx` |
| `/dashboard/students/:studentId/edit` | Edit Student | `EditStudentPage.jsx` |
| `/dashboard/settings` | Settings | `SettingsPage.jsx` |
| any other URL | Page not found | defined inside `App.jsx` |

---

## 5. How the app works (simple flow)

```text
main.jsx
   └── renders <App />
          └── <StudentProvider>  (holds all student data)
                 └── <BrowserRouter>
                        └── <Routes>
                               ├── Home pages  → LegacyLayout
                               └── Dashboard   → AppLayout → Page → Components
```

1. `StudentProvider` loads students from `localStorage`.
2. If there is no saved data, it uses the 5 sample students.
3. Any page or component can read and change student data using `useStudents()`.
4. When data changes, `useEffect` saves it to `localStorage` again.
5. Statistics, the table, search and filters update automatically.

---

## 6. Entry files

### `src/main.jsx`
Starts the React app. It finds `<div id="root">` in `index.html` and renders `<App />` inside it. It also imports `index.css`.

### `src/App.jsx`
Only contains routes. It has no student data or handler functions.

- Wraps the app in `StudentProvider`.
- Uses `BrowserRouter`, `Routes`, `Route` and `Link`.
- Legacy routes use `LegacyLayout` (old Header + Footer).
- Dashboard routes use `AppLayout` (Sidebar + Navbar).
- Unknown routes show the "Page not found" message with a **Go to Home** link.

### `src/index.css`
Global reset and base styles: font, background color, box sizing, button/input font, remove link underline.

### `src/App.css`
Styles for the Student Management dashboard and the legacy layout wrapper:

- Sidebar, Navbar, buttons
- Stats cards, table, search and filter controls
- Student form, modal, toast, settings cards
- Scrollbar-free layout and responsive rules for tablet/mobile

---

## 7. Data files

### `src/data/studentData.jsx`

| Export | Meaning |
|---|---|
| `STORAGE_KEY` | Name used in `localStorage`: `sms_students_v1` |
| `SAMPLE_STUDENTS` | 5 sample students used when storage is empty |
| `loadStudents()` | Reads students from `localStorage`; returns sample students if nothing valid is saved |

Each student object looks like this:

```js
{
  studentId: 'STU001',
  name: 'Aarav Sharma',
  email: 'aarav.sharma@example.com',
  phone: '+977 9841001122',
  gender: 'Male',
  course: 'Computer Science',
  address: 'Kathmandu, Nepal',
}
```

### `src/data/products.jsx`
Product list used by the old Home/Products pages, product details and popup.

---

## 8. Context files (shared student data)

### `src/context/StudentContext.jsx`
- Creates `StudentContext` with `createContext`.
- Exports `useStudents()` — a small hook to read the context.

### `src/context/StudentProvider.jsx`
Holds all shared state and actions:

**State**
- `students` — array of student objects
- `searchQuery` — text typed in the search box
- `courseFilter` — selected course or `All Courses`
- `selectedStudent` — student shown in the details modal
- `toast` — success message text

**Effects**
- Save `students` to `localStorage` whenever `students` changes.
- Hide the toast message after 3 seconds.

**Functions**

| Function | What it does |
|---|---|
| `addStudent(formData)` | Adds a new student to the array and shows a success toast |
| `updateStudent(oldStudentId, formData)` | Replaces the edited student and updates the filter if needed |
| `deleteStudent(student)` | Asks for confirmation, removes the student, updates filter and toast |
| `resetSamples()` | Asks for confirmation, then restores the 5 sample students |
| `clearAll()` | Asks for confirmation, then deletes every student |

---

## 9. Layout components

### `src/components/layout/AppLayout.jsx`
The dashboard frame:

- Shows `Sidebar`, `Navbar` and the current page using `<Outlet />`.
- Reads the URL with `useLocation` to choose the Navbar title and active sidebar item.
- Changes pages with `useNavigate`.
- Shows the `StudentDetails` modal when a student is selected.
- Shows the toast message.
- Holds `sidebarOpen` state for the mobile menu.

### `src/components/layout/Sidebar.jsx`
Dark navy side menu with links:

| Link | Goes to |
|---|---|
| Dashboard | `/dashboard` |
| All Students | `/dashboard/students` |
| Add Student | `/dashboard/students/add` |
| Settings | `/dashboard/settings` |
| Home Page | `/home` |
| Register | `/register` |

Props: `activePage`, `isOpen`, `onNavigate`, `onClose`.
Uses emoji icons (no SVG). On mobile it slides in and has an overlay.

### `src/components/layout/Navbar.jsx`
Top bar with:

- Mobile menu button
- Page title and small subtitle
- "Welcome back, Admin" text
- Profile button with 👤

Props: `title`, `onMenuToggle`.

---

## 10. Page files

### `src/pages/DashboardPage.jsx`
Reads data from `useStudents()` and renders `<Dashboard />`.
- Passes search/filter values and setters.
- Passes `addStudent`, `setSelectedStudent`, and `deleteStudent`.
- Edit goes to `/dashboard/students/:id/edit`.
- Add goes to `/dashboard/students/add`.

### `src/pages/StudentsPage.jsx`
Shows the **All Students** heading, Add Student button, and `<StudentList />`.

### `src/pages/AddStudentPage.jsx`
Shows `<StudentForm />` for a new student.
- On submit: calls `addStudent`, then goes to `/dashboard/students`.
- Cancel goes back to `/dashboard/students`.

### `src/pages/EditStudentPage.jsx`
- Reads `studentId` from the URL using `useParams`.
- Finds the student in the students array.
- If not found, shows a "Student not found" message with a link back.
- On submit: calls `updateStudent`, then goes to `/dashboard/students`.
- Cancel goes back to `/dashboard/students`.

### `src/pages/SettingsPage.jsx`
Three cards:

| Card | Button | Action |
|---|---|---|
| Storage Overview | View All Students | Opens `/dashboard/students` |
| Sample Data | Reset to Sample Data | Restores 5 sample students |
| Danger Zone | Clear All Students | Deletes all students (disabled when empty) |

---

## 11. Dashboard components

### `src/components/dashboard/Dashboard.jsx`
The main dashboard content. Shows:

1. Heading and **+ Add Student** button.
2. Three statistic cards.
3. A `StudentForm` to add a student directly from the dashboard.
4. `StudentList` with search, course filter and View/Edit/Delete buttons.

Statistics:
- **Total Students** = number of students
- **Active Students** = students with both email and phone
- **Total Courses** = number of different courses

Props: `students`, `searchQuery`, `courseFilter`, `onSearchChange`, `onCourseFilterChange`, `onAddStudent`, `onDashboardAdd`, `onViewStudent`, `onEditStudent`, `onDeleteStudent`.

The form has a `formKey` state. After adding or cancelling, the key increases so the form becomes empty again.

### `src/components/dashboard/StatsCard.jsx`
Reusable card for one statistic.

Props: `title`, `value`, `subtitle`, `tone` (`blue`, `green`, `purple`), `icon` (emoji).

---

## 12. Student components

### `src/components/students/StudentList.jsx`
Shows the student table and toolbar.

- Builds the course dropdown from all students.
- Search: uses `.filter()` to match text in ID, name, email, phone, gender, course and address.
- Course filter: uses `.filter()` again for the selected course.
- Table rows: uses `.map()`.
- Each row shows avatar initials, name, ID badge, email, phone, gender, course badge and buttons: **View**, **Edit**, **Delete**.
- Empty states:
  - No students at all → "No students yet" + Add Student button
  - Search/filter finds nothing → "No matching students" + Clear Filters button
- Clear button resets search and filter.

Props: `students`, `searchQuery`, `courseFilter`, `onSearchChange`, `onCourseFilterChange`, `onAddStudent`, `onViewStudent`, `onEditStudent`, `onDeleteStudent`.

### `src/components/students/StudentForm.jsx`
One reusable form used for both **Add** and **Edit**.

Fields: Student ID, Full Name, Email, Phone Number, Gender, Course, Address.

Validation rules:
- Student ID: required, 3–20 characters, must be unique.
- Name: required, at least 2 characters.
- Email: required, must contain `@` and `.`, must be unique.
- Phone: required, only numbers, spaces, `+`, `-`, `(`, `)`, and 7–15 digits.
- Gender: required.
- Course: required.
- Address: required, at least 5 characters.

How it works:
- `values` stores what the user typed.
- `touched` remembers which fields were left.
- `errors` stores error messages.
- Errors show after leaving a field or after pressing submit.
- On submit, the cursor moves to the first field with an error.
- `initialData` decides Add mode (`null`) or Edit mode (student object).
- `existingStudents` is used to check duplicate ID and email.
- `key` from the parent resets the form when needed.

Props: `initialData`, `existingStudents`, `onSubmit`, `onCancel`.

### `src/components/students/StudentDetails.jsx`
Modal showing all details of one student.

- Header with avatar initials, name and close ✕ button.
- Details: Student ID, Full Name, Email, Phone, Gender, Course, Address.
- Footer: **Edit Student** and **Close** buttons.
- Closes when clicking the overlay or pressing the `Escape` key.
- Locks page scrolling while open.

Props: `student`, `onClose`, `onEdit`.

---

## 13. Legacy (old practice) pages

All old pages are in `src/components/legacy/`.

### `LegacyLayout.jsx`
Wraps the old pages with `Header`, `Footer`, `ScrollToHash`, and imports `legacy.css`.

### `Header.jsx`
Old top navigation. Links: Home, About, Services, Products, Popup, State, Render, UseEffect, Contact, Register, Profile, **Dashboard (last link)**.

### `Footer.jsx`
Simple copyright footer.

### `ScrollToHash.jsx`
Scrolls to top when the URL changes and scrolls to a section when the URL has `#hash`.

### Home page sections
| File | Content |
|---|---|
| `Hero.jsx` | Big title, buttons and stats |
| `About.jsx` | About text, photo and list |
| `Features.jsx` | Service cards |
| `Product.jsx` | Product grid from `products.jsx` |
| `Contact.jsx` | Contact form with validation and success message |
| `SectionHeading.jsx` | Reusable heading with eyebrow, title, subtitle |

### Other pages
| File | What it does |
|---|---|
| `DetailPage.jsx` | Product detail page for `/detail-page/:index` with quantity, Add to Cart and Buy Now messages |
| `Popup.jsx` | Shows all products as cards and opens `SelectedProduct` popup |
| `SelectedProduct.jsx` | Product popup with quantity and buttons |
| `Register.jsx` | Registration form with validation; sends user data to `/profile` |
| `Profile.jsx` | Shows registered data passed from Register; shows "No User Data" if opened directly |
| `State.jsx` | `useState` practice: counter, step, name, email, age, visibility |
| `Rendering.jsx` | Lists, keys, conditional rendering examples |
| `UseEffect.jsx` | `useEffect` practice: run on change, run once, cleanup, timer |

### Legacy CSS
- `legacy.css` — old global styles copied from the original project and scoped under `.legacy-app` so they do not break the dashboard. Also imports are removed from legacy components and loaded only here.
- `Product.css`, `Profile.css`, `Register.css`, `Rendering.css`, `State.css` — their rules are also included inside `legacy.css` under `.legacy-app`.

---

## 14. Styling overview

### Dashboard styles (`App.css`)
| Area | Class names |
|---|---|
| Page shell | `.app-shell`, `.main-area`, `.content`, `.page-section` |
| Sidebar | `.sidebar`, `.sidebar-open`, `.sidebar-brand`, `.nav-link`, `.sidebar-overlay` |
| Navbar | `.navbar`, `.navbar-title`, `.menu-toggle`, `.profile-button` |
| Buttons | `.btn`, `.btn-primary`, `.btn-secondary`, `.btn-danger`, `.btn-ghost` |
| Stats | `.stats-grid`, `.stats-card`, `.stats-icon`, `.stats-value` |
| Table | `.student-list-panel`, `.student-toolbar`, `.student-table`, `.action-btn` |
| Empty state | `.empty-state`, `.empty-icon` |
| Form | `.form-panel`, `.form-grid`, `.form-field`, `.error-text`, `.has-error` |
| Modal | `.modal-overlay`, `.modal`, `.detail-grid`, `.modal-footer` |
| Settings | `.settings-grid`, `.settings-card`, `.danger-card` |
| Toast | `.toast`, `.toast-icon` |

Responsive breakpoints in `App.css`:
- `1100px` — smaller stats
- `992px` — sidebar becomes a slide-in mobile menu
- `768px` — single column stats, stacked toolbar and form
- `576px` — smaller padding, full-width buttons, stacked modal footer

### Design colors
- Sidebar: dark navy blue gradient
- Main background: light gray (`#f1f5f9`)
- Cards/content: white
- Primary buttons: blue (`#2563eb`)
- Success: green, Danger: red, Courses/Stats: purple

---

## 15. Features checklist

| Feature | Where it is done |
|---|---|
| Add student | `StudentForm` → `StudentProvider.addStudent` |
| View student | `StudentList` View → `StudentDetails` modal |
| Edit student | Edit page → `StudentProvider.updateStudent` |
| Delete student | `StudentList` Delete → `window.confirm` → `StudentProvider.deleteStudent` |
| Search | `StudentList` `.filter()` |
| Filter by course | `StudentList` `.filter()` |
| Statistics update | `Dashboard` calculates from `students` every render |
| Save data | `StudentProvider` `useEffect` → `localStorage` |
| Load data | `loadStudents()` in `studentData.jsx` |
| Success messages | `toast` state in `StudentProvider`, shown in `AppLayout` |
| Mobile sidebar | `sidebarOpen` in `AppLayout`, CSS in `App.css` |
| Old pages | Routes in `App.jsx` + `LegacyLayout` |

---

## 16. Common tasks

### Add a new dashboard page
1. Create `src/pages/MyPage.jsx`.
2. Import it in `App.jsx`.
3. Add a `<Route path="my-page" element={<MyPage />} />` inside the `/dashboard` route.
4. Add a link in `Sidebar.jsx` and handle its id in `AppLayout.jsx`.

### Add a new student field
1. Add the field to `EMPTY_FORM` and the JSX in `StudentForm.jsx`.
2. Add validation in `validateForm` inside `StudentForm.jsx`.
3. Add it to sample students and the details grid in `StudentDetails.jsx`.
4. Add it to the search text in `StudentList.jsx` if it should be searchable.

### Add a new course
Open `src/components/students/StudentForm.jsx` and add the course name to `COURSE_OPTIONS`.

### Change the storage key
Open `src/data/studentData.jsx` and change `STORAGE_KEY`.

---

## 17. Coding style used in this project

- Functional components only.
- Hooks used: `useState`, `useEffect`, `useContext`, `useNavigate`, `useLocation`, `useParams`.
- Props are used to pass data and functions between components.
- Simple `if / else` and `for` loops are used instead of complex tricks.
- No comments in the active code.
- No SVG icons; emojis and text are used instead.
- No extra libraries beyond React and React Router.
- All files use `.jsx` for components and data files.

---

## 18. Testing checklist

Run `npm run dev` and test:

1. `/` opens the Home page.
2. **Dashboard** in the Home nav (last link) opens `/dashboard`.
3. Add a student from the dashboard form — stats and table update.
4. Submit an empty form — 7 validation errors appear.
5. Try a duplicate Student ID — it is rejected.
6. Search, filter by course, then clear.
7. View a student — modal opens and closes.
8. Edit a student — changes appear in the list.
9. Delete a student — confirm first, then it is removed.
10. Refresh the page — data is still there.
11. Settings: Reset to Sample Data, Clear All Students.
12. Open Home, Register, Profile and other old pages from the sidebar or header.
13. Resize the browser to mobile width — sidebar opens with the menu button.
