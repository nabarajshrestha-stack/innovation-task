import { useNavigate } from 'react-router-dom'
import StudentForm from '../components/students/StudentForm.jsx'
import { useStudents } from '../context/StudentContext.jsx'

export default function AddStudentPage() {
  const navigate = useNavigate()
  const { students, addStudent } = useStudents()

  function handleSubmit(formData) {
    addStudent(formData)
    navigate('/dashboard/students')
  }

  return (
    <section className="page-section">
      <StudentForm
        initialData={null}
        existingStudents={students}
        onSubmit={handleSubmit}
        onCancel={() => navigate('/dashboard/students')}
      />
    </section>
  )
}
