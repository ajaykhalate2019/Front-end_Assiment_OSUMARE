import { useState } from 'react'
import '../styles/hero.css'
import heroImg from '../assets/image2.png'
import GetStartedForm from '../Components/Form/GetStartedForm'

function Hero() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  const openModal = () => {
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setIsModalOpen(false)
  }

  return (
    <>
      <div className="hero-container">
        <h1 className="hero-title">
          Simplify Your Life with Our <br /> Todo App
        </h1>

        <p className="hero-subtext">
          Stay organized and boost your productivity with our intuitive todo website. Experience a modern approach to task management that fits your lifestyle.
        </p>

        <div className="hero-buttons">
          <button className="primary-btn" onClick={openModal}>Get started</button>
          <button className="secondary-btn">Learn more</button>
        </div>
      </div>

      {/* Modal Overlay */}
      {isModalOpen && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <GetStartedForm onClose={closeModal} />
          </div>
        </div>
      )}

      {/* Two Column Cards Section */}
      <div className="hero-cards-section">
        <div className="hero-cards-wrapper">
          {/* Left Red Card */}
          <div className="hero-red-card">
            <h2 className="red-card-title">
              Organize.<br />
              Achieve.<br />
              Relax.
            </h2>
            <p className="red-card-description">
              Turn clutter into clarity, chaos into control, and dreams into done.bold visions into market success
            </p>
            <div className="red-card-buttons">
              <button className="white-btn">Get Started Today</button>
              <button className="outline-white-btn">Discover Features</button>
            </div>
          </div>

          {/* Right Testimonial Card */}
          <div className="hero-testimonial-card">
            <div className="testimonial-dots">
              <span className="dot"></span>
              <span className="dot active"></span>
              <span className="dot"></span>
            </div>
            <div className="testimonial-photo-wrapper">
              <button className="nav-arrow-left-photo">‹</button>
              <img src={heroImg} alt="Freddie Halvorson" className="testimonial-photo" />
              <div className="photo-gradient" />
              <button className="nav-arrow-right-photo">›</button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Hero

