export default function Contact() {
  const contacts = [
    { role: "President", name: "Mr. Abhishek Kumar Jha", email: "president@oamg.org" },
    { role: "Secretary", name: "Shivam Kumar Simha", email: "secretary@oamg.org" },
  ];

  return (
    <div className="container mt-5">
      {/* Page Heading */}
      <div className="text-center mb-5">
        <h1 className="display-4">Contact Us</h1>
        <p className="lead text-muted">
          Reach out to the RWA office or any executive committee member.
        </p>
      </div>

      {/* Executive Contacts - Centered */}
      <div className="d-flex flex-wrap justify-content-center gap-4 mb-5">
        {contacts.map((contact, idx) => (
          <div key={idx} className="card shadow-sm h-100 border-primary" style={{ minWidth: "250px", maxWidth: "300px" }}>
            <div className="card-body text-center">
              <div
                className="rounded-circle bg-primary text-white mx-auto d-flex align-items-center justify-content-center mb-3"
                style={{ width: "70px", height: "70px", fontSize: "24px" }}
              >
                {contact.name.charAt(0)}
              </div>
              <h5 className="card-title">{contact.name}</h5>
              <p className="text-muted">{contact.role}</p>
              <a href={`mailto:${contact.email}`} className="btn btn-outline-primary btn-sm">
                {contact.email}
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* General Association Email */}
      <div className="text-center mb-5">
        <h4>Association Email</h4>
        <a href="mailto:association@oamg.org" className="btn btn-primary">
          association@oamg.org
        </a>
      </div>

      {/* Optional Contact Form */}
      {/*
      <div className="mb-5">
        <h4 className="mb-3">Send us a message</h4>
        <form>
          <div className="mb-3">
            <input type="text" className="form-control" placeholder="Your Name" />
          </div>
          <div className="mb-3">
            <input type="email" className="form-control" placeholder="Your Email" />
          </div>
          <div className="mb-3">
            <textarea className="form-control" rows="4" placeholder="Your Message"></textarea>
          </div>
          <button type="submit" className="btn btn-primary">Send Message</button>
        </form>
      </div>
      */}
    </div>
  );
}
