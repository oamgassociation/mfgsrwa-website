export default function ExecutiveCommittee() {
  const committeeMembers = [
    { role: "President", name: "Mr. Abhishek Kumar Jha" },
    { role: "Vice President", name: "Sana Laksham" },
    { role: "Secretary", name: "Shivam Kumar Sinha" },
    { role: "Treasurer", name: "Shailesh Goel" },
    { role: "Member", name: "Prasanna Saligram" },
    { role: "Member", name: "Shailesh Kumar Soni" },
    { role: "Member", name: "Prince Pandey" },
  ];

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">Executive Committee</h1>
      <div className="row">
        {committeeMembers.map((member, index) => (
          <div className="col-md-4 mb-4" key={index}>
            <div className="card shadow-sm h-100 border-0">
              <div className="card-body text-center">
                <div
                  className="rounded-circle bg-primary text-white mx-auto d-flex align-items-center justify-content-center mb-3"
                  style={{ width: "80px", height: "80px", fontSize: "24px" }}
                >
                  {member.name.charAt(0)}
                </div>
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
