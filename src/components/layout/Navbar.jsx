export default function Navbar({ title, onMenuToggle }) {
  return (
    <header className="navbar">
      <div className="navbar-left">
        <button
          type="button"
          className="menu-toggle"
          aria-label="Toggle navigation menu"
          onClick={onMenuToggle}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <div>
          <h2 className="navbar-title">{title}</h2>
          <p className="navbar-breadcrumb">Student Management System</p>
        </div>
      </div>

      <div className="navbar-right">
        <div className="welcome-text">
          <span className="welcome-greeting">Welcome back,</span>
          <span className="welcome-name">Admin</span>
        </div>
        <button
          type="button"
          className="profile-button"
          aria-label="Admin profile"
          title="Admin"
        >
          <span className="profile-icon">👤</span>
        </button>
      </div>
    </header>
  )
}
