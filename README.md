# Student Management System

A beginner-friendly React app for managing student records. This branch (`student-management`) contains only the Student Management System.

You can add, view, edit, delete, search and filter students. All data is saved in the browser using `localStorage`, so no backend or database is needed.

The available courses are **BCA**, **CSIT**, **BBA** and **BBM**.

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
| React | Builds the page from components |
| Vite | Runs the development server and builds the app |
| React Router | Handles page URLs |
| CSS | Styles the layout, forms, table, modal and toast |
| `localStorage` | Saves students in the browser |

## 3. Project structure

```text
my-react-app/
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── README.md
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── App.css
    ├── index.css
    └── components/
        └── student-management/
            ├── context/
            │   ├── StudentContext.jsx
            │   └── StudentProvider.jsx
            ├── dashboard/
            │   └── Dashboard.jsx
            ├── data/
            │   └── studentData.jsx
            ├── layout/
            │   └── AppLayout.jsx
            ├── pages/
            │   ├── DashboardPage.jsx
            │   ├── StudentsPage.jsx
            │   ├── AddStudentPage.jsx
            │   └── EditStudentPage.jsx
            └── students/
                ├── StudentList.jsx
                ├── StudentForm.jsx
                └── StudentDetails.jsx
```

All student management code lives inside `src/components/student-management/`.

## 4. Routes

| URL | Page | File |
|---|---|---|
| `/` | Student dashboard | `DashboardPage.jsx` |
| `/students` | All students | `StudentsPage.jsx` |
| `/students/add` | Add student | `AddStudentPage.jsx` |
| `/students/:studentId/edit` | Edit student | `EditStudentPage.jsx` |
| Any other URL | Page not found | Defined in `App.jsx` |

## 5. How the app works

```text
main.jsx
   └── App.jsx
          ├── StudentProvider  (holds all student data)
          └── BrowserRouter
                 ├── /             → AppLayout → DashboardPage
                 ├── /students     → AppLayout → StudentsPage
                 ├── /students/add → AppLayout → AddStudentPage
                 └── /students/:studentId/edit → AppLayout → EditStudentPage
```

1. `StudentProvider` loads students from `localStorage`.
2. If no saved data exists, the student list starts empty.
3. Pages read and change data with the `useStudents()` hook.
4. When students change, `useEffect` saves them to `localStorage`.
5. Search, filters, the table and the toast update automatically.

## 6. File guide

### `src/main.jsx`
Starts React and renders `<App />` inside `#root`. It also imports `index.css`.

### `src/App.jsx`
Contains only the routes and providers.

- Wraps the app in `StudentProvider`.
- Uses `BrowserRouter`, `Routes`, `Route` and `Link`.
- All student pages use `AppLayout`.
- Unknown routes show **Page not found** with a **Go to Dashboard** link.

### `src/index.css`
Global reset and base styles: font, background, box sizing and input styles.

### `src/App.css`
Dashboard styles:

- Simple top header and navigation
- Buttons, table, search and filter controls
- Student form, modal and toast
- Responsive rules for tablet and mobile

### `src/components/student-management/data/studentData.jsx`

| Export | Meaning |
|---|---|
| `STORAGE_KEY` | Key used in `localStorage`: `sms_students_v1` |
| `loadStudents()` | Reads saved students or returns an empty list |

Each student looks like this:

```js
{
  studentId: 'STU001',
  name: 'Aarav Sharma',
  email: 'aarav.sharma@example.com',
  phone: '+977 9841001122',
  gender: 'Male',
  course: 'BCA',
  address: 'Kathmandu, Nepal',
}
```

### `src/components/student-management/context/StudentContext.jsx`
Creates `StudentContext` and exports the `useStudents()` hook.

### `src/components/student-management/context/StudentProvider.jsx`
Holds the shared state and actions.

State:

- `students` — list of student objects
- `searchQuery` — text typed in the search box
- `courseFilter` — selected course or `All Courses`
- `selectedStudent` — student shown in the details modal
- `toast` — success message

Effects:

- Save `students` to `localStorage` whenever `students` changes.
- Hide the toast after 3 seconds.

Functions:

| Function | What it does |
|---|---|
| `addStudent(formData)` | Adds a student and shows a success message |
| `updateStudent(oldStudentId, formData)` | Updates a student and resets the course filter if needed |
| `deleteStudent(student)` | Asks for confirmation, deletes the student and shows a message |

### `src/components/student-management/layout/AppLayout.jsx`
Simple dashboard frame:

- Header with the title **Student Management System**
- Navigation links: Dashboard, All Students, Add Student
- Current page shown with `<Outlet />`
- Student details modal and toast message

There is no sidebar and no profile menu.

