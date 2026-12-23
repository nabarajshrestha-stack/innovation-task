import React from 'react'
import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Header from './Header'
import Hero from './components/Hero'
import About from './components/About'
import Product from './components/Product'
import Contact from './components/Contact'
import Footer from './components/Footer'
import DetailPage from './components/DetailPage'
import Rendering from './components/Rendering'

export default function App() {
  return (
    <BrowserRouter>
      <Header />
      <main>
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Hero />
                <About />
                <Product />
                <Contact />
              </>
            }
          />
          <Route path="/detail-page/:index" element={<DetailPage />} />
          <Route path="/render" element={<Rendering />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  )
}
