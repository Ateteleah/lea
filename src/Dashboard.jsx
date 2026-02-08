import './Dashboard.css'

function Dashboard() {
  return (
    <div className="dashboard">
      <div className="header">
        <h1>Dashboard</h1>
        <p className="welcome-text">Welcome to your personal dashboard where you can view your account details and system statistics</p>
      </div>
      <div className="cards-container">
        <div className="card">
          <h3>User Credentials</h3>
          <div className="card-content">
            <p><strong>Username:</strong> john_doe</p>
            <p><strong>Email:</strong> john@example.com</p>
            <p><strong>Role:</strong> Admin</p>
          </div>
        </div>
        
        <div className="card">
          <h3>Number of Users</h3>
          <div className="card-content">
            <div className="stat-number">1,247</div>
            <p>Total registered users</p>
          </div>
        </div>
        
        <div className="card">
          <h3>Logged In</h3>
          <div className="card-content">
            <div className="status online">Online</div>
            <p>Last login: 2 hours ago</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard