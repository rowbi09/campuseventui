export default function Dashboard() {
  return (
    <div className="container">
      <h2>Dashboard</h2>
      <p>Welcome! You are logged in.</p>

      <div className="dashboard-grid">

        <div className="card blue">
          <h3>Total Events</h3>
          <p>5 Events Available</p>
        </div>

        <div className="card green">
          <h3>Status</h3>
          <p>System running normally</p>
        </div>

        <div className="card orange">
          <h3>Users</h3>
          <p>1 Active User</p>
        </div>

        <div className="card purple">
          <h3>Notifications</h3>
          <p>No new alerts</p>
        </div>

      </div>
    </div>
  );
}