import './AboutPage.css'

function AboutPage() {
  return (
    <div className="about-container">
      {/* Left Section - 50% */}
      <div className="about-left-section">
        <div className="about-content">
          <h2 className="about-heading">A montage of familiar faces and names.</h2>
          <p className="about-text">
            Some stories come from the biggest names.<br />
            Others begin with bold, rising voices.<br />
            We've been fortunate to walk alongside both -<br />
            listening, creating, and building stories that matter.
          </p>

          {/* Statistical Cards */}
          <div className="about-cards-container">
            <div className="about-stat-card card-1">
              <div className="stat-number">85+</div>
              <div className="stat-label">Projects</div>
            </div>
            <div className="about-stat-card card-2">
              <div className="stat-number">50+</div>
              <div className="stat-label">Happy Clients</div>
            </div>
            <div className="about-stat-card card-3">
              <div className="stat-number">10+</div>
              <div className="stat-label">Experts Team</div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Section - 50% */}
      <div className="about-right-section">
        <div className="about-right-content">
          <p className="about-right-text">
            Every project is more than just a brief -<br />
            it's a new chapter waiting to be written.<br />
            Together, we've crafted tales that inspire,<br />
            connect, and endure.
          </p>
        </div>
        <div className="about-visual">
          <div className="about-visual-container">
            <img 
              src="/OBJECTS.svg" 
              alt="Visual Elements" 
              className="about-visual-image"
            />
            <img 
              src="/Group 10.png" 
              alt="Group 10" 
              className="about-group-image"
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default AboutPage

