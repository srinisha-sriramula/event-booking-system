import { useState } from "react";
import events from "../data/events";
import EventCard from "../components/EventCard";

function Search() {
  const [query, setQuery] = useState("");

  const filteredEvents = events.filter((event) =>
    event.title
      .toLowerCase()
      .includes(query.toLowerCase())
  );

  return (
    <div className="container mt-5">
      <h1>Search Events</h1>

      <input
        type="text"
        className="form-control mb-4"
        placeholder="Search Event..."
        value={query}
        onChange={(e) =>
          setQuery(e.target.value)
        }
      />

      <div className="row">
        {filteredEvents.map((event) => (
          <EventCard
            key={event.id}
            event={event}
          />
        ))}
      </div>
    </div>
  );
}

export default Search;