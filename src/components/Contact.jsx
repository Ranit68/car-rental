import "../styles/contact.css";

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact-box">

        <div className="contact-left">
          <h2>Get In Touch</h2>
          <p>
            Have questions or need help with booking?
            Our team is ready to assist you anytime.
          </p>
        </div>

        <form className="contact-form">
          <input type="text" placeholder="Full Name" required />
          <input type="email" placeholder="Email Address" required />
          <textarea placeholder="Your Message" rows="5"></textarea>
          <button type="submit">Send Message →</button>
        </form>

      </div>
    </section>
  );
}
