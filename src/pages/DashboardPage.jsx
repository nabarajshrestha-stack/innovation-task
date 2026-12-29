import { useNavigate } from 'react-router-dom'
import Dashboard from '../components/dashboard/Dashboard.jsx'
import { useStudents } from '../context/StudentContext.jsx'

export default function DashboardPage() {
  const navigate = useNavigate()
  const {
    students,
    searchQuery,
    setSearchQuery,
    courseFilter,
    setCourseFilter,
    setSelectedStudent,
    addStudent,
    deleteStudent,
  } = useStudents()

  function handleEditStudent(student) {
    navigate('/dashboard/students/' + student.studentId + '/edit')
  }

  return (
    <Dashboard
      students={students}
      searchQuery={searchQuery}
      courseFilter={courseFilter}
      onSearchChange={setSearchQuery}
      onCourseFilterChange={setCourseFilter}
      onAddStudent={() => navigate('/dashboard/students/add')}
      onDashboardAdd={addStudent}
      onViewStudent={setSelectedStudent}
      onEditStudent={handleEditStudent}
      onDeleteStudent={deleteStudent}
    />
  )
}
