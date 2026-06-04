import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-dark bg-dark navbar-expand-lg">
      <div className="container">
        <Link className="navbar-brand" to="/">
          EventBook
        </Link>

        <div>
          <Link
            className="btn btn-outline-light me-2"
            to="/"
          >
            Home
          </Link>

          <Link
            className="btn btn-outline-light me-2"
            to="/events"
          >
            Events
          </Link>

          <Link
            className="btn btn-outline-light me-2"
            to="/search"
          >
            Search
          </Link>

          <Link
            className="btn btn-warning"
            to="/my-bookings"
          >
            My Bookings
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;