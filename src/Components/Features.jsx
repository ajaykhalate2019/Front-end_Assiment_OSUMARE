import '../styles/features.css'

function Features() {
  const features = [
    {   
      number: '01',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="3" width="10" height="10" rx="2"></rect>
          <rect x="11" y="11" width="10" height="10" rx="2"></rect>
        </svg>
      ),
      title: 'User-Friendly Interface',
      description: 'Our platform offers seamless task management to boost your efficiency.'
    },
    {
      number: '02',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <line x1="22" y1="2" x2="11" y2="13"></line>
          <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
        </svg>
      ),
      title: 'Collaborate & Share Effortlessly',
      description: 'Invite team members to work together and achieve your goals faster.'
    },
    {
      number: '03',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
          <circle cx="9" cy="7" r="4"></circle>
          <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
          <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
          <circle cx="18" cy="7" r="2"></circle>
          <circle cx="12" cy="2" r="1.5" fill="currentColor"></circle>
          <path d="M12 2v2M12 4l-1 1M12 4l1 1"></path>
        </svg>
      ),
      title: 'Effortless Collaboration',
      description: 'Invite team members to work together and achieve your goals faster.'
    },
    {
      number: '04',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"></path>
          <rect x="9" y="3" width="6" height="4" rx="1"></rect>
          <polyline points="8 11 9 12 11 10" strokeWidth="2.5"></polyline>
          <line x1="8" y1="14" x2="8" y2="14" strokeWidth="3" strokeLinecap="round"></line>
          <line x1="8" y1="17" x2="8" y2="17" strokeWidth="3" strokeLinecap="round"></line>
          <path d="M16 12l2-2 2 2" strokeWidth="2"></path>
          <line x1="18" y1="10" x2="18" y2="14" strokeWidth="2"></line>
        </svg>
      ),
      title: 'Seamless Access',
      description: 'Stay connected and manage your tasks on the go with ease.'
    }
  ]

  return (
    <section className="features-section">
      <h2 className="features-title">
        Transform Your Productivity with Our Innovative To-Do List Features
      </h2>
      <div className="features-grid">
        {features.map((feature, index) => (
          <div key={index} className="feature-card">
            <span className="card-number">{feature.number}</span>
            <div className="card-icon-container">
              {feature.icon}
            </div>
            <h3 className="card-title">{feature.title}</h3>
            <div className="card-separator"></div>
            <p className="card-description">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Features

