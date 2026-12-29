import { Link, useNavigate, useParams } from 'react-router-dom'
import StudentForm from '../components/students/StudentForm.jsx'
import { useStudents } from '../context/StudentContext.jsx'

export default function EditStudentPage() {
  const { studentId } = useParams()
  const navigate = useNavigate()
  const { students, updateStudent } = useStudents()

  let student = null
  for (let i = 0; i < students.length; i++) {
    if (students[i].studentId === studentId) {
      student = students[i]
    }
  }

  if (!student) {
    return (
      <section className="page-section">
        <div className="panel empty-state">
          <h4>Student not found</h4>
          <p>This student record does not exist anymore.</p>
          <Link to="/dashboard/students" className="btn btn-primary">
            Back to All Students
          </Link>
        </div>
      </section>
    )
  }

  function handleSubmit(formData) {
    updateStudent(student.studentId, formData)
    navigate('/dashboard/students')
  }

  return (
    <section className="page-section">
      <StudentForm
        key={student.studentId}
        initialData={student}
        existingStudents={students}
        onSubmit={handleSubmit}
        onCancel={() => navigate('/dashboard/students')}
      />
    </section>
  )
}
