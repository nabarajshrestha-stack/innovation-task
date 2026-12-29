import { useState } from 'react'
import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import Sidebar from './Sidebar.jsx'
import Navbar from './Navbar.jsx'
import StudentDetails from '../students/StudentDetails.jsx'
import { useStudents } from '../../context/StudentContext.jsx'

export default function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const { selectedStudent, setSelectedStudent, toast } = useStudents()

  let title = 'Dashboard'
  let activePage = 'dashboard'

  if (location.pathname === '/dashboard') {
    title = 'Dashboard'
    activePage = 'dashboard'
  } else if (location.pathname === '/dashboard/students') {
    title = 'All Students'
    activePage = 'students'
  } else if (location.pathname === '/dashboard/students/add') {
    title = 'Add Student'
    activePage = 'add'
  } else if (location.pathname.indexOf('/dashboard/students/') === 0) {
    title = 'Edit Student'
    activePage = 'add'
  } else if (location.pathname === '/dashboard/settings') {
    title = 'Settings'
    activePage = 'settings'
  }

  function handleNavigate(targetPage) {
    if (targetPage === 'dashboard') {
      navigate('/dashboard')
    } else if (targetPage === 'students') {
      navigate('/dashboard/students')
    } else if (targetPage === 'add') {
      navigate('/dashboard/students/add')
    } else if (targetPage === 'settings') {
      navigate('/dashboard/settings')
    } else if (targetPage === 'home') {
      navigate('/home')
    } else if (targetPage === 'register') {
      navigate('/register')
    }
    setSidebarOpen(false)
  }

  function handleEditStudent(student) {
    setSelectedStudent(null)
    navigate('/dashboard/students/' + student.studentId + '/edit')
  }

  return (
    <div className="app-shell">
      <Sidebar
        activePage={activePage}
        isOpen={sidebarOpen}
        onNavigate={handleNavigate}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="main-area">
        <Navbar
          title={title}
          onMenuToggle={() => setSidebarOpen(!sidebarOpen)}
        />

        <main className="content">
          <Outlet />
        </main>
      </div>

      {selectedStudent && (
        <StudentDetails
          student={selectedStudent}
          onClose={() => setSelectedStudent(null)}
          onEdit={() => handleEditStudent(selectedStudent)}
        />
      )}

      {toast && (
        <div className="toast" role="status">
          <span className="toast-icon">✓</span>
          {toast}
        </div>
      )}
    </div>
  )
}
