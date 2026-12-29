import { useState } from 'react'

const COURSE_OPTIONS = [
  'Computer Science',
  'Business Administration',
  'Electrical Engineering',
  'Mathematics',
  'Graphic Design',
  'English Literature',
  'Mechanical Engineering',
  'Data Science',
]

const EMPTY_FORM = {
  studentId: '',
  name: '',
  email: '',
  phone: '',
  gender: '',
  course: '',
  address: '',
}

function validateForm(values, existingStudents, originalStudentId) {
  const errors = {}

  const studentId = values.studentId.trim()
  const name = values.name.trim()
  const email = values.email.trim()
  const phone = values.phone.trim()
  const address = values.address.trim()

  if (studentId === '') {
    errors.studentId = 'Student ID is required.'
  } else if (studentId.length < 3 || studentId.length > 20) {
    errors.studentId = 'Student ID must be 3 to 20 characters long.'
  } else {
    for (let i = 0; i < existingStudents.length; i++) {
      const student = existingStudents[i]
      if (
        student.studentId.toLowerCase() === studentId.toLowerCase() &&
        student.studentId !== originalStudentId
      ) {
        errors.studentId = 'This Student ID already exists.'
        break
      }
    }
  }

  if (name === '') {
    errors.name = 'Full name is required.'
  } else if (name.length < 2) {
    errors.name = 'Name must be at least 2 characters.'
  }

  if (email === '') {
    errors.email = 'Email is required.'
  } else if (email.includes('@') === false || email.includes('.') === false) {
    errors.email = 'Enter a valid email address.'
  } else {
    for (let i = 0; i < existingStudents.length; i++) {
      const student = existingStudents[i]
      if (
        student.email.toLowerCase() === email.toLowerCase() &&
        student.studentId !== originalStudentId
      ) {
        errors.email = 'This email is already registered.'
        break
      }
    }
  }

  let digits = ''
  let phoneHasBadCharacter = false
  const phoneCharacters = '0123456789 +-()'

  for (let i = 0; i < phone.length; i++) {
    const character = phone[i]
    if (character >= '0' && character <= '9') {
      digits = digits + character
    }
    if (!phoneCharacters.includes(character)) {
      phoneHasBadCharacter = true
    }
  }

  if (phone === '') {
    errors.phone = 'Phone number is required.'
  } else if (phoneHasBadCharacter) {
    errors.phone = 'Phone can only contain numbers, spaces, +, -, ( and ).'
  } else if (digits.length < 7 || digits.length > 15) {
    errors.phone = 'Enter a valid phone number (7 to 15 digits).'
  }

  if (values.gender === '') {
    errors.gender = 'Please select a gender.'
  }

  if (values.course === '') {
    errors.course = 'Please select a course.'
  }

  if (address === '') {
    errors.address = 'Address is required.'
  } else if (address.length < 5) {
    errors.address = 'Address must be at least 5 characters.'
  }

  return errors
}

