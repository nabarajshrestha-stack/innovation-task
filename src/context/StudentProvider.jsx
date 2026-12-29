import { useEffect, useState } from 'react'
import {
  STORAGE_KEY,
  SAMPLE_STUDENTS,
  loadStudents,
} from '../data/studentData.jsx'
import { StudentContext } from './StudentContext.jsx'

export function StudentProvider({ children }) {
  const [students, setStudents] = useState(loadStudents)
  const [searchQuery, setSearchQuery] = useState('')
  const [courseFilter, setCourseFilter] = useState('All Courses')
  const [selectedStudent, setSelectedStudent] = useState(null)
  const [toast, setToast] = useState('')

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students))
  }, [students])

  useEffect(() => {
    if (toast === '') {
      return
    }

    const timer = setTimeout(() => {
      setToast('')
    }, 3000)

    return () => clearTimeout(timer)
  }, [toast])

  function showToast(message) {
    setToast(message)
  }

  function addStudent(formData) {
    const updatedStudents = [...students, formData]
    setStudents(updatedStudents)
    showToast(formData.name + ' was added successfully.')
  }

  function updateStudent(oldStudentId, formData) {
    const updatedStudents = students.map((student) => {
      if (student.studentId === oldStudentId) {
        return formData
      }
      return student
    })
    setStudents(updatedStudents)

    if (courseFilter !== 'All Courses') {
      let courseExists = false
      for (let i = 0; i < updatedStudents.length; i++) {
        if (updatedStudents[i].course === courseFilter) {
          courseExists = true
        }
      }
      if (!courseExists) {
        setCourseFilter('All Courses')
      }
    }

    showToast(formData.name + ' was updated successfully.')
  }

  function deleteStudent(student) {
    const answer = window.confirm(
      'Are you sure you want to delete ' +
        student.name +
        ' (' +
        student.studentId +
        ')? This cannot be undone.',
    )

    if (!answer) {
      return
    }

    const remainingStudents = students.filter((item) => {
      return item.studentId !== student.studentId
    })
    setStudents(remainingStudents)

    if (courseFilter !== 'All Courses') {
      let courseExists = false
      for (let i = 0; i < remainingStudents.length; i++) {
        if (remainingStudents[i].course === courseFilter) {
          courseExists = true
        }
      }
      if (!courseExists) {
        setCourseFilter('All Courses')
      }
    }

    if (selectedStudent && selectedStudent.studentId === student.studentId) {
      setSelectedStudent(null)
    }

    showToast(student.name + ' was deleted.')
  }

  function resetSamples() {
    const answer = window.confirm(
      'Reset all student data back to the 5 sample students? Your current records will be replaced.',
    )

    if (!answer) {
      return
    }

    setStudents(SAMPLE_STUDENTS)
    setSearchQuery('')
    setCourseFilter('All Courses')
    showToast('Student data was reset to sample records.')
  }

  function clearAll() {
    const answer = window.confirm(
      'Delete all student records? This cannot be undone.',
    )

    if (!answer) {
      return
    }

    setStudents([])
    setSearchQuery('')
    setCourseFilter('All Courses')
    showToast('All student records were cleared.')
  }

  const value = {
    students,
    searchQuery,
    setSearchQuery,
    courseFilter,
    setCourseFilter,
    selectedStudent,
    setSelectedStudent,
    toast,
    addStudent,
    updateStudent,
    deleteStudent,
    resetSamples,
    clearAll,
  }

  return (
    <StudentContext.Provider value={value}>{children}</StudentContext.Provider>
  )
}

