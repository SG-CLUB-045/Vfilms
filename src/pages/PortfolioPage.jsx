import { useState } from 'react'
import './PortfolioPage.css'

function PortfolioPage() {
  // YouTube video list - replace with actual YouTube video IDs
  const videos = [
    { id: 'video1', thumbnail: '/pers1.png', youtubeId: 'dQw4w9WgXcQ' },
    { id: 'video2', thumbnail: '/pers2.png', youtubeId: 'dQw4w9WgXcQ' },
    { id: 'video3', thumbnail: '/pers3.png', youtubeId: 'dQw4w9WgXcQ' },
  ]

  const [currentVideoIndex, setCurrentVideoIndex] = useState(0)

  const handlePrevious = () => {
    setCurrentVideoIndex((prev) => (prev === 0 ? videos.length - 1 : prev - 1))
  }

  const handleNext = () => {
    setCurrentVideoIndex((prev) => (prev === videos.length - 1 ? 0 : prev + 1))
  }

  const handlePlayVideo = () => {
    const currentVideo = videos[currentVideoIndex]
    window.open(`https://www.youtube.com/watch?v=${currentVideo.youtubeId}`, '_blank')
  }

  const currentVideo = videos[currentVideoIndex]

  return (
    <div className="portfolio-page-container">
      {/* Main Content */}
      <div className="portfolio-main-content">
        {/* Title and Subtitle */}
        <div className="portfolio-title-container">
          <h2 className="portfolio-title">The Highlight Reel</h2>
          <p className="portfolio-subtitle">Watch the magic we've captured.</p>
        </div>

        {/* Video Player Section */}
        <div className="portfolio-video-section">
          {/* Film Strip Frame */}
          <div className="portfolio-film-strip">
            <img 
              src="/Subtract.svg" 
              alt="Film Strip" 
              className="portfolio-film-strip-image"
            />
            
            {/* Video Content Container */}
            <div className="portfolio-video-container">
              {/* Left Arrow */}
              <button className="portfolio-arrow portfolio-arrow-left" onClick={handlePrevious}>
                <img 
                  src="/Rectangleleft.svg" 
                  alt="Left Arrow" 
                  className="portfolio-arrow-image"
                />
              </button>

              {/* Video Thumbnail with Play Button */}
              <div className="portfolio-video-thumbnail">
                <img 
                  src={currentVideo.thumbnail} 
                  alt="Video Thumbnail" 
                  className="portfolio-thumbnail-image"
                />
                <div className="portfolio-play-button" onClick={handlePlayVideo}>
                  <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="40" cy="40" r="40" fill="#EF4444"/>
                    <path d="M32 24L32 56L56 40L32 24Z" fill="white"/>
                  </svg>
                </div>
              </div>

              {/* Right Arrow */}
              <button className="portfolio-arrow portfolio-arrow-right" onClick={handleNext}>
                <img 
                  src="/Rectangleright.svg" 
                  alt="Right Arrow" 
                  className="portfolio-arrow-image"
                />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Left Camera Illustration */}
      <div className="portfolio-camera-illustration">
        <img 
          src="/Cam.png" 
          alt="Camera" 
          className="portfolio-camera-image"
        />
      </div>

      {/* Bottom Right Ornament */}
      <div className="portfolio-footer-ornament">
        <img 
          src="/Footer Vector.png" 
          alt="Footer Ornament" 
          className="portfolio-ornament-image"
        />
      </div>
    </div>
  )
}

export default PortfolioPage

