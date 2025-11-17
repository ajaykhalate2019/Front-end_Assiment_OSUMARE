import { useState } from 'react'
import '../styles/cta.css'
import heroImage from '../assets/image1.png'
import GetStartedForm from '../Components/Form/GetStartedForm'

function CTA() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  const openModal = () => {
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setIsModalOpen(false)
  }

  return (
    <>
      <section className="hero-section">
        <div className="hero-container">
          <div className="hero-image-column">
            <img src={heroImage} alt="Person holding smartphone with to-do list app" className="hero-image" />
          </div>
          
          <div className="hero-content-column">
            <h1 className="hero-heading">
              Start Organizing Your Life Today
            </h1>
            <p className="hero-description">
              Join us now and transform your productivity with our intuitive to-do list platform!
            </p>
            <div className="hero-buttons">
              <button className="btn-signup-hero" onClick={openModal}>Start Organizing</button>
              <button className="btn-learn-more">Learn More</button>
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

export default CTA

