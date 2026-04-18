import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { EventContext } from "../context/EventContext";

export default function Events() {
  const { state } = useContext(EventContext);
  const [search, setSearch] = useState("");

  return (
    <div className="container">
      <h2>Events</h2>

      <input
        type="text"
        placeholder="Search events..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {state
        .filter(item =>
          item.title.toLowerCase().includes(search.toLowerCase())
        )
        .map(item => (
          <Link key={item.id} to={`/events/${item.id}`}>
            <div className="card">
              <span className={`badge ${item.tag.toLowerCase()}`}>
                {item.tag}
              </span>

              <h4>{item.title}</h4>
              <p>{item.body}</p>
            </div>
          </Link>
        ))}
    </div>
  );
}