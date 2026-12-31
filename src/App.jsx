import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'

import LegacyLayout from './components/others/LegacyLayout.jsx'
import Hero from './components/others/Hero.jsx'
import About from './components/others/About.jsx'
import Features from './components/others/Features.jsx'
import Product from './components/others/Product.jsx'
import Contact from './components/others/Contact.jsx'
import DetailPage from './components/others/DetailPage.jsx'
import Rendering from './components/others/Rendering.jsx'
import State from './components/others/State.jsx'
import Popup from './components/others/Popup.jsx'
import Register from './components/others/Register.jsx'
import Profile from './components/others/Profile.jsx'
import UseEffect from './components/others/UseEffect.jsx'

export default function App() {
  return (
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

        <Route
          path="*"
          element={
            <div className="detail-page">
              <h1>Page not found</h1>
              <Link to="/" className="btn">
                Go Home
              </Link>
            </div>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}
