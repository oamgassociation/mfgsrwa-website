import { Accordion, Card, Button } from "react-bootstrap";

export default function SelfHelp() {
  const faqs = [
    {
      question: "How to report a power outage?",
      answer: "Not Applicable Yet"
    },
    {
      question: "What are the water supply timings?",
      answer: "Not Applicable Yet"
    },
    {
      question: "How to pay maintenance fees?",
      answer: "Not Applicable Yet"
    },
    {
      question: "How to book clubhouse or park?",
      answer: "Not Applicable Yet"
    },
  ];

  const emergencyContacts = [
    { name: "Police Station", number: "100" },
    { name: "Fire Brigade", number: "101" },
    { name: "Ambulance", number: "102" },
  ];

  const forms = [
    { name: "NOC Application Form", link: "/forms/MFGSRWA_Construction NOCv1.pdf" },
    { name: "MGRWA ByLaws", link: "/forms/MFGSRWA_Bylaws.pdf" },
    { name: "MGRWA Construction Guidelines", link: "/forms/MFGSRWA-Construction Guidelines-v1.0.pdf" },
  ];

  return (
    <div className="container mt-5 mb-5">
      {/* Page Heading */}
      <div className="text-center mb-5">
        <h1 className="display-5 fw-bold">Self Help Center</h1>
        <p className="lead text-muted">Quick access to FAQs, emergency contacts, and important forms.</p>
      </div>

      {/* Downloadable Forms */}
      <div className="mb-5">
        <h3 className="mb-3">Downloadable Forms</h3>
        <ul className="list-group shadow-sm">
          {forms.map((form, index) => (
            <li key={index} className="list-group-item d-flex justify-content-between align-items-center">
              {form.name}
              <a href={form.link} download className="btn btn-sm btn-primary">
                Download
              </a>
            </li>
          ))}
        </ul>
      </div>


      {/* FAQs Section */}
      <div className="mb-5">
        <h3 className="mb-3">Frequently Asked Questions</h3>
        <Accordion>
          {faqs.map((faq, index) => (
            <Accordion.Item eventKey={index.toString()} key={index}>
              <Accordion.Header>{faq.question}</Accordion.Header>
              <Accordion.Body>{faq.answer}</Accordion.Body>
            </Accordion.Item>
          ))}
        </Accordion>
      </div>

      {/* Emergency Contacts */}
      <div className="mb-5">
        <h3 className="mb-3">Emergency Contacts</h3>
        <div className="row">
          {emergencyContacts.map((contact, index) => (
            <div key={index} className="col-md-4 mb-3">
              <div className="card shadow-sm border-primary h-100">
                <div className="card-body text-center">
                  <h5 className="card-title">{contact.name}</h5>
                  <p className="card-text text-muted">{contact.number}</p>
                  <a href={`tel:${contact.number}`} className="btn btn-outline-primary btn-sm">
                    Call Now
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
