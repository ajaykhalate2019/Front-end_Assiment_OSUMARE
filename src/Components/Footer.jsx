import '../styles/footer.css'
import logo from '../assets/image.png'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          {/* Leftmost Section - Logo and Newsletter */}
          <div className="footer-section newsletter-section">
            <div className="footer-logo-container">
              <img src={logo} alt="do List logo" className="footer-logo" />
            </div>
            <p className="newsletter-text">
              Subscribe to our newsletter for the latest features and updates delivered to you.
            </p>
            <div className="newsletter-form">
              <input 
                type="email" 
                placeholder="Your email here" 
                className="email-input"
              />
              <button className="join-button">Join</button>
            </div>
            <p className="consent-text">
              By subscribing, you consent to our Privacy Policy and agree to receive updates.
            </p>
          </div>

          {/* Second Section - Useful Links */}
          <div className="footer-section">
            <h3 className="footer-heading">Useful Links</h3>
            <ul className="footer-links">
              <li><a href="#home">Home Page</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#contact">Contact Us</a></li>
              <li><a href="#blog">Blog Posts</a></li>
              <li><a href="#faqs">FAQs</a></li>
            </ul>
          </div>

          {/* Third Section - Resources */}
          <div className="footer-section">
            <h3 className="footer-heading">Resources</h3>
            <ul className="footer-links">
              <li><a href="#help">Help Center</a></li>
              <li><a href="#guide">User Guide</a></li>
              <li><a href="#forum">Community Forum</a></li>
              <li><a href="#feedback">Feedback</a></li>
              <li><a href="#support">Support</a></li>
            </ul>
          </div>

          {/* Fourth Section - Connect With Us */}
          <div className="footer-section">
            <h3 className="footer-heading">Connect With Us</h3>
            <ul className="footer-links social-links">
              <li>
                <a href="#facebook" className="social-link">
                  <span className="social-icon facebook">f</span>
                  Facebook
                </a>
              </li>
              <li>
                <a href="#instagram" className="social-link">
                  <span className="social-icon instagram">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                    </svg>
                  </span>
                  Instagram
                </a>
              </li>
              <li>
                <a href="#twitter" className="social-link">
                  <span className="social-icon twitter">X</span>
                  X
                </a>
              </li>
              <li>
                <a href="#linkedin" className="social-link">
                  <span className="social-icon linkedin">in</span>
                  LinkedIn
                </a>
              </li>
              <li>
                <a href="#youtube" className="social-link">
                  <span className="social-icon youtube">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M10 16.5l6-4.5-6-4.5v9zM12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"></path>
                    </svg>
                  </span>
                  YouTube
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <p className="copyright">© 2024 Osumare. All rights reserved.</p>
            <div className="footer-policies">
              <a href="#privacy">Privacy Policy</a>
              <a href="#terms">Terms of Service</a>
              <a href="#cookies">Cookie Settings</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

