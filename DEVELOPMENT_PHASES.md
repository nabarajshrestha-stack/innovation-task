# Development Phases Document

## Project: Student Management System

- **Branch:** `student-management`
- **Technology:** React, Vite, React Router, CSS and browser `localStorage`
- **Courses supported:** BCA, CSIT, BBA, BBM
- **Storage key:** `sms_students_v1`
- **Document purpose:** Describe every development phase of the project in a simple format that can be used for a college report or project presentation.

---

## 1. Project Overview

The Student Management System is a browser-based app for managing student records. It allows a user to add, view, edit, delete, search and filter students. The data is saved in the browser, so it works without a backend server or database.

### Main modules

| Module | Files | Purpose |
|---|---|---|
| Dashboard | `DashboardPage.jsx`, `Dashboard.jsx` | Show the student form and list |
| Student list | `StudentList.jsx` | Show records with search, filter and actions |
| Student form | `StudentForm.jsx` | Add and edit a student with validation |
| Student details | `StudentDetails.jsx` | Show one student in a modal |
| Shared state | `StudentContext.jsx`, `StudentProvider.jsx` | Manage student data and saved data |
| Data helper | `studentData.jsx` | Store key and load saved students |
| Layout | `AppLayout.jsx` | Header, navigation, modal and toast |
| Routing | `App.jsx` | Root page routes |

### Course options

| Course | Full form | Used in |
|---|---|---|
| BCA | Bachelor of Computer Applications | Student course field |
| CSIT | B.Sc. Computer Science and Information Technology | Student course field |
| BBA | Bachelor of Business Administration | Student course field |
| BBM | Bachelor of Business Management | Student course field |

The course dropdown is defined once in `COURSE_OPTIONS` inside `src/components/student-management/students/StudentForm.jsx`.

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
Understand what the student management app must do and what it must not include.

### Tasks
- Identify the main user needs: add, view, edit, delete, search and filter students.
- Decide the student fields: Student ID, Full Name, Email, Phone Number, Gender, Course and Address.
- Set the available courses to BCA, CSIT, BBA and BBM.
- Decide to store data in the browser using `localStorage`.
- Decide to keep the interface simple: no sidebar, no profile menu and no extra settings page.
- Define validation rules for each field.

### Deliverables
- Feature list
- Student field list
- Course list: BCA, CSIT, BBA, BBM
- Validation rules

### Status
Completed.

---

## 4. Phase 2 — Planning

### Goal
Plan the file structure, routes and work order.

### Tasks
- Choose React, Vite and React Router.
- Plan all student files inside `src/components/student-management/`.
- Plan these routes:
  - `/` — Dashboard
  - `/students` — All Students
  - `/students/add` — Add Student
  - `/students/:studentId/edit` — Edit Student
- Plan shared state using React Context.
- Plan data saving with `localStorage`.
- Plan simple code style for beginners: plain functions, loops and clear names.

### Planned folder structure

```text
src/components/student-management/
├── context/
├── dashboard/
├── data/
├── layout/
├── pages/
└── students/
```

### Deliverables
- File plan
- Route plan
- Data flow plan

### Status
Completed.

---

## 5. Phase 3 — Design

### Goal
Design the screen layout, component structure and styling.

### Tasks
- Design a simple header with the title and three navigation links: Dashboard, All Students and Add Student.
- Design the dashboard with the add form and student list.
- Design the table columns: Student, Student ID, Email, Phone, Gender, Course and Actions.
- Design the details modal with Edit Student and Close buttons.
- Design success toast messages.
- Design empty states for no students and no matching search results.
- Design responsive rules for tablet and mobile screens.
- Choose a simple color scheme: dark navy header, light background, white panels and blue primary buttons.

### UI flow

```text
AppLayout
├── Header and navigation
├── Outlet
│   ├── DashboardPage → Dashboard → StudentForm + StudentList
│   ├── StudentsPage → StudentList
│   ├── AddStudentPage → StudentForm
│   └── EditStudentPage → StudentForm
├── StudentDetails modal
└── Toast
```

### Deliverables
- Component tree
- Page layout
- Form and table design
- `App.css` styles

### Status
Completed.

---

## 6. Phase 4 — Implementation

### Goal
Build all features with clean, working code.

### Tasks

#### 6.1 Application setup
- Create `main.jsx` and render `<App />`.
- Add global styles in `index.css`.
- Add routes and providers in `App.jsx`.

#### 6.2 Data and state
- Create `studentData.jsx` with `STORAGE_KEY` and `loadStudents()`.
- Create `StudentContext.jsx` and `StudentProvider.jsx`.
- Load saved students or return an empty list.
- Save students to `localStorage` when data changes.
- Add functions: `addStudent`, `updateStudent`, `deleteStudent`.
- Add search, course filter, selected student and toast state.

#### 6.3 Layout
- Create `AppLayout.jsx` with header, navigation, `<Outlet />`, details modal and toast.
- Link navigation to `/`, `/students` and `/students/add`.

