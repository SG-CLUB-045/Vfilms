import './ServicePage.css'

function ServicePage() {
  return (
    <div className="service-container">

      {/* Main Content */}
      <div className="service-main-content">
        {/* Motto */}
        <div className="service-motto-container">
          <h2 className="service-motto">The storyboard reveals the breadth of our craft.</h2>
          <div className="service-brushstroke"></div>
        </div>

        {/* Service Images */}
        <div className="service-images-container">
          {/* Film Production */}
          <div className="service-image-wrapper image-1">
            <div className="service-tape tape-1"></div>
            <div className="service-polaroid">
              <img 
                src="/pers1.png" 
                alt="Film Production" 
                className="service-image"
              />
              <p className="service-image-label">Film Production</p>
            </div>
          </div>

          {/* Branding */}
          <div className="service-image-wrapper image-2">
            <div className="service-tape tape-2"></div>
            <div className="service-polaroid">
              <img 
                src="/pers2.png" 
                alt="Branding" 
                className="service-image"
              />
              <p className="service-image-label">Branding</p>
            </div>
          </div>

          {/* Art Curation */}
          <div className="service-image-wrapper image-3">
            <div className="service-tape tape-3"></div>
            <div className="service-polaroid">
              <img 
                src="/pers3.png" 
                alt="Art Curation" 
                className="service-image"
              />
              <p className="service-image-label">Art Curation</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Border */}
      <div className="service-bottom-border">
        <img 
          src="/Frame 33.svg" 
          alt="Decorative Border" 
          className="service-border-image"
        />
      </div>
    </div>
  )
}

export default ServicePage

