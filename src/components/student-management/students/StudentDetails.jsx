import { useEffect } from 'react'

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

export default function StudentDetails({ student, onClose, onEdit }) {
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [onClose])

  if (!student) {
    return null
  }

  return (
    <div
      className="modal-overlay"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose()
        }
      }}
    >
      <div className="modal" role="dialog" aria-modal="true">
        <div className="modal-header">
          <div className="modal-profile">
            <span className="modal-avatar">{getInitials(student.name)}</span>
            <div>
              <h3>{student.name}</h3>
              <p>Student Profile</p>
            </div>
          </div>
          <button
            type="button"
            className="modal-close-icon"
            aria-label="Close details"
            onClick={onClose}
          >
            ×
          </button>
        </div>

        <div className="modal-body">
          <div className="detail-grid">
            <div className="detail-item">
              <span className="detail-label">Student ID</span>
              <span className="detail-value">{student.studentId}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Full Name</span>
              <span className="detail-value">{student.name}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Email Address</span>
              <span className="detail-value">{student.email}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Phone Number</span>
              <span className="detail-value">{student.phone}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Gender</span>
              <span className="detail-value">{student.gender}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Course</span>
              <span className="detail-value">{student.course}</span>
            </div>
            <div className="detail-item detail-item-full">
              <span className="detail-label">Address</span>
              <span className="detail-value">{student.address}</span>
            </div>
          </div>
        </div>

        <div className="modal-footer">
          {onEdit && (
            <button type="button" className="btn btn-secondary" onClick={onEdit}>
              Edit Student
            </button>
          )}
          <button type="button" className="btn btn-primary" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  )
}
