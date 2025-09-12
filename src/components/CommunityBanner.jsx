export default function CommunityBanner() {
  return (
    <div className="bg-warning text-dark text-center py-2 border-bottom">
      <p className="mb-0">
        📢 Please review our{" "}
        <a href="/guidelines" className="fw-bold text-decoration-none text-dark">
          Community Guidelines
        </a>{" "}
        for important rules and updates.
      </p>
    </div>
  );
}