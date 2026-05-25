import { useNavigate, useLocation } from "react-router-dom"
import "../styles/Navbar.css"
import "../styles/Buttons.css"
import logo from "../assets/logo.png"

function Navbar({ onContactClick }) {
  const navigate = useNavigate();
  const location = useLocation();

  const isHomeActive = location.pathname === '/' || location.pathname === '/home';
  const isEquipmentActive = location.pathname === '/equipment';

  return (
    <header className="navbar">
      <div className="container navbar__inner">

        <div className="navbar__logo" style={{ cursor: "pointer" }} onClick={() => navigate("/")}>
          <img src={logo} alt="Tandoor Logo" className="logo-img" />
        </div>

        <nav className="navbar__links">

          <button
            type="button"
            onClick={() => navigate("/")}
            className={`nav-link ${isHomeActive ? "active" : ""}`}
          >
            Beranda
          </button>

          <button
            type="button"
            onClick={() => navigate("/equipment")}
            className={`nav-link ${isEquipmentActive ? "active" : ""}`}
          >
            Peralatan
          </button>

          <button 
            type="button" 
            onClick={() => navigate("/penyewaan")}
            className={`nav-link ${location.pathname === '/penyewaan' ? "active" : ""}`}
          >
            Penyewaan Saya
          </button>

          <button 
            type="button" 
            onClick={onContactClick} 
            className="nav-link nav-link--btn"
          >
            Hubungi Kami
          </button>

        </nav>

        <div className="navbar__auth">
          <button type="button" className="btn btn--ghost">
            Masuk
          </button>

          <button type="button" className="btn btn--primary">
            Daftar
          </button>
        </div>

        <button type="button" className="navbar__hamburger">
          <i className="fa-solid fa-bars"></i>
        </button>

      </div>
    </header>
  )
}

export default Navbar