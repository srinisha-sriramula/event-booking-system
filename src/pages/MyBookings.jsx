import { useState, useEffect } from "react";

function MyBookings() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const data =
      JSON.parse(localStorage.getItem("bookings")) || [];

    setBookings(data);
  }, []);

  const deleteBooking = (id) => {
    const updatedBookings =
      bookings.filter(
        (booking) =>
          booking.bookingId !== id
      );

    setBookings(updatedBookings);

    localStorage.setItem(
      "bookings",
      JSON.stringify(updatedBookings)
    );
  };

  return (
    <div className="container mt-5">

      <h1>My Bookings</h1>

      {bookings.length === 0 ? (
        <h4>No Bookings Found</h4>
      ) : (
        bookings.map((booking) => (
          <div
            className="card p-3 mb-3 shadow"
            key={booking.bookingId}
          >
            <h3>
              {booking.eventTitle}
            </h3>

            <p>
              <strong>Name:</strong>{" "}
              {booking.name}
            </p>

            <p>
              <strong>Email:</strong>{" "}
              {booking.email}
            </p>

            <p>
              <strong>Date:</strong>{" "}
              {booking.eventDate}
            </p>

            <p>
              <strong>Location:</strong>{" "}
              {booking.eventLocation}
            </p>

            <button
              className="btn btn-danger"
              onClick={() =>
                deleteBooking(
                  booking.bookingId
                )
              }
            >
              Delete Booking
            </button>

          </div>
        ))
      )}
    </div>
  );
}

export default MyBookings;