import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import './App.css'
import Header from './Header.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Features from './components/Features.jsx'
import Product from './components/Product.jsx'
import Contact from './components/Contact.jsx'
import DetailPage from './components/DetailPage.jsx'
import Rendering from './components/Rendering.jsx'
import State from './components/State.jsx'
import Popup from './components/Popup.jsx'
import Register from './components/Register.jsx'
import Profile from './components/Profile.jsx'
import UseEffect from './components/UseEffect.jsx'
import ScrollToHash from './components/ScrollToHash.jsx'

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToHash />
      <Header />
      <Routes>
        <Route path="/" element={<Register />} />
        <Route path="/register" element={<Register />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/home" element={
          <>
            <Hero />
            <About />
            <Features />
            <Product />
            <Contact />
          </>
        } />
        <Route path="/about" element={<About />} />
        <Route path="/features" element={<Features />} />
        <Route path="/products" element={<Product />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/detail-page/:index" element={<DetailPage />} />
        <Route path="/render" element={<Rendering />} />
        <Route path="/state" element={<State />} />
        <Route path="/pop" element={<Popup />} />
        <Route path="/use-effect" element={<UseEffect />} />
        <Route path="*" element={
          <div className="detail-page">
            <h1>Page not found</h1>
            <Link to="/home" className="btn">Go Home</Link>
          </div>
        } />
      </Routes>
    </BrowserRouter>
  )
}
