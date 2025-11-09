import './TeamPage.css'

function TeamPage() {
  return (
    <div className="team-container">
      {/* Sticky Note - Top Left */}
      <div className="sticky-note-container">
        <img 
          src="/clip.svg" 
          alt="Paper clip" 
          className="sticky-note-clip"
        />
        <p className="sticky-note-text">
          Some craft films. Some build brands. Some curate art. We bring it all together - a collective of storytellers driven by one belief: every project deserves to be more than just a message; it should become a masterpiece.<br /> 
          From first spark to final frame, from raw ideas to timeless visuals - we shape stories that stay with you.
        </p>
      </div>

      {/* Left Visual - India Gate */}
      <div className="india-gate-container">
        <img 
          src="/indiagate.png" 
          alt="India Gate" 
          className="india-gate-image w-[70%] h-[70%]"
        />
      </div>

      {/* Right Visual - Group 16 (Arrows and Labels) */}
      <div className="group-16-container">
        <img 
          src="/Group 16.svg" 
          alt="Arrows and Labels" 
          className="group-16-image"
        />
      </div>

      {/* Right Visual - Group of People (Centered among arrows) */}
      <div className="group-container">
        <img 
          src="/Group 2.svg" 
          alt="Group of People" 
          className="group-image"
        />
      </div>

    </div>
  )
}

export default TeamPage

