import { Link } from "react-router-dom";

export default function CommunityBanner() {
  return (
    <div className="bg-warning text-dark text-center py-2 border-bottom">
      <p className="mb-0">
        📢 Please review our{" "}
        <Link to="/guidelines" className="fw-bold text-decoration-none text-dark">
          Community Guidelines
        </Link>{" "}
        for important rules and updates.
      </p>
    </div>
  );
}