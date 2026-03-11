import { Link } from "react-router-dom";
import Logo from "../components/Logo";

function NotFound() {
  return (
    <div style={{ backgroundColor: "#000000", color: "#ffffff", minHeight: "100vh", display: "flex", alignItems: "center" }}>
      <div className="container text-center py-5">
        <Logo size="xlarge" showText={true} textColor="white" />
        <h1 className="display-1 fw-bold mt-4">404</h1>
        <p className="lead">Page not found</p>
        <p>The URL you entered may be broken or the page has been removed.</p>
        <Link to="/" className="btn btn-light btn-lg mt-3">
          Back to Home
        </Link>
      </div>
    </div>
  );
}

export default NotFound;
