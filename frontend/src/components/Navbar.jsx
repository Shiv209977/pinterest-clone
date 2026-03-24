import { useState, useRef, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Navbar.css";

const PinterestLogo = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="#e60023">
    <path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z" />
  </svg>
);

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");
  const menuRef = useRef(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false);
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate("/login");
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <Link to="/" className="nav-logo"><PinterestLogo /></Link>

      <Link to="/" className={`nav-pill ${isActive("/") ? "active" : ""}`}>Home</Link>

      <div className="nav-search">
        <svg className="search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
        </svg>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && setSearch("")}
          placeholder="Search for ideas..."
        />
      </div>

      <div className="nav-right">
        {user ? (
          <>
            <Link to="/create" className={`nav-pill ${isActive("/create") ? "active" : ""}`}>Create</Link>
            <div className="nav-avatar-wrap" ref={menuRef}>
              <button className="nav-avatar-btn" onClick={() => setMenuOpen((o) => !o)}>
                {user.avatar
                  ? <img src={user.avatar} alt={user.username} className="nav-avatar-img" />
                  : <div className="nav-avatar-initials">{user.username?.[0]?.toUpperCase()}</div>
                }
              </button>
              {menuOpen && (
                <div className="nav-dropdown">
                  <div className="nav-dropdown-header">
                    <p className="nav-dd-name">{user.username}</p>
                    <p className="nav-dd-email">{user.email}</p>
                  </div>
                  <Link to={`/profile/${user._id}`} className="nav-dd-item" onClick={() => setMenuOpen(false)}>
                    Your profile
                  </Link>
                  <Link to="/create" className="nav-dd-item" onClick={() => setMenuOpen(false)}>
                    Create Pin
                  </Link>
                  <div className="nav-dd-divider" />
                  <button className="nav-dd-item logout" onClick={handleLogout}>Log out</button>
                </div>
              )}
            </div>
          </>
        ) : (
          <>
            <Link to="/login" className="btn-red" style={{ padding: "8px 18px", fontSize: 14 }}>Log in</Link>
            <Link to="/register" className="btn-outline" style={{ padding: "7px 18px", fontSize: 14 }}>Sign up</Link>
          </>
        )}
      </div>
    </nav>
  );
}
