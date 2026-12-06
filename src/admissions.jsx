
import { useState } from "react";

function AdmissionsForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    course: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = "New Admission Enquiry";

    const body = `
Name: ${form.name}
Email: ${form.email}
Phone: ${form.phone}
Class / Stream Interested In: ${form.course}
    `;

    window.location.href =
      `mailto:sherwoodschooladmin@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section className="admissions-enquiry">
      <h2>Admission Enquiry</h2>

      <p>
        Interested in joining Sherwood School?
        Fill out the form below and get in touch
        with our admissions office.
      </p>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Parent / Guardian Name"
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
          required
          onChange={(e) =>
            setForm({ ...form, phone: e.target.value })
          }
        />

        <select
          value={form.course}
          required
          onChange={(e) =>
            setForm({ ...form, course: e.target.value })
          }
        >
          <option value="">Select Class / Stream</option>
          <option value="Nursery">Nursery</option>
          <option value="KG">KG</option>
          <option value="Primary">Primary</option>
          <option value="Middle School">Middle School</option>
          <option value="Secondary">Secondary</option>
          <option value="Class XI - Science">
            Class XI - Science
          </option>
          <option value="Class XI - Commerce">
            Class XI - Commerce
          </option>
          <option value="Class XI - Arts">
            Class XI - Arts
          </option>
        </select>

        <button id= "formbutton" type="submit">
          Submit Enquiry
        </button>
      </form>
    </section>
  );
}

export function Admissions() {
  return (
    <div className="admissions-page">

      <h1>Admissions</h1>

      <h2>Begin Your Journey with Sherwood</h2>

      <p>
        At Sherwood School, we welcome students from diverse
        backgrounds to become part of a learning community
        that values academic excellence, discipline,
        individuality and holistic development.
      </p>

      <p>
        We strive to provide a nurturing and stimulating
        environment where every child is encouraged to
        discover their potential, develop confidence and
        grow into a responsible and independent individual.
      </p>

      <h2>Admission Policy</h2>

      <p>
        Sherwood School is a co-educational, English-medium
        institution that welcomes students irrespective of
        caste, creed, religion or community.
        Admissions are subject to the availability of seats
        in the respective classes and fulfilment of the
        school's admission requirements. Parents are
        encouraged to apply well in advance.
      </p>

      <h2>Academic Session</h2>

      <p>
        The academic session at Sherwood School runs from
        February to December, with the new academic year
        commencing in February.
      </p>

      <p>
        Parents seeking admission for their children are
        encouraged to complete the admission formalities
        before the commencement of the academic session.
      </p>

      <h2>School Uniform</h2>

      <p>
        Sherwood follows a gender-inclusive uniform policy,
        allowing students greater flexibility and comfort
        in their choice of prescribed school uniform.
      </p>

      <p>
        Girls are free to wear trousers instead of skirts.
        We believe that school uniforms should promote
        equality, comfort, confidence and freedom of
        movement without imposing unnecessary
        gender-based restrictions.
      </p>

      <p>
        All students are expected to adhere to the
        prescribed uniform guidelines and maintain a neat
        and presentable appearance.
      </p>

      <h2>Admission Procedure</h2>

      <ul>
        <li>Obtain the admission form from the school office.</li>
        <li>
          Complete and submit the application form along
          with the required documents.
        </li>
        <li>
          Attend an admission assessment or interaction,
          wherever applicable.
        </li>
        <li>
          Upon confirmation of selection, complete the
          admission formalities and payment of the
          prescribed fees.
        </li>
      </ul>

      <h2>Documents Required</h2>

      <ul>
        <li>Birth Certificate</li>
        <li>Recent passport-size photographs</li>
        <li>Previous school's Report Card</li>
        <li>Transfer Certificate, wherever applicable</li>
        <li>Aadhaar Card of the student</li>
        <li>
          Additional documents as specified by the
          school office
        </li>
      </ul>

      <h2>Higher Secondary Admissions</h2>

      <p>
        From April 2027, Sherwood School will offer all
        three streams at the Higher Secondary level:
      </p>

      <ul>
        <li>Science</li>
        <li>Commerce</li>
        <li>Arts (Humanities)</li>
      </ul>

      <p>
        Admission to Class XI will be subject to the
        prescribed eligibility criteria, academic
        performance and availability of seats in the
        respective streams.
      </p>

      {/* Admission Enquiry Form */}
      <AdmissionsForm />

    </div>
  );
}

export default Admissions;

