import './App.css'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'

import { StudentProvider } from './components/student-management/context/StudentProvider.jsx'
import AppLayout from './components/student-management/layout/AppLayout.jsx'
import DashboardPage from './components/student-management/pages/DashboardPage.jsx'
import StudentsPage from './components/student-management/pages/StudentsPage.jsx'
import AddStudentPage from './components/student-management/pages/AddStudentPage.jsx'
import EditStudentPage from './components/student-management/pages/EditStudentPage.jsx'

export default function App() {
  return (
    <StudentProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<AppLayout />}>
            <Route index element={<DashboardPage />} />
            <Route path="students" element={<StudentsPage />} />
            <Route path="students/add" element={<AddStudentPage />} />
            <Route path="students/:studentId/edit" element={<EditStudentPage />} />
          </Route>

          <Route
            path="*"
            element={
              <section className="page-section">
                <div className="panel empty-state">
                  <h4>Page not found</h4>
                  <p>The page you are looking for does not exist.</p>
                  <Link to="/" className="btn btn-primary">
                    Go to Dashboard
                  </Link>
                </div>
              </section>
            }
          />
        </Routes>
      </BrowserRouter>
    </StudentProvider>
  )
}
