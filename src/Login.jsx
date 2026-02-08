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
        <div className="login-links">
          <a href="#forgot">Forgot Password?</a>
          <a href="#signup">Create Account</a>
        </div>
      </div>
    </div>
  )
}

export default Login