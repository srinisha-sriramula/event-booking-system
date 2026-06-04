import { useParams, Link } from "react-router-dom";
import events from "../data/events";

function EventDetails() {
  const { id } = useParams();

  const event = events.find((item) => item.id === Number(id));

  if (!event) {
    return (
      <div className="container mt-5">
        <h2>Event Not Found</h2>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <div className="card shadow">
        <img
          src={event.image}
          alt={event.title}
          className="img-fluid"
          style={{
            height: "400px",
            objectFit: "cover",
          }}
        />

        <div className="card-body">
          <h1>{event.title}</h1>

          <p>{event.description}</p>

          <p>
            <strong>Date:</strong> {event.date}
          </p>

          <p>
            <strong>Location:</strong> {event.location}
          </p>

          <p>
            <strong>Price:</strong> ₹{event.price}
          </p>

          <Link to={`/book/${event.id}`} className="btn btn-success">
            Book Now
          </Link>
        </div>
      </div>
    </div>
  );
}

export default EventDetails;
