import { useState, useEffect, useRef } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import Swal from "sweetalert2";
import "./GlobalNavBar.css";

const GlobalNavBar = ({ isLoggedIn, onLogout }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const [theme, setTheme] = useState(localStorage.getItem("theme") || "dark");
  const [searchQuery, setSearchQuery] = useState("");
  const [showResults, setShowResults] = useState(false);
  const [filteredResults, setFilteredResults] = useState([]);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [user, setUser] = useState(null);
  const searchRef = useRef(null);

  /* ── Theme ── */
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    document.body.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => setTheme(prev => prev === "dark" ? "light" : "dark");

  /* ── User ── */
  useEffect(() => {
    const stored = localStorage.getItem("user");
    if (stored) setUser(JSON.parse(stored));
  }, [isLoggedIn]);

  /* ── Search ── */
  const pages = [
    { title: "Home", path: "/" },
    { title: "Clubs", path: "/clubs" },
    { title: "Communities", path: "/communities" },
    { title: "Department Society", path: "/department-society" },
    { title: "Professional Society", path: "/professional-society" },
    { title: "Join Now", path: "/join-now" },
    { title: "Profile", path: "/my-profile" },
    { title: "Settings", path: "/settings" },
  ];

  const handleSearch = (e) => {
    const q = e.target.value;
    setSearchQuery(q);
    if (q.trim()) {
      setFilteredResults(pages.filter(p => p.title.toLowerCase().includes(q.toLowerCase())));
      setShowResults(true);
    } else {
      setShowResults(false);
    }
  };

  const handleResultClick = (path) => {
    navigate(path);
    setSearchQuery("");
    setShowResults(false);
  };

  /* ── Close search on outside click ── */
  useEffect(() => {
    const handleClick = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setShowResults(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  /* ── Login/Logout ── */
  const handleLoginLogout = () => {
    if (isLoggedIn) {
      onLogout();
    } else {
      navigate("/login");
    }
  };

  /* ── Helpers ── */
  const isActive = (path) => location.pathname === path;

  const getRoleDashboard = () => {
    if (!user) return "/";
    const role = user.role_name;
    if (role === "Admin") return "/admin-dashboard";
    if (role === "Student Secretary") return "/student-secretary-dashboard";
    if (role === "Faculty Advisory") return "/faculty-dashboard";
    if (role === "Co Curricular Coordinator") return "/Co-Curricular-Coordinator-dashboard";
    return "/";
  };

  return (
    <header className="gnb-root">
      {/* ── TOP BAR ── */}
      <div className="gnb-topbar">
        <div className="gnb-topbar-inner">
          {/* Logo */}
          <Link to={isLoggedIn ? getRoleDashboard() : "/"} className="gnb-logo">
            <img
              src="/chandigarh-university-cu-logo-png_seeklogo-432515.png"
              alt="CU Logo"
              className="gnb-logo-img"
            />
            <div className="gnb-logo-text">
              <span className="gnb-logo-title">CU INTRANET</span>
              <span className="gnb-logo-sub">CHANDIGARH UNIVERSITY</span>
            </div>
          </Link>

          {/* Search */}
          <div className="gnb-search-wrap" ref={searchRef}>
            <svg className="gnb-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="text"
              className="gnb-search-input"
              placeholder="Search clubs, events, topics..."
              value={searchQuery}
              onChange={handleSearch}
              onFocus={() => searchQuery && setShowResults(true)}
            />
            {showResults && filteredResults.length > 0 && (
              <div className="gnb-search-dropdown">
                {filteredResults.map((r, i) => (
                  <button key={i} className="gnb-search-result" onClick={() => handleResultClick(r.path)}>
                    {r.title}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="gnb-actions">
            {/* Theme toggle */}
            <button
              className="gnb-theme-btn"
              onClick={toggleTheme}
              title="Toggle dark/light mode"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="5" />
                  <line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" />
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                  <line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" />
                  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              )}
            </button>

            {/* Login / User */}
            {isLoggedIn ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div className="gnb-user-avatar" title={user?.user_name || "User"}>
                  {(user?.user_name || "U").charAt(0).toUpperCase()}
                </div>
                <button className="gnb-login-btn" onClick={handleLoginLogout} id="gnb-nav-logout-btn">
                  LOGOUT
                </button>
              </div>
            ) : (
              <button className="gnb-login-btn" onClick={handleLoginLogout} id="gnb-login-btn">
                LOGIN
              </button>
            )}

            {/* Hamburger (mobile) */}
            <button
              className="gnb-hamburger"
              onClick={() => setIsMobileMenuOpen(o => !o)}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="18" x2="21" y2="18" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* ── SUB NAV ── */}
      <nav className="gnb-subnav">
        <div className="gnb-subnav-inner">
          <ul className="gnb-subnav-links">
            <li>
              <Link to="/" className={`gnb-subnav-link ${isActive("/") ? "active" : ""}`} id="gnb-nav-home">
                HOME
              </Link>
            </li>
            <li>
              <Link to="/clubs" className={`gnb-subnav-link ${isActive("/clubs") ? "active" : ""}`} id="gnb-nav-clubs">
                CLUBS
              </Link>
            </li>
            <li>
              <Link to="/communities" className={`gnb-subnav-link ${isActive("/communities") ? "active" : ""}`} id="gnb-nav-communities">
                COMMUNITIES
              </Link>
            </li>
            <li>
              <Link to="/department-society" className={`gnb-subnav-link ${isActive("/department-society") ? "active" : ""}`} id="gnb-nav-departments">
                DEPARTMENTS
              </Link>
            </li>
            <li>
              <Link to="/professional-society" className={`gnb-subnav-link ${isActive("/professional-society") ? "active" : ""}`} id="gnb-nav-professional">
                PROFESSIONAL
              </Link>
            </li>
          </ul>

          <div className="gnb-subnav-ctas">
              <button
                className="gnb-btn-ghost"
                onClick={() => navigate("/Register-New-Entity")}
                id="gnb-register-entity-btn"
              >
                Register Entity
              </button>
            
               {/* <button
                className="gnb-btn-ghost"
                onClick={() => {
                  Swal.fire({
                    icon: "info",
                    title: "Core Committee Applications",
                    text: "Please login to apply for Core Committee positions.",
                  });
                }}
                id="gnb-core-btn"
              >
                Apply for Core Committee
              </button> */}
            
            <button
              className="gnb-btn-red"
              onClick={() => navigate("/join-now")}
              id="gnb-join-now-btn"
            >
              Join Now
            </button>
            
          </div>
        </div>
      </nav>

      {/* ── MOBILE MENU ── */}
      {isMobileMenuOpen && (
        <div className="gnb-mobile-menu">
          <Link to="/" className="gnb-mobile-item" onClick={() => setIsMobileMenuOpen(false)}>🏠 Home</Link>
          <Link to="/clubs" className="gnb-mobile-item" onClick={() => setIsMobileMenuOpen(false)}>🎯 Clubs</Link>
          <Link to="/communities" className="gnb-mobile-item" onClick={() => setIsMobileMenuOpen(false)}>👥 Communities</Link>
          <Link to="/department-society" className="gnb-mobile-item" onClick={() => setIsMobileMenuOpen(false)}>🏢 Departments</Link>
          <Link to="/professional-society" className="gnb-mobile-item" onClick={() => setIsMobileMenuOpen(false)}>💼 Professional Societies</Link>
          <Link to="/join-now" className="gnb-mobile-item" onClick={() => setIsMobileMenuOpen(false)}>✨ Join Now</Link>
          {isLoggedIn ? (
            <>
              <Link to={getRoleDashboard()} className="gnb-mobile-item" onClick={() => setIsMobileMenuOpen(false)}>📊 Dashboard</Link>
              <button className="gnb-mobile-item gnb-mobile-logout" onClick={() => { setIsMobileMenuOpen(false); handleLoginLogout(); }}>
                🚪 Logout
              </button>
            </>
          ) : (
            <button className="gnb-mobile-item" onClick={() => { setIsMobileMenuOpen(false); navigate("/login"); }}>
              🔐 Login
            </button>
          )}
        </div>
      )}
    </header>
  );
};

export default GlobalNavBar;
