export const STORAGE_KEY = 'sms_students_v1'

export const SAMPLE_STUDENTS = [
  {
    studentId: 'STU001',
    name: 'Aarav Sharma',
    email: 'aarav.sharma@example.com',
    phone: '+977 9841001122',
    gender: 'Male',
    course: 'Computer Science',
    address: 'Kathmandu, Nepal',
  },
  {
    studentId: 'STU002',
    name: 'Priya Patel',
    email: 'priya.patel@example.com',
    phone: '+91 9825012345',
    gender: 'Female',
    course: 'Business Administration',
    address: 'Ahmedabad, India',
  },
  {
    studentId: 'STU003',
    name: 'Michael Chen',
    email: 'michael.chen@example.com',
    phone: '+1 4155550134',
    gender: 'Male',
    course: 'Electrical Engineering',
    address: 'San Francisco, USA',
  },
  {
    studentId: 'STU004',
    name: 'Sarah Johnson',
    email: 'sarah.johnson@example.com',
    phone: '+44 7700900123',
    gender: 'Female',
    course: 'Graphic Design',
    address: 'London, United Kingdom',
  },
  {
    studentId: 'STU005',
    name: 'David Kim',
    email: 'david.kim@example.com',
    phone: '+82 1023456789',
    gender: 'Male',
    course: 'Mathematics',
    address: 'Seoul, South Korea',
  },
]

export function loadStudents() {
  try {
    const savedData = localStorage.getItem(STORAGE_KEY)

    if (savedData) {
      const students = JSON.parse(savedData)
      if (Array.isArray(students)) {
        return students
      }
    }
  } catch (error) {
    console.log('Could not read saved students:', error)
  }

  return SAMPLE_STUDENTS
}
