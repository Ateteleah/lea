import './Login.css'

function Login() {
  return (
    <div className="login">
      <div className="header">
        
        <h1>Log In</h1>
        <p className="intro">Welcome to the login page where you can access your account securely</p>
      
      </div>
      <div className="login-form">
        <form>
          <input type="email" placeholder="Email Address" />
          <input type="password" placeholder="Password" />
          <button type="submit">Log In</button>
        </form>
        <div className="social-login">
          <p className="social-title">Or continue with</p>
          <div className="social-buttons">
            <a className="social-btn facebook" href="#facebook" aria-label="Continue with Facebook">
              <span className="social-icon">f</span> Facebook
            </a>
            <a className="social-btn instagram" href="#instagram" aria-label="Continue with Instagram">
              <span className="social-icon">◎</span> Instagram
            </a>
            <a className="social-btn twitter" href="#twitter" aria-label="Continue with Twitter">
              <span className="social-icon">𝕏</span> Twitter
            </a>
          </div>
        </div>
        <div className="login-links">
          <a href="#forgot">Forgot Password?</a>
          <a href="#signup">Create Account</a>
        </div>
      </div>
    </div>
  )
}

export default Login