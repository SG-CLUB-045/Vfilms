import TeamPage from './pages/TeamPage'
import AboutPage from './pages/AboutPage'
import ServicePage from './pages/ServicePage'
import PortfolioPage from './pages/PortfolioPage'
import ContactPage from './pages/ContactPage'
import Navbar from './components/Navbar'

function App() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen h-screen relative overflow-hidden" style={{
        backgroundImage: 'url(/bg.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        backgroundAttachment: 'fixed'
      }}>

        {/* Main Content Container */}
        <div className="relative min-h-screen flex">
          {/* Left Section - Mandala */}
          <div className="w-[35%] flex items-center justify-center relative py-16">
          <div className="relative w-full max-w-3xl ml-[25%]">
            <img 
              src="/Hero Mandala.svg" 
              alt="Hero Mandala" 
              className="w-full h-auto"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="flex items-center gap-3">
                <img 
                  src="/VFilms Logo.png" 
                  alt="VFilms Logo" 
                  className="h-20 w-auto"
                />
              </div>
            </div>
          </div>
          </div>

          {/* Right Section - Content */}
          <div className="w-[65%] relative px-16 py-16">
            {/* Main Content */}
            <div className="flex flex-col justify-center h-full">
              {/* Main Heading */}
              <h1 className="text-5xl md:text-7xl font-islandmoments text-gray-900 leading-[1.1] mb-10 font-normal text-center">
                Varnan is where stories find<br />
                their voice and form
              </h1>

              {/* Category List */}
              <p className="text-2xl text-[#F15D2B] mb-16 font-halant font-normal text-center">
                Films . Brands . Art
              </p>

              {/* Paragraph Text */}
              <p className="text-gray-800 text-[0.7rem] font-instrumentsans font-normal text-center">
                Since 2009, V've been telling stories - stories of people,<br />
                their journeys, and the places that shape them.<br />
                Some begin in polished boardrooms, others in humble<br />
                village squares. But every story starts the same way - by<br />
                listening with intention.V believes it takes trust, patience, <br/>
                and an eye for the unseen to capture what truly matters.<br />
                V doesn't just tell stories - V honors them.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Team Page */}
      <TeamPage />

      {/* About Page */}
      <AboutPage />

      {/* Service Page */}
      <ServicePage />

      {/* Portfolio Page */}
      <PortfolioPage />

      {/* Contact Page */}
      <ContactPage />
    </>
  )
}

export default App
