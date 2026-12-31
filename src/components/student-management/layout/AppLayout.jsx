import { Link, Outlet, useNavigate } from 'react-router-dom'
import StudentDetails from '../students/StudentDetails.jsx'
import { useStudents } from '../context/StudentContext.jsx'

export default function AppLayout() {
  const navigate = useNavigate()
  const { selectedStudent, setSelectedStudent, toast } = useStudents()

  function handleEditStudent(student) {
    setSelectedStudent(null)
    navigate('/dashboard/students/' + student.studentId + '/edit')
  }

  return (
    <div className="app-shell">
      <header className="simple-header">
        <h1>Student Management System</h1>
        <nav className="simple-nav">
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/dashboard/students">All Students</Link>
          <Link to="/dashboard/students/add">Add Student</Link>
          <Link to="/home">Home</Link>
        </nav>
      </header>

      <main className="content">
        <Outlet />
      </main>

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
