import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="container text-center my-5">
      <h1 className="display-1">404</h1>
      <h3>Page Not Found</h3>
      <p>The page you are looking for does not exist.</p>

      <Link to="/" className="btn btn-danger">
        Go to Home
      </Link>
    </div>
  );
}

export default NotFound;