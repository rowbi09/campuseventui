export default function Home() {
  return (
    <div className="container">
      {/* HERO SECTION */}
      <div style={{ marginBottom: "30px" }}>
        <h1>Welcome to Campus Events 🎉</h1>
        <p>
          Discover and manage upcoming school events. Stay updated with the
          latest activities happening around campus.
        </p>
      </div>

      {/* FEATURE CARDS */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
        gap: "20px"
      }}>
        
       <div className="card blue">
        
  <h3>📅 View Events</h3>
  <p>Browse all upcoming campus activities.</p>
</div>

<div className="card green">
  <h3>🔍 Search Events</h3>
  <p>Quickly find events.</p>
</div>

<div className="card orange">
  <h3>⚡ Real-Time Updates</h3>
  <p>Stay updated instantly.</p>
</div>

<div className="card purple">
  <h3>📍 Event Details</h3>
  <p>Click events to view details.</p>
</div>
</div>
    </div>
  );
}