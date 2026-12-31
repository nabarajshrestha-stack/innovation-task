function getInitials(name) {
  const words = name.split(' ')
  let initials = ''

  for (let i = 0; i < words.length && i < 2; i++) {
    if (words[i] !== '') {
      initials = initials + words[i][0].toUpperCase()
    }
  }

  return initials
}

export default function StudentList({
  students,
  searchQuery,
  courseFilter,
  onSearchChange,
  onCourseFilterChange,
  onAddStudent,
  onViewStudent,
  onEditStudent,
  onDeleteStudent,
}) {
  const courses = ['All Courses']
  for (let i = 0; i < students.length; i++) {
    if (!courses.includes(students[i].course)) {
      courses.push(students[i].course)
    }
  }
  courses.sort()

  const searchText = searchQuery.trim().toLowerCase()
  const searchedStudents = students.filter((student) => {
    if (searchText === '') {
      return true
    }

    const allText =
      student.studentId +
      ' ' +
      student.name +
      ' ' +
      student.email +
      ' ' +
      student.phone +
      ' ' +
      student.gender +
      ' ' +
      student.course +
      ' ' +
      student.address

    return allText.toLowerCase().includes(searchText)
  })

  const filteredStudents = searchedStudents.filter((student) => {
    if (courseFilter === 'All Courses') {
      return true
    }
    return student.course === courseFilter
  })

  let hasFilter = false
  if (searchText !== '' || courseFilter !== 'All Courses') {
    hasFilter = true
  }

  function clearFilters() {
    onSearchChange('')
    onCourseFilterChange('All Courses')
  }

  return (
    <div className="panel student-list-panel">
      <div className="student-toolbar">
        <div className="toolbar-heading">
          <h3>Student Records</h3>
          <p>
            Showing <strong>{filteredStudents.length}</strong> of{' '}
            <strong>{students.length}</strong> students
          </p>
        </div>

        <div className="toolbar-controls">
          <div className="search-box">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search by name, ID, email, course..."
              aria-label="Search students"
              value={searchQuery}
              onChange={(event) => onSearchChange(event.target.value)}
            />
          </div>

          <div className="filter-box">
            <select
              aria-label="Filter by course"
              value={courseFilter}
              onChange={(event) => onCourseFilterChange(event.target.value)}
            >
              {courses.map((course) => (
                <option key={course} value={course}>
                  {course}
                </option>
              ))}
            </select>
          </div>

          {hasFilter && (
            <button type="button" className="btn btn-ghost" onClick={clearFilters}>
              Clear
            </button>
          )}
        </div>
      </div>

            {students.length === 0 && (
        <div className="empty-state">
          <div className="empty-icon">🎓</div>
          <h4>No students yet</h4>
          <p>Add your first student to start building your records.</p>
          <button type="button" className="btn btn-primary" onClick={onAddStudent}>
            + Add Student
          </button>
        </div>
      )}

            {students.length > 0 && filteredStudents.length === 0 && (
        <div className="empty-state">
          <div className="empty-icon">🔍</div>
          <h4>No matching students</h4>
          <p>We could not find any records for your current search or filter.</p>
          <button type="button" className="btn btn-secondary" onClick={clearFilters}>
            Clear Filters
          </button>
        </div>
      )}

            {filteredStudents.length > 0 && (
        <div className="table-responsive">
          <table className="student-table">
            <thead>
              <tr>
                <th>Student</th>
                <th>Student ID</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Gender</th>
                <th>Course</th>
                <th className="actions-col">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map((student) => (
                <tr key={student.studentId}>
                  <td>
                    <div className="student-cell">
                      <span className="avatar">{getInitials(student.name)}</span>
                      <span className="student-name">{student.name}</span>
                    </div>
                  </td>
                  <td>
                    <span className="id-badge">{student.studentId}</span>
                  </td>
                  <td className="email-cell">{student.email}</td>
                  <td className="nowrap">{student.phone}</td>
                  <td>{student.gender}</td>
                  <td>
                    <span className="course-badge">{student.course}</span>
                  </td>
                  <td>
                    <div className="row-actions">
                      <button
                        type="button"
                        className="action-btn action-view"
                        onClick={() => onViewStudent(student)}
                      >
                        View
                      </button>
                      <button
                        type="button"
                        className="action-btn action-edit"
                        onClick={() => onEditStudent(student)}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="action-btn action-delete"
                        onClick={() => onDeleteStudent(student)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
