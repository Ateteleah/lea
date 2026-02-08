import './Terms.css'
import { sharePage } from './SharePages'

function Terms() {
  return (
    <div className="terms">
      <div className="header">
        <h1>Terms & Conditions</h1>
        <p className="intro">Welcome to our terms and conditions page where you can review our service policies and user agreements</p>
        <button onClick={() => sharePage('terms')} className="share-button">Share This Page</button>
      </div>
      <div className="content">
      </div>
    </div>
  )
}

export default Terms