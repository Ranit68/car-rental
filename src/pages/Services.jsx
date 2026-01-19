import "../styles/services.css";

export default function Services() {
  return (
    <section className="services-page">

      {/* HERO */}
      <div className="services-hero">
        <h1>Our Services</h1>
        <p>
          Premium car rental services designed for comfort,
          safety, and affordability across India.
        </p>
      </div>

      {/* SERVICES */}
      <div className="services-grid">

        <div className="service-card">
          <h3>Daily Car Rental</h3>
          <p>
            Rent cars on a daily basis with flexible timing
            and affordable pricing.
          </p>
        </div>

        <div className="service-card">
          <h3>Luxury Car Rental</h3>
          <p>
            Experience premium cars like BMW, Audi,
            Mercedes and Jaguar.
          </p>
        </div>

        <div className="service-card">
          <h3>Outstation Trips</h3>
          <p>
            Plan long trips with comfortable vehicles
            and trusted service.
          </p>
        </div>

        <div className="service-card">
          <h3>Airport Pickup</h3>
          <p>
            On-time airport pickup and drop with
            professional drivers.
          </p>
        </div>

        <div className="service-card">
          <h3>Corporate Booking</h3>
          <p>
            Reliable car rental solutions for corporate
            and business travel.
          </p>
        </div>

        <div className="service-card">
          <h3>Self Drive Cars</h3>
          <p>
            Drive on your own with fully insured
            and well-maintained cars.
          </p>
        </div>

      </div>

    </section>
  );
}
