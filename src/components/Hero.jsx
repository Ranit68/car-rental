import BookingBar from "./BookingBar";
import "../styles/hero.css";

export default function Hero() {
  return (
    <section className="hero">

      <div className="hero-overlay"></div>

      <div className="hero-content">

        <h1>
          WE RENT THE <br />
          HIGHEST CALIBER <br />
          AUTOMOBILES
        </h1>

        <p>
          Rent premium and budget cars across India with trusted service
          and affordable pricing.
        </p>

        <div className="hero-btns">
          <button className="primary">Rent Now</button>
          <button className="secondary">Learn More</button>
        </div>

        <BookingBar />

      </div>

      <img
        className="hero-car"
        src="https://res.cloudinary.com/dsb6lckxs/image/upload/v1768813801/Gemini_Generated_Image_4cdmpp4cdmpp4cdm_1_kj9bpy.png"
        alt="car"
      />

    </section>
  );
}
