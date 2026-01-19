import { useNavigate } from "react-router-dom";
import { useState } from "react";
import "../styles/navbar.css";

export default function Navbar() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const goToContact = () => {
    const contact = document.getElementById("contact");
    if (contact) {
      contact.scrollIntoView({ behavior: "smooth" });
      setOpen(false);
    }
  };

  return (
    <nav className="nav">
      {/* LEFT */}
      <div className="nav-left">
        <h2 className="logo" onClick={() => navigate("/")}>
          CarRental
        </h2>
      </div>

      {/* CENTER */}
      <ul className={`nav-links ${open ? "open" : ""}`}>
        <li onClick={() => { navigate("/cars"); setOpen(false); }}>
          Cars
        </li>

        <li onClick={() => { navigate("/services"); setOpen(false); }}>
          Service
        </li>

        <li onClick={goToContact}>
          Contact
        </li>
      </ul>

      {/* RIGHT */}
      <div className="nav-right">
        <button className="signup-btn">Sign up</button>

        <div
          className="hamburger"
          onClick={() => setOpen(!open)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </nav>
  );
}