### `src/components/student-management/pages/DashboardPage.jsx`
Reads student data and renders `<Dashboard />`. Handles navigation to add and edit pages.

### `src/components/student-management/pages/StudentsPage.jsx`
Shows the **All Students** heading, an Add Student button and `<StudentList />`.

### `src/components/student-management/pages/AddStudentPage.jsx`
Shows `<StudentForm />` for a new student. On submit it adds the student and goes to `/students`.

### `src/components/student-management/pages/EditStudentPage.jsx`
Reads `studentId` from the URL, finds the student, and shows `<StudentForm />` in edit mode. If the student does not exist, it shows a **Student not found** message.

### `src/components/student-management/dashboard/Dashboard.jsx`
The dashboard content:

1. Heading **Students** with a short description.
2. A `StudentForm` to add a student directly.
3. `StudentList` with search, course filter and View/Edit/Delete buttons.

After adding or cancelling, the form resets using a `formKey` state value.

### `src/components/student-management/students/StudentList.jsx`
Shows the student table and toolbar.

- Builds the course filter from the current students.
- Searches in ID, name, email, phone, gender, course and address.
- Filters by the selected course.
- Shows View, Edit and Delete buttons on each row.
- Shows **No students yet** or **No matching students** when the list is empty.

### `src/components/student-management/students/StudentForm.jsx`
One reusable form for add and edit.

Fields: Student ID, Full Name, Email, Phone Number, Gender, Course, Address.

Validation rules:

- Student ID: required, 3 to 20 characters, must be unique.
- Name: required, at least 2 characters.
- Email: required, must contain `@` and `.`, must be unique.
- Phone: required, only numbers, spaces, `+`, `-`, `(`, `)`, and 7 to 15 digits.
- Gender: required.
- Course: required.
- Address: required, at least 5 characters.

Errors appear after leaving a field or after pressing submit. On submit, focus moves to the first field with an error.

### `src/components/student-management/students/StudentDetails.jsx`
Modal showing one student's details: Student ID, Full Name, Email, Phone, Gender, Course and Address.

It has **Edit Student** and **Close** buttons. It closes when clicking the overlay or pressing the Escape key and locks page scrolling while open.

## 7. Features

| Feature | Where it is handled |
|---|---|
| Add student | `StudentForm` → `StudentProvider.addStudent` |
| View student | `StudentList` View → `StudentDetails` modal |
| Edit student | Edit page → `StudentProvider.updateStudent` |
| Delete student | `StudentList` Delete → confirmation → `StudentProvider.deleteStudent` |
| Search | `StudentList` filter |
| Filter by course | `StudentList` filter |
| Save data | `StudentProvider` → `localStorage` |
| Load data | `loadStudents()` in `studentData.jsx` |
| Success messages | `toast` state in `StudentProvider`, shown in `AppLayout` |

## 8. Common tasks

### Add a new page
1. Create `src/components/student-management/pages/MyPage.jsx`.
2. Import it in `App.jsx`.
3. Add a route inside the `/` route in `App.jsx`.
4. Add a link in `AppLayout.jsx`.

### Add a new student field
1. Add the field to `EMPTY_FORM` and the JSX in `StudentForm.jsx`.
2. Add validation in `validateForm` inside `StudentForm.jsx`.
3. Add it to the details modal in `StudentDetails.jsx`.
4. Add it to the search text in `StudentList.jsx` if needed.

### Courses
The available courses are **BCA**, **CSIT**, **BBA** and **BBM**. They are defined in `COURSE_OPTIONS` inside `StudentForm.jsx`.

To add a new course, open `src/components/student-management/students/StudentForm.jsx` and add it to `COURSE_OPTIONS`.

### Change the storage key
Open `src/components/student-management/data/studentData.jsx` and change `STORAGE_KEY`.

## 9. Coding style

- Functional components only.
- Hooks used: `useState`, `useEffect`, `useContext`, `useNavigate`, `useParams`.
- Props pass data and functions between components.
- Simple `if / else` and `for` loops are used where possible.
- No comments in active code.
- No SVG icons; text and emojis are used instead.
- No extra libraries beyond React and React Router.
- Component and data files use `.jsx`.

## 10. Testing checklist

Run `npm run dev` and test:

1. `/` opens the student dashboard with an empty student list at first.
2. Submit an empty form — 7 validation errors appear.
3. Add a student — the table updates and a toast message appears.
4. Try a duplicate Student ID or email — it is rejected.
5. Search and filter by course, then clear the filters.
6. View a student — the details modal opens and closes.
7. Edit a student — changes appear in the list.
8. Delete a student — confirm first, then it is removed.
9. Refresh the page — saved data is still there.
10. Resize the browser to mobile width — the layout stays usable.
