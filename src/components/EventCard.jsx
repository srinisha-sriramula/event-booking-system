import { Link } from "react-router-dom";

function EventCard({ event }) {
  return (
    <div className="col-md-4 mb-4">
      <div className="card shadow h-100">
        <img
          src={event.image}
          alt={event.title}
          className="card-img-top event-image"
        />
        <div className="card-body d-flex flex-column">
          <h4>{event.title}</h4>

          <p>{event.date}</p>

          <p>{event.location}</p>

          <p>₹{event.price}</p>

          <Link to={`/event/${event.id}`} className="btn btn-primary mt-auto">
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}

export default EventCard;
