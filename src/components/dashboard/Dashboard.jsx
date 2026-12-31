import { useState } from 'react'
import StudentList from '../students/StudentList.jsx'
import StudentForm from '../students/StudentForm.jsx'

export default function Dashboard({
  students,
  searchQuery,
  courseFilter,
  onSearchChange,
  onCourseFilterChange,
  onAddStudent,
  onDashboardAdd,
  onViewStudent,
  onEditStudent,
  onDeleteStudent,
}) {
  const [formKey, setFormKey] = useState(0)

  function handleAddFromDashboard(studentData) {
    onDashboardAdd(studentData)
    setFormKey(formKey + 1)
  }

  function handleCancelFromDashboard() {
    setFormKey(formKey + 1)
  }

  return (
    <section className="page-section">
      <div className="page-heading">
        <div>
          <h2>Students</h2>
          <p>Add a new student or manage the list below.</p>
        </div>
      </div>

      <StudentForm
        key={formKey}
        initialData={null}
        existingStudents={students}
        onSubmit={handleAddFromDashboard}
        onCancel={handleCancelFromDashboard}
      />

      <StudentList
        students={students}
        searchQuery={searchQuery}
        courseFilter={courseFilter}
        onSearchChange={onSearchChange}
        onCourseFilterChange={onCourseFilterChange}
        onAddStudent={onAddStudent}
        onViewStudent={onViewStudent}
        onEditStudent={onEditStudent}
        onDeleteStudent={onDeleteStudent}
      />
    </section>
  )
}