export default function StudentForm({
  initialData,
  existingStudents = [],
  onSubmit,
  onCancel,
}) {
  const isEditMode = initialData ? true : false
  let originalStudentId = null
  if (initialData) {
    originalStudentId = initialData.studentId
  }

  let startValues = EMPTY_FORM
  if (initialData) {
    startValues = {
      studentId: initialData.studentId,
      name: initialData.name,
      email: initialData.email,
      phone: initialData.phone,
      gender: initialData.gender,
      course: initialData.course,
      address: initialData.address,
    }
  }

  const [values, setValues] = useState(startValues)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})

  const courseOptions = COURSE_OPTIONS.slice()
  if (values.course !== '' && !courseOptions.includes(values.course)) {
    courseOptions.push(values.course)
  }

  function handleChange(event) {
    const fieldName = event.target.name
    const fieldValue = event.target.value

    const newValues = { ...values }
    newValues[fieldName] = fieldValue
    setValues(newValues)

    const newErrors = { ...errors }
    delete newErrors[fieldName]
    setErrors(newErrors)
  }

  function handleBlur(event) {
    const fieldName = event.target.name

    const newTouched = { ...touched }
    newTouched[fieldName] = true
    setTouched(newTouched)

    const allErrors = validateForm(values, existingStudents, originalStudentId)
    const newErrors = { ...errors }

    if (allErrors[fieldName]) {
      newErrors[fieldName] = allErrors[fieldName]
    } else {
      delete newErrors[fieldName]
    }

    setErrors(newErrors)
  }

  function handleSubmit(event) {
    event.preventDefault()

    const allErrors = validateForm(values, existingStudents, originalStudentId)
    setErrors(allErrors)

    setTouched({
      studentId: true,
      name: true,
      email: true,
      phone: true,
      gender: true,
      course: true,
      address: true,
    })

    const errorFields = Object.keys(allErrors)
    if (errorFields.length > 0) {
      document.getElementById(errorFields[0]).focus()
      return
    }

    const studentData = {
      studentId: values.studentId.trim(),
      name: values.name.trim(),
      email: values.email.trim(),
      phone: values.phone.trim(),
      gender: values.gender,
      course: values.course,
      address: values.address.trim(),
    }

    onSubmit(studentData)
  }

  function getFieldClass(fieldName) {
    if (touched[fieldName] && errors[fieldName]) {
      return 'form-field has-error'
    }
    return 'form-field'
  }

  return (
    <div className="panel form-panel">
      <div className="form-header">
        <div>
          <h3>{isEditMode ? 'Edit Student' : 'Add New Student'}</h3>
          <p>
            {isEditMode
              ? 'Update the details for ' + initialData.name + '.'
              : 'Fill in the information below to create a new student record.'}
          </p>
        </div>
        <span className="form-badge">
          {isEditMode ? 'Editing' : 'New Record'}
        </span>
      </div>

      <form className="student-form" onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
                    <div className={getFieldClass('studentId')}>
            <label htmlFor="studentId">
              Student ID <span className="required">*</span>
            </label>
            <input
              id="studentId"
              name="studentId"
              type="text"
              placeholder="e.g. STU006"
              value={values.studentId}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {touched.studentId && errors.studentId && (
              <span className="error-text">{errors.studentId}</span>
            )}
          </div>

                    <div className={getFieldClass('name')}>
            <label htmlFor="name">
              Full Name <span className="required">*</span>
            </label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="e.g. Anisha Thapa"
              value={values.name}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {touched.name && errors.name && (
              <span className="error-text">{errors.name}</span>
            )}
          </div>

                    <div className={getFieldClass('email')}>
            <label htmlFor="email">
              Email Address <span className="required">*</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="e.g. anisha@example.com"
              value={values.email}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {touched.email && errors.email && (
              <span className="error-text">{errors.email}</span>
            )}
          </div>

                    <div className={getFieldClass('phone')}>
            <label htmlFor="phone">
              Phone Number <span className="required">*</span>
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              placeholder="e.g. +977 9841000000"
              value={values.phone}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {touched.phone && errors.phone && (
              <span className="error-text">{errors.phone}</span>
            )}
          </div>

                    <div className={getFieldClass('gender')}>
            <label htmlFor="gender">
              Gender <span className="required">*</span>
            </label>
            <select
              id="gender"
              name="gender"
              value={values.gender}
              onChange={handleChange}
              onBlur={handleBlur}
            >
              <option value="">Select gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
            {touched.gender && errors.gender && (
              <span className="error-text">{errors.gender}</span>
            )}
          </div>

                    <div className={getFieldClass('course')}>
            <label htmlFor="course">
              Course <span className="required">*</span>
            </label>
            <select
              id="course"
              name="course"
              value={values.course}
              onChange={handleChange}
              onBlur={handleBlur}
            >
              <option value="">Select course</option>
              {courseOptions.map((course) => (
                <option key={course} value={course}>
                  {course}
                </option>
              ))}
            </select>
            {touched.course && errors.course && (
              <span className="error-text">{errors.course}</span>
            )}
          </div>

                    <div className={getFieldClass('address') + ' form-field-full'}>
            <label htmlFor="address">
              Address <span className="required">*</span>
            </label>
            <textarea
              id="address"
              name="address"
              rows="3"
              placeholder="e.g. Baneshwor, Kathmandu, Nepal"
              value={values.address}
              onChange={handleChange}
              onBlur={handleBlur}
            ></textarea>
            {touched.address && errors.address && (
              <span className="error-text">{errors.address}</span>
            )}
          </div>
        </div>

        <div className="form-actions">
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary">
            {isEditMode ? 'Save Changes' : 'Add Student'}
          </button>
        </div>
      </form>
    </div>
  )
}
