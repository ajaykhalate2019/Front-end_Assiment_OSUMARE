import { useState } from 'react'
import '../styles/testimonials.css'
import customerImage from '../assets/giral.png'
import GetStartedForm from '../Components/Form/GetStartedForm'

function Testimonials() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  const openModal = () => {
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setIsModalOpen(false)
  }

  return (
    <>
      <section className="customer-section">
      <div className="customer-container">
        <div className="customer-header">
          <h2 className="customer-title">Customer Testimonials</h2>
          <p className="customer-subtitle">
            This tool has transformed my productivity and organization!
          </p>
        </div>

        <div className="customer-content">
          {/* Left - Testimonial Card */}
          <div className="testimonial-card-wrapper">
            <div className="testimonial-card">
              <blockquote className="testimonial-quote">
                "Using this website has made my tasks so much easier! I can't imagine my day without it."
              </blockquote>
              
              <div className="testimonial-author">
                <div className="author-indicator">
                  <div className="indicator-square"></div>
                  <div className="indicator-line"></div>
                </div>
                <div className="author-info">
                  <h4 className="author-name">Sherri Cronin</h4>
                  <p className="author-title">Project Manager, TechCorp</p>
                </div>
              </div>

              <div className="testimonial-navigation">
                <button className="nav-arrow-btn nav-arrow-left">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="15 18 9 12 15 6"></polyline>
                  </svg>
                </button>
                <button className="nav-arrow-btn nav-arrow-right active" onClick={openModal}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="9 18 15 12 9 6"></polyline>
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Right - Image Card */}
          <div className="image-card-wrapper">
            <div className="image-card">
              <img src={customerImage} alt="Customer testimonial" className="customer-image" />
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Modal Overlay */}
    {isModalOpen && (
      <div className="modal-overlay" onClick={closeModal}>
        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
          <GetStartedForm onClose={closeModal} />
        </div>
      </div>
    )}
    </>
  )
}

export default Testimonials

