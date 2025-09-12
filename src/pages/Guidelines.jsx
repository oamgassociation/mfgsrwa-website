import { jsPDF } from "jspdf";

export default function Guidelines() {
  const guidelines = [
    "All plot owners of Mayfairre and Green Square Layout are by-definition, members of MAYFAIRRE & GREEN SQUARE RESIDENTS’ WELFARE ASSOCIATION (hereinafter MGRWA) and must comply with its by-laws and regulations.",
    "Owners must obtain a No Objection Certificate (NOC) from MGRWA before commencing any construction work.",
    "Construction NOCs issued by MGRWA will remain valid until the completion of the respective construction work.",
    "Buyers must obtain an NOC from MGRWA before any property sale or transfer.",
    "Any unpaid dues or violations will transfer with the property unless cleared by the seller. Buyers are liable for legacy dues.",
    "MGRWA will not be responsible for any commitments or agreements made by sellers to buyers.",
    "Any commercial activities, unauthorized construction or actions in violation of MGRWA by-laws are strictly prohibited within the layout.",
    "Breaching boundary walls or creating unapproved access points without written approval from MGRWA is strictly prohibited.",
  ];

  const downloadPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(14);
    doc.text("MGRWA Community Guidelines", 20, 20);
    doc.setFontSize(11);
    guidelines.forEach((rule, index) => {
      doc.text(`${index + 1}. ${rule}`, 20, 40 + index * 10);
    });
    doc.save("community_guidelines.pdf");
  };

  return (
    <div className="container mt-5 mb-5">
      <div className="text-center mb-5">
        <h1 className="display-5 fw-bold">MGRWA Community Guidelines</h1>
        <p className="lead text-muted">
            
          Please read and follow these rules to maintain harmony in our layout.
        </p>
      </div>

      <div className="list-group shadow-sm mb-4">
        {guidelines.map((rule, index) => (
          <div key={index} className="list-group-item d-flex align-items-start">
            <span className="badge bg-primary me-3">{index + 1}</span>
            <span>{rule}</span>
          </div>
        ))}
      </div>

      <div className="text-center mt-4">
        <button onClick={downloadPDF} className="btn btn-outline-primary">
          📄 Download PDF Version
        </button>
      </div>
    </div>
  );
}
