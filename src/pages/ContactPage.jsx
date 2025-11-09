import { useState } from 'react'
import './ContactPage.css'

function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  })
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showSuccessMessage, setShowSuccessMessage] = useState(false)

  // Email validation function
  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault()
    setShowSuccessMessage(false)
    
    // Validation
    const newErrors = {}

    // Check for empty required fields
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required'
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address'
    }
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required'
    }

    // If there are errors, set them and return
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    // Clear previous errors
    setErrors({})
    setIsSubmitting(true)

    try {
      const response = await fetch('https://vernanbackend.ezlab.in/api/contact-us/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim() || '',
          message: formData.message.trim()
        })
      })

      if (response.status === 200) {
        // Success - show success message
        setShowSuccessMessage(true)
        // Reset form
        setFormData({
          name: '',
          email: '',
          phone: '',
          message: ''
        })
        // Hide success message after 5 seconds
        setTimeout(() => {
          setShowSuccessMessage(false)
        }, 5000)
      } else {
        // Handle error response
        const errorData = await response.json()
        setErrors({ submit: 'Failed to submit form. Please try again.' })
      }
    } catch (error) {
      console.error('Error submitting form:', error)
      setErrors({ submit: 'An error occurred. Please try again later.' })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="contact-container">
      {/* Top Right Decorative Element */}
      <div className="contact-top-decoration">
        <img 
          src="/fttop.png" 
          alt="Top Decoration" 
          className="contact-top-decoration-image"
        />
      </div>

      {/* Bottom Left Decorative Element */}
      <div className="contact-bottom-decoration">
        <img 
          src="/ftbot.png" 
          alt="Bottom Decoration" 
          className="contact-bottom-decoration-image"
        />
      </div>

      {/* Main Content */}
      <div className="contact-main-content">
        {/* Left Section - Text */}
        <div className="contact-left-section">
          <div className="contact-text-content">
            <p className="contact-description">
              Whether you have an idea, a question, or simply want<br />
              to explore how V can work together, V're just a<br />
              message away.<br />
              Let's catch up over coffee.<br />
              Great stories always begin with a good conversation
            </p>
          </div>
        </div>

        {/* Right Section - Form */}
        <div className="contact-right-section">
          <div className="contact-form-container">
            <h2 className="contact-form-heading">Join the Story</h2>
            <p className="contact-form-subheading">Ready to bring your vision to life? Let's talk.</p>
            
            {/* Success Message */}
            {showSuccessMessage && (
              <div className="contact-success-message">
                Form Submitted
              </div>
            )}

            {/* Error Message */}
            {errors.submit && (
              <div className="contact-error-message">
                {errors.submit}
              </div>
            )}

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="contact-form-field">
                <input 
                  type="text" 
                  name="name"
                  placeholder="Your name*" 
                  className={`contact-input ${errors.name ? 'contact-input-error' : ''}`}
                  value={formData.name}
                  onChange={handleChange}
                />
                {errors.name && <span className="contact-error-text">{errors.name}</span>}
              </div>
              
              <div className="contact-form-field">
                <input 
                  type="email" 
                  name="email"
                  placeholder="Your email*" 
                  className={`contact-input ${errors.email ? 'contact-input-error' : ''}`}
                  value={formData.email}
                  onChange={handleChange}
                />
                {errors.email && <span className="contact-error-text">{errors.email}</span>}
              </div>
              
              <div className="contact-form-field">
                <input 
                  type="tel" 
                  name="phone"
                  placeholder="Phone" 
                  className="contact-input"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>
              
              <div className="contact-form-field">
                <textarea 
                  name="message"
                  placeholder="Your message*" 
                  className={`contact-textarea ${errors.message ? 'contact-input-error' : ''}`}
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                ></textarea>
                {errors.message && <span className="contact-error-text">{errors.message}</span>}
              </div>
              
              <button 
                type="submit" 
                className="contact-submit-button"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Submitting...' : 'Submit'}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Contact Information */}
      <div className="contact-info-container">
        <span className="contact-email">vernita@varnanfilms.co.in</span>
        <span className="contact-separator">|</span>
        <span className="contact-phone">+91 98736 84567</span>
      </div>
    </div>
  )
}

export default ContactPage

