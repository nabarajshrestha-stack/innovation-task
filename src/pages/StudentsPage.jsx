import { useNavigate } from 'react-router-dom'
import StudentList from '../components/students/StudentList.jsx'
import { useStudents } from '../context/StudentContext.jsx'

export default function StudentsPage() {
  const navigate = useNavigate()
  const {
    students,
    searchQuery,
    setSearchQuery,
    courseFilter,
    setCourseFilter,
    setSelectedStudent,
    deleteStudent,
  } = useStudents()

  function handleEditStudent(student) {
    navigate('/dashboard/students/' + student.studentId + '/edit')
  }

  return (
    <section className="page-section">
      <div className="page-heading">
        <div>
          <h2>All Students</h2>
          <p>Manage every student record in one place.</p>
        </div>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => navigate('/dashboard/students/add')}
        >
          + Add Student
        </button>
      </div>

      <StudentList
        students={students}
        searchQuery={searchQuery}
        courseFilter={courseFilter}
        onSearchChange={setSearchQuery}
        onCourseFilterChange={setCourseFilter}
        onAddStudent={() => navigate('/dashboard/students/add')}
        onViewStudent={setSelectedStudent}
        onEditStudent={handleEditStudent}
        onDeleteStudent={deleteStudent}
      />
    </section>
  )
}
