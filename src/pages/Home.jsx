import { Link } from "react-router-dom";
import events from "../data/events";
import EventCard from "../components/EventCard";

function Home() {
  return (
    <div>

      {/* Hero Section */}
      <section className="hero-section text-center">

        <div className="container">

          <h1 className="display-3 fw-bold">
            Book Amazing Tech Events
          </h1>

          <p className="lead mt-3">
            Discover conferences, workshops,
            summits and networking events across India.
          </p>

          <div className="mt-4">

            <Link
              to="/events"
              className="btn btn-primary btn-lg me-3"
            >
              Browse Events
            </Link>

            <Link
              to="/my-bookings"
              className="btn btn-warning btn-lg"
            >
              My Bookings
            </Link>

          </div>

        </div>

      </section>

      {/* Statistics */}

      <section className="container mt-5">

        <div className="row text-center">

          <div className="col-md-4 mb-3">
            <div className="card shadow p-4">
              <h2>500+</h2>
              <p>Events Hosted</p>
            </div>
          </div>

          <div className="col-md-4 mb-3">
            <div className="card shadow p-4">
              <h2>10,000+</h2>
              <p>Happy Users</p>
            </div>
          </div>

          <div className="col-md-4 mb-3">
            <div className="card shadow p-4">
              <h2>50+</h2>
              <p>Cities Covered</p>
            </div>
          </div>

        </div>

      </section>

      {/* Why Choose Us */}

      <section className="container mt-5">

        <h2 className="text-center mb-4">
          Why Choose EventBook?
        </h2>

        <div className="row">

          <div className="col-md-4 mb-3">
            <div className="card shadow p-4 text-center">
              <h4>⚡ Easy Booking</h4>
              <p>Book events in seconds.</p>
            </div>
          </div>

          <div className="col-md-4 mb-3">
            <div className="card shadow p-4 text-center">
              <h4>✅ Instant Confirmation</h4>
              <p>Get confirmation instantly.</p>
            </div>
          </div>

          <div className="col-md-4 mb-3">
            <div className="card shadow p-4 text-center">
              <h4>🔒 Secure Platform</h4>
              <p>Safe and reliable booking.</p>
            </div>
          </div>

        </div>

      </section>

      {/* Featured Events */}

      <section className="container mt-5 mb-5">

        <h2 className="text-center mb-4">
          Featured Events
        </h2>

        <div className="row">

          {events.map((event) => (
            <EventCard
              key={event.id}
              event={event}
            />
          ))}

        </div>

      </section>

    </div>
  );
}

export default Home;