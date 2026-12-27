import React from 'react'
import './App.css'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'

import Header from './Header'
import Hero from './components/Hero'
import About from './components/About'
import Product from './components/Product'
import Contact from './components/Contact'
import Footer from './components/Footer'
import DetailPage from './components/DetailPage'
import Rendering from './components/Rendering'
import State from './components/State'
import Popup from './components/Popup'
import Features from './components/Features'
import ScrollToHash from './components/ScrollToHash'

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToHash />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={
            <>
              <Hero />
              <About />
              <Features />
              <Product />
              <Contact />
            </> }/>
          <Route path="/detail-page/:index" element={<DetailPage />} />
          <Route path="/render" element={<Rendering />} />
          <Route path="/state" element={<State />} />
          <Route path="/pop" element={<Popup />} />
          <Route path="*" element={
            <div className="detail-page">
              <h1>Page not found</h1>
              <Link to="/" className="btn">Go Home</Link>
            </div>
          } />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  )
}
