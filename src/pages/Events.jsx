import events from "../data/events";
import EventCard from "../components/EventCard";

function Events() {
  return (
    <div className="container mt-5">

      <h2 className="mb-4">
        Upcoming Events
      </h2>

      <div className="row">

        {events.map((event) => (
          <EventCard
            key={event.id}
            event={event}
          />
        ))}

      </div>

    </div>
  );
}

export default Events;