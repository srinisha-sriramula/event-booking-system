import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import events from "../data/events";

function BookingForm() {
  const { id } = useParams();
  const navigate = useNavigate();

  const event = events.find(
    (item) => item.id === Number(id)
  );

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const booking = {
      bookingId: Date.now(),
      eventTitle: event.title,
      eventDate: event.date,
      eventLocation: event.location,
      name,
      email
    };

    const existingBookings =
      JSON.parse(localStorage.getItem("bookings")) || [];

    existingBookings.push(booking);

    localStorage.setItem(
      "bookings",
      JSON.stringify(existingBookings)
    );

    alert("Booking Saved Successfully!");

    navigate("/my-bookings");
  };

  return (
    <div className="container mt-5">
      <div className="card shadow p-4">

        <h1>Book Event</h1>

        <h3>{event.title}</h3>

        <form onSubmit={handleSubmit}>

          <div className="mb-3">
            <label className="form-label">
              Name
            </label>

            <input
              type="text"
              className="form-control"
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">
              Email
            </label>

            <input
              type="email"
              className="form-control"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-success"
          >
            Confirm Booking
          </button>

        </form>

      </div>
    </div>
  );
}

export default BookingForm;