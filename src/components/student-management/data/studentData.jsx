export const STORAGE_KEY = 'sms_students_v1'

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

  return []
}
