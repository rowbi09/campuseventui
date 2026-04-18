import { useParams } from "react-router-dom";
import { useContext } from "react";
import { EventContext } from "../context/EventContext";

export default function EventDetails() {
  const { id } = useParams();
  const { state } = useContext(EventContext);

  const event = state.find(e => e.id === Number(id));

  if (!event) return <p className="container">Loading...</p>;

  return (
    <div className="container">
      <h2>{event.title}</h2>
      <p>{event.body}</p>
      <span className={`badge ${event.tag.toLowerCase()}`}>
        {event.tag}
      </span>
    </div>
  );
}