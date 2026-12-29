const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: '🏠' },
  { id: 'students', label: 'All Students', icon: '👥' },
  { id: 'add', label: 'Add Student', icon: '➕' },
  { id: 'settings', label: 'Settings', icon: '⚙️' },
  { id: 'home', label: 'Home Page', icon: '🌐' },
  { id: 'register', label: 'Register', icon: '📝' },
]

export default function Sidebar({ activePage, isOpen, onNavigate, onClose }) {
  return (
    <>
      <aside className={isOpen ? 'sidebar sidebar-open' : 'sidebar'}>
        <div className="sidebar-brand">
          <div className="brand-mark">🎓</div>
          <div>
            <h1 className="brand-name">EduAdmin</h1>
            <p className="brand-subtitle">Student Management</p>
          </div>
          <button
            type="button"
            className="sidebar-close"
            aria-label="Close menu"
            onClick={onClose}
          >
            ×
          </button>
        </div>

        <nav className="sidebar-nav" aria-label="Main navigation">
          <p className="nav-label">Menu</p>
          <ul>
            {navItems.map((item) => {
              let linkClass = 'nav-link'
              if (item.id === activePage) {
                linkClass = 'nav-link active'
              }

              return (
                <li key={item.id}>
                  <button
                    type="button"
                    className={linkClass}
                    onClick={() => onNavigate(item.id)}
                  >
                    <span className="nav-icon">{item.icon}</span>
                    {item.label}
                  </button>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-tip">
            <span className="tip-dot"></span>
            <div>
              <strong>Offline &amp; Private</strong>
              <p>Data is stored only in your browser.</p>
            </div>
          </div>
        </div>
      </aside>

      {isOpen && (
        <button
          type="button"
          className="sidebar-overlay"
          aria-label="Close sidebar"
          onClick={onClose}
        ></button>
      )}
    </>
  )
}
