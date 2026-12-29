import { useState } from 'react'
import StatsCard from './StatsCard.jsx'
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

  const totalStudents = students.length

  let activeStudents = 0
  for (let i = 0; i < students.length; i++) {
    if (students[i].email !== '' && students[i].phone !== '') {
      activeStudents = activeStudents + 1
    }
  }

  const courseNames = []
  for (let i = 0; i < students.length; i++) {
    if (!courseNames.includes(students[i].course)) {
      courseNames.push(students[i].course)
    }
  }
  const totalCourses = courseNames.length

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
          <h2>Welcome to your Dashboard</h2>
          <p>Here is a quick overview of all student records.</p>
        </div>
        <button type="button" className="btn btn-primary" onClick={onAddStudent}>
          + Add Student
        </button>
      </div>

      <div className="stats-grid">
        <StatsCard
          title="Total Students"
          value={totalStudents}
          subtitle="All enrolled records"
          tone="blue"
          icon="👨‍🎓"
        />
        <StatsCard
          title="Active Students"
          value={activeStudents}
          subtitle="With valid contact details"
          tone="green"
          icon="✅"
        />
        <StatsCard
          title="Total Courses"
          value={totalCourses}
          subtitle="Unique courses offered"
          tone="purple"
          icon="📚"
        />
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
