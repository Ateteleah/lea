import './AboutUs.css'
import { sharePage } from './SharePages'

function AboutUs() {
  return (
    <div className="about-us">
      <div className="header">
        <h1>About Us</h1>
        <p className="intro">
          Welcome to our company information page where you can learn about our mission, team, and history
        </p>
        <button onClick={() => sharePage('about')} className="share-button">Share This Page</button>
      </div>

      {/* Cards Section */}
      <div className="cards">
        <div className="card">
          <h2>Our Mission</h2>
          <p>
            Our mission is to deliver innovative and reliable technology solutions
            that help businesses grow and succeed.
          </p>
        </div>

        <div className="card">
          <h2>Our Team</h2>
          <p>
            We are a team of skilled developers, designers, and engineers who are
            passionate about quality and creativity.
          </p>
        </div>

        <div className="card">
          <h2>Our History</h2>
          <p>
            Founded in 2020, our company has grown from a small startup into a
            trusted technology partner worldwide.
          </p>
        </div>
      </div>
    </div>
  )
}

export default AboutUs
