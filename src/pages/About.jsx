import { Link } from "react-router-dom";

export default function About() {
  return (
    <div className="container mt-5">
      {/* Page Heading */}
      <div className="text-center mb-5">
        <h1 className="display-4">About MGRWA</h1>
        <p className="lead text-muted">
          Building a safe, vibrant, and engaged community for all residents.
        </p>
      </div>

      {/* Mission Section */}
      <div className="mb-5 p-4 bg-light rounded shadow-sm">
        <h2 className="mb-3">Our Mission</h2>
        <p>
          Mayfairre & Green Square Residents’ Welfare Association (MGRWA) is committed to transparent governance,
          well-maintained facilities, and active participation among all residents. We
          strive to create a sustainable and welcoming environment for everyone in the community.
        </p>
      </div>

      {/* Objectives Section */}
      <div className="mb-5">
        <h2 className="mb-3">Our Objectives</h2>
        <div className="row">
          {[
            "Maintain common areas, parks, and security",
            "Organize community events and activities",
            "Ensure transparency in financial and administrative matters",
            "Encourage resident participation and feedback"
          ].map((obj, idx) => (
            <div key={idx} className="col-md-6 mb-3">
              <div className="card h-100 border-primary shadow-sm">
                <div className="card-body">
                  <p className="mb-0">{obj}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* History Section */}
      <div className="mb-5 p-4 bg-light rounded shadow-sm">
        <h2 className="mb-3">History & Registration</h2>
        <p>
          Established in 2025,  MGRWA is a registered association under <span className="bold">Karnataka 
            Societies Registration Act, 1960</span>.
          Our association has always focused on maintaining community harmony and improving
          living standards for all residents.
        </p>
      </div>

      {/* Call to Action */}
      <div className="text-center mb-5">
        <h2 className="mb-3">Join Us</h2>
        <p className="mb-3">We encourage all residents to actively participate in our meetings and programs.</p>
        <Link to="/contact" className="btn btn-primary btn-lg">Contact Us</Link>
      </div>
    </div>
  );
}
