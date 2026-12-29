import React from 'react'
import './App.css'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'

import { StudentProvider } from './context/StudentProvider.jsx'
import AppLayout from './components/layout/AppLayout.jsx'
import DashboardPage from './pages/DashboardPage.jsx'
import StudentsPage from './pages/StudentsPage.jsx'
import AddStudentPage from './pages/AddStudentPage.jsx'
import EditStudentPage from './pages/EditStudentPage.jsx'
import SettingsPage from './pages/SettingsPage.jsx'

import LegacyLayout from './components/legacy/LegacyLayout.jsx'
import Hero from './components/legacy/Hero.jsx'
import About from './components/legacy/About.jsx'
import Features from './components/legacy/Features.jsx'
import Product from './components/legacy/Product.jsx'
import Contact from './components/legacy/Contact.jsx'
import DetailPage from './components/legacy/DetailPage.jsx'
import Rendering from './components/legacy/Rendering.jsx'
import State from './components/legacy/State.jsx'
import Popup from './components/legacy/Popup.jsx'
import Register from './components/legacy/Register.jsx'
import Profile from './components/legacy/Profile.jsx'
import UseEffect from './components/legacy/UseEffect.jsx'

export default function App() {
  return (
    <StudentProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<LegacyLayout />}>
            <Route
              index
              element={
                <>
                  <Hero />
                  <About />
                  <Features />
                  <Product />
                  <Contact />
                </>
              }
            />
            <Route
              path="/home"
              element={
                <>
                  <Hero />
                  <About />
                  <Features />
                  <Product />
                  <Contact />
                </>
              }
            />
            <Route path="/about" element={<About />} />
            <Route path="/features" element={<Features />} />
            <Route path="/products" element={<Product />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/detail-page/:index" element={<DetailPage />} />
            <Route path="/render" element={<Rendering />} />
            <Route path="/state" element={<State />} />
            <Route path="/pop" element={<Popup />} />
            <Route path="/use-effect" element={<UseEffect />} />
            <Route path="/register" element={<Register />} />
            <Route path="/profile" element={<Profile />} />
          </Route>

          <Route path="/dashboard" element={<AppLayout />}>
            <Route index element={<DashboardPage />} />
            <Route path="students" element={<StudentsPage />} />
            <Route path="students/add" element={<AddStudentPage />} />
            <Route path="students/:studentId/edit" element={<EditStudentPage />} />
            <Route path="settings" element={<SettingsPage />} />
          </Route>

          <Route
            path="*"
            element={
              <section className="page-section">
                <div className="panel empty-state">
                  <h4>Page not found</h4>
                  <p>The page you are looking for does not exist.</p>
                  <Link to="/" className="btn btn-primary">
                    Go to Home
                  </Link>
                </div>
              </section>
            }
          />
        </Routes>
      </BrowserRouter>
    </StudentProvider>
  )
}
