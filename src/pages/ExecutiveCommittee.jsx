export default function ExecutiveCommittee() {
  const committeeMembers = [
    { role: "President", name: "Mr. Abhishek Kumar Jha", photo: "/images/abhishek.jpg" },
    { role: "Vice President", name: "Sana Laksham", photo: "/images/lakshman.jpg" },
    { role: "Secretary", name: "Shivam Kumar Sinha", photo: "/images/shivam.jpg" },
    { role: "Treasurer", name: "Shailesh Goel", photo: "/images/shailesh.jpg" },
    { role: "Member", name: "Prasanna Saligram", photo: "/images/prasanna.jpg" },
    { role: "Member", name: "Shailesh Kumar Soni", photo: "/images/shailesh_soni.jpg" },
    { role: "Member", name: "Prince Pandey", photo: "/images/prince.jpg" },
  ];

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">Executive Committee</h1>
      <div className="row">
        {committeeMembers.map((member, index) => (
          <div className="col-md-4 mb-4" key={index}>
            <div className="card shadow-sm h-100 border-0">
              <div className="card-body text-center">
                {/* Replace initials with photo */}
                <img
                  src={member.photo}
                  alt={member.name}
                  className="rounded-circle mb-3"
                  style={{ width: "80px", height: "80px", objectFit: "cover" }}
                />
                <h5 className="card-title mb-1">{member.name}</h5>
                <p className="text-muted">{member.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
