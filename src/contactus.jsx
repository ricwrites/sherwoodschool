
import { useState } from "react";
import "./contactus.css";

export   function ContactUs() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    const emailSubject = "New Website Contact Enquiry - Sherwood School";

    const body = `
Name: ${form.name}
Email: ${form.email}
Phone: ${form.phone}
Query Type: ${form.subject}

Message:
${form.message}
    `;

    window.location.href =
      `mailto:admissions@example.com?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="contact-page">

      <h1>Contact Us</h1>

      <section className="contact-intro">
<h2>School Address</h2>
<p><b>Sherwood School</b></p>
<p>Tura, West Garo Hills</p>
<p>Meghalaya – 794001</p>
<p>India</p>

<h2>Get in Touch</h2>
<h4 id="phonecall">School Office: Reach us on <a href="https://wa.me/919366206606?text=Hello%2C%20I%20have%20a%20question%20regarding%20Sherwood%20School." target="_blank" rel="noopener noreferrer"> WhatsApp at +91-9366206606</a></h4>
<h4>Email: <a href="mailto:sherwoodschooltura@gmail.com">sherwoodschooltura@gmail.com</a></h4>

      <h2> Follow us on our social media pages! </h2>
      <h4> <a href = "https://www.instagram.com/sherwood_school_tura/?hl=en" >Instagram </a> || <a href = "https://www.facebook.com/OfficialSherwoodSchoolTura/"> Facebook </a></h4>


        <h2>Send Us a Message</h2>

        <p>
          For general enquiries, admissions, feedback or
          suggestions, please fill in the contact form below.
          Our team will get back to you at the earliest.
        </p>

        <p>
          We look forward to hearing from you.
        </p>
      </section>

      <section className="contact-form-section">

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            placeholder="Your Name"
            value={form.name}
            required
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
          />

          <input
            type="email"
            placeholder="Email Address"
            value={form.email}
            required
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
          />

          <input
            type="tel"
            placeholder="Contact Number"
            value={form.phone}
            onChange={(e) =>
              setForm({ ...form, phone: e.target.value })
            }
          />

          <select
            value={form.subject}
            required
            onChange={(e) =>
              setForm({ ...form, subject: e.target.value })
            }
          >
            <option value="">Select Enquiry Type</option>
            <option value="General Enquiry">
              General Enquiry
            </option>
            <option value="Admissions">
              Admissions
            </option>
            <option value="Feedback">
              Feedback
            </option>
            <option value="Suggestions">
              Suggestions
            </option>
            <option value="Other">
              Other
            </option>
          </select>

          <textarea
            placeholder="Write your message here..."
            rows="6"
            value={form.message}
            required
            onChange={(e) =>
              setForm({ ...form, message: e.target.value })
            }
          />

          <button id = "formbutton" type="submit">
            Send Message
          </button>

        </form>

      </section>

    </div>
  );
}

