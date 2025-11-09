import { useState, useEffect } from 'react'
import './Navbar.css'

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY
      setIsScrolled(scrollPosition > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const toggleNavbar = () => {
    setIsOpen(!isOpen)
  }

  return (
    <nav className={`navbar ${isOpen ? 'navbar-open' : ''} ${isScrolled ? 'navbar-scrolled' : ''}`}>
      <div className="navbar-content">
        {/* VFilms Logo - Appears on scroll */}
        <div className={`navbar-logo ${isScrolled ? 'navbar-logo-visible' : ''}`}>
          <img 
            src="/VFilms Logo.png" 
            alt="VFilms Logo" 
            className="navbar-logo-image"
          />
        </div>

        {/* Navigation Links */}
        <div className={`navbar-links ${isOpen ? 'navbar-links-visible' : ''}`}>
          <a href="#services" className="navbar-link">Services</a>
          <a href="#stories" className="navbar-link">Their Stories</a>
          <a href="#about" className="navbar-link">Our Story</a>
          <a href="#varnan" className="navbar-link">Varnan</a>
        </div>

        {/* Let's Talk Button */}
        <button className={`navbar-cta ${isOpen ? 'navbar-cta-visible' : ''}`}>
          <span>Let's Talk</span>
          <svg 
            width="16" 
            height="16" 
            viewBox="0 0 16 16" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
            className="navbar-envelope-icon"
          >
            <path 
              d="M2 3L8 8L14 3M2 3H14M2 3V13H14V3" 
              stroke="white" 
              strokeWidth="1.5" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            />
          </svg>
        </button>

        {/* Toggle Button */}
        <button className="navbar-toggle" onClick={toggleNavbar}>
          <img 
            src={isOpen ? "/Open.svg" : "/Frame 1.svg"} 
            alt={isOpen ? "Close" : "Open Menu"} 
            className="navbar-toggle-icon"
          />
        </button>
      </div>
    </nav>
  )
}

export default Navbar

