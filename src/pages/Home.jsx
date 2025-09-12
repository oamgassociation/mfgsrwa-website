import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="container mt-5">
      {/* Hero Section */}
      <div className="p-5 mb-4 bg-light rounded-3 text-center">
        <h1 className="display-4">Welcome to Mayfairre & Green Square Residents' Welfare Association</h1>
        <p className="lead">Fostering a safe, sustainable, and vibrant community for all residents.</p>
        <Link to="/about" className="btn btn-primary btn-lg mt-3">Learn More About Us</Link>
      </div>

      {/* Announcements Section */}
      <div className="mt-5">
        <h2>Latest Announcements</h2>
        <ul className="list-group mt-3">
          {/*
          <li className="list-group-item">Annual General Meeting on 25th September</li>
          <li className="list-group-item">Water tank cleaning on 15th September – Expect short outages</li>
*/}
        </ul>
        <Link to="/announcements" className="btn btn-link mt-2">View All Announcements</Link>
      </div>

      {/* Upcoming Events Section */}
      <div className="mt-5">
        <h2>Upcoming Events</h2>
        {/*
        <div className="row mt-3">
          <div className="col-md-6">
            <div className="card mb-3">
              <div className="card-body">
                <h5 className="card-title">Diwali Celebration</h5>
                <p className="card-text">Join us for community Diwali celebrations on 2nd November.</p>
              </div>
            </div>
          </div>
          <div className="col-md-6">
            <div className="card mb-3">
              <div className="card-body">
                <h5 className="card-title">Clean-up Drive</h5>
                <p className="card-text">Neighborhood clean-up on 10th October. Volunteers needed!</p>
              </div>
            </div>
          </div>
        </div>
*/}
        <Link to="/events" className="btn btn-link">View All Events</Link>
      </div>

      {/* Quick Links Section 
      <div className="mt-5 text-center">
        <Link to="/documents" className="btn btn-outline-secondary m-2">Important Documents</Link>
        <Link to="/contact" className="btn btn-outline-secondary m-2">Contact Us</Link>
      </div>
      */}
    </div>
    
  );
}
