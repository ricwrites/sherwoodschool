
import "./visitus.css";

export function VisitUs() {
  return (
    <section className="visit-us">

      <div className="visit-us-content">

        <h2>Visit Our Campus</h2>

        <p>
          Prospective parents and students are welcome
          to visit our campus to learn more about our
          institution, facilities, academic programmes
          and admission procedures.
        </p>

        <p>
          Appointments with the Headmistress may be
          scheduled through the school office during
          office hours.
        </p>

        <p className="visit-us-note">
          We look forward to welcoming you to Sherwood
          School.
        </p>

        <h2>Office Hours</h2>

        <h5>
          <b>Monday to Friday</b>
        </h5>

        <p>
          <b>9:00 a.m. to 2:00 p.m.</b>
        </p>

        <p>
          The school office remains closed on Saturdays,
          Sundays and notified school holidays.
        </p>

      </div>

      <div className="visit-us-map">

        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3601.2296917658646!2d90.17570917539156!3d25.49738507751951!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3757f0481b67134d%3A0xf02e0561b9ec2a50!2sSherwood%20School%2C%20Tura!5e0!3m2!1sen!2sin!4v1796549585961!5m2!1sen!2sin"
          width="100%"
          height="400"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Sherwood School Location"
        />

      </div>

    </section>
  );
}

