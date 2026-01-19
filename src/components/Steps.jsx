import { FaMapMarkerAlt, FaCalendarAlt, FaCar } from "react-icons/fa";
import "../styles/steps.css";

export default function Steps() {
  return (
    <section className="steps">
      <h2>Our Working Steps</h2>

      <div className="step-grid">

        <div className="step">
          <div className="step-icon">
            <FaMapMarkerAlt />
          </div>
          <h3>Choose Location</h3>
          <p>Select your city anywhere across India.</p>
        </div>

        <div className="step">
          <div className="step-icon">
            <FaCalendarAlt />
          </div>
          <h3>Pick-Up Date</h3>
          <p>Select your preferred date and time.</p>
        </div>

        <div className="step">
          <div className="step-icon">
            <FaCar />
          </div>
          <h3>Book Your Car</h3>
          <p>Confirm booking and enjoy your ride.</p>
        </div>

      </div>
    </section>
  );
}