#### 6.4 Student form
- Add fields for Student ID, Full Name, Email, Phone Number, Gender, Course and Address.
- Add course options: BCA, CSIT, BBA and BBM.
- Add validation for required fields, length, duplicate Student ID, duplicate email, email format and phone format.
- Show errors after leaving a field or submitting the form.
- Focus the first invalid field on submit.

#### 6.5 Student list
- Show all students in a table.
- Add search across student fields.
- Add course filter.
- Add Clear Filters button.
- Add View, Edit and Delete actions.
- Add empty states.

#### 6.6 Details modal
- Show all details of one student.
- Close with the button, overlay click or Escape key.
- Lock background scrolling while open.

#### 6.7 Pages
- Create `DashboardPage.jsx`, `StudentsPage.jsx`, `AddStudentPage.jsx` and `EditStudentPage.jsx`.
- Connect add and edit actions to their routes.
- Redirect back to `/students` after add, edit, cancel or edit not found.

### Deliverables
- Complete React app
- All routes working
- All CRUD actions working
- Course options BCA, CSIT, BBA, BBM

### Status
Completed.

---

## 7. Phase 5 — Testing

### Goal
Check that every feature works and no errors appear.

### Test types

| Test | What is checked |
|---|---|
| Lint test | `npm run lint` reports no problems |
| Build test | `npm run build` creates the production build |
| Browser test | Pages and actions work in a real browser |
| Persistence test | Data stays saved after page reload |
| Validation test | Empty, duplicate and invalid inputs show errors |
| Navigation test | All links and routes open the correct page |
| Responsive check | Layout works on desktop and mobile widths |

### Browser test checklist

- Dashboard opens at `/`.
- Header shows Student Management System and student links.
- Empty dashboard shows the “No students yet” state.
- Empty form shows 7 validation errors.
- Adding a student works.
- BCA, CSIT, BBA and BBM appear in the course dropdown.
- Duplicate Student ID and email are rejected.
- Search works.
- Course filter works.
- View opens the details modal.
- Edit opens at `/students/:studentId/edit` and saves changes.
- Delete asks for confirmation and removes the student.
- Reload keeps saved changes and deletions.
- Add Student opens `/students/add`.
- Cancel returns to `/students`.
- Unknown URLs show Page not found.
- Modal closes with the Close button and Escape key.
- Toast disappears after 3 seconds.

### Test result

- Lint: passed
- Build: passed
- Browser checks: 22 checks passed

### Status
Completed.

---

## 8. Phase 6 — Deployment

### Goal
Prepare a clean production build and keep the repository organized.

### Tasks
- Run `npm run build`.
- Confirm the output is created in `dist/`.
- Keep only student management files on the `student-management` branch.
- Keep the others pages on the `main` branch.
- Push the branch to GitHub.
- Confirm only two branches remain: `main` and `student-management`.

### Deliverables
- Production build in `dist/`
- Clean branch with student files only
- GitHub branch `student-management`

### Status
Completed.

---

## 9. Phase 7 — Maintenance

### Goal
Keep the project easy to update and fix.

### Common maintenance tasks

| Task | File to change |
|---|---|
| Add a course | `StudentForm.jsx` → `COURSE_OPTIONS` |
| Change saved data key | `studentData.jsx` → `STORAGE_KEY` |
| Add a student field | `StudentForm.jsx`, `StudentDetails.jsx`, `StudentList.jsx` |
| Add a page | `pages/`, `App.jsx`, `AppLayout.jsx` |
| Change dashboard colors or layout | `App.css` |
| Change sample or empty data behavior | `studentData.jsx` and `StudentProvider.jsx` |

### Future improvements
- Connect the app to a backend database.
- Add login for administrators.
- Add pagination for large student lists.
- Export student records to PDF or Excel.
- Add more courses when needed.

### Status
Ongoing as the project grows.

---

## 10. Phase Summary Table

| Phase | Main work | Main files | Status |
|---|---|---|---|
| 1. Requirement Analysis | Features, fields, courses, validation rules | `README.md` | Completed |
| 2. Planning | Folder structure, routes, data flow | `App.jsx`, folder plan | Completed |
| 3. Design | Component tree, layout, styles | `App.css`, `AppLayout.jsx` | Completed |
| 4. Implementation | Data, form, list, modal, pages | `student-management/` | Completed |
| 5. Testing | Lint, build and browser tests | Test checklist | Completed |
| 6. Deployment | Production build and GitHub branches | `dist/`, GitHub | Completed |
| 7. Maintenance | Course and field updates, future work | Project files | Ongoing |

---

## 11. Final Result

The Student Management System is a complete, simple React project with:

- Dashboard at `/`
- Student list at `/students`
- Add student page at `/students/add`
- Edit student page at `/students/:studentId/edit`
- Courses: BCA, CSIT, BBA and BBM
- Add, view, edit, delete, search and filter features
- Form validation
- Browser persistence with `localStorage`
- Simple responsive styling
- No sidebar, no profile menu and no extra settings page
