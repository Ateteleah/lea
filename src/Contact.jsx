import './Contact.css'
import { sharePage } from './SharePages'

function Contact() {
  return (
    <div className="contact">
      <div className="header">
        <h1>Contact Us</h1>
        <p className="intro">Welcome to our contact page where you can reach out to our team and send us messages</p>
        <button onClick={() => sharePage('contact')} className="share-button">Share This Page</button>
      </div>
      <div className="content">
        <div className="contact-info">
          <h3>Contact Information</h3>
          <p><strong>Email:</strong> info@company.com</p>
          <p><strong>Phone:</strong> +1 (555) 123-4567</p>
          <p><strong>Address:</strong> 123 Business St, City, State 12345</p>
        </div>
        
        <div className="contact-form">
          <h3>Send us a message</h3>
          <form>
            <input type="text" placeholder="Your Name" />
            <input type="email" placeholder="Your Email" />
            <textarea placeholder="Your Message" rows="4"></textarea>
            <button type="submit">Send Message</button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Contact