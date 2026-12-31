import { Outlet } from 'react-router-dom'
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import ScrollToHash from './ScrollToHash.jsx'
import './legacy.css'

export default function LegacyLayout() {
  return (
    <div className="legacy-app">
      <ScrollToHash />
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
