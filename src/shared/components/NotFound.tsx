import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <main className="notFoundPage">
      <section>
        <p className="eyebrow">404</p>
        <h1>Page not found</h1>
        <p>The page you are looking for does not exist.</p>
        <Link className="primaryLink" to="/listings">
          Back to listings
        </Link>
      </section>
    </main>
  );
};

export default NotFound;
