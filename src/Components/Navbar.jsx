import '../styles/navbar.css'
import logo from '../assets/image.png'

function Navbar() {
  return (
    <header className="header">
      <div className="header-container">
        <div className="logo-container">
          <img src={logo} alt="do List logo" className="logo" />
        </div>
        
        <nav className="navigation">
          <a href="#about" className="nav-link">About Us</a>
          <a href="#features" className="nav-link">Features</a>
          <a href="#more" className="nav-link">More Option</a>
          <a href="#contact" className="nav-link">Contact</a>
        </nav>
        
        <div className="header-actions">
          <button className="btn-login">Log In</button>
          <button className="btn-signup">Sign Up</button>
        </div>
      </div>
    </header>
  )
}

export default Navbar

