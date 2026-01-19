import { useNavigate } from "react-router-dom";
import "../styles/featuredCars.css";

export default function FeaturedCars() {

  const navigate = useNavigate(); // ✅ very important

  const cars = [
    {
      name: "BMW",
      price: "700rs / Day",
      img: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738",
      type: "Sedan",
      seats: "4 Seats",
      ac: "AC / Heater",
    },
    {
      name: "Fortuner",
      price: "800rs / Day",
      img: "https://m.media-amazon.com/images/I/71sAndQVBwL._AC_UF1000,1000_QL80_.jpg",
      type: "SUV",
      seats: "5 Seats",
      ac: "AC / Heater",
    },
    {
      name: "Audi",
      price: "1200rs / Day",
      img: "https://images.timesdrive.in/photo/msid-151007493,thumbsize-464428/151007493.jpg",
      type: "A4",
      seats: "2 Seats",
      ac: "AC / Heater",
    },
  ];

  return (
    <section className="featured">
      <div className="featured-head">
        <div>
          <span className="small">Best Offer</span>
          <h2>Our Featured Car</h2>
        </div>

        {/* ✅ WORKING REDIRECT */}
        <button
          className="arrow-btn"
          onClick={() => navigate("/cars")}
        >
          View All →
        </button>
      </div>

      <div className="featured-grid">
        {cars.map((car, i) => (
          <div className="car-card" key={i}>
            <img src={car.img} alt={car.name} />

            <h3>{car.name}</h3>
            <p className="price">Starting at {car.price}</p>

            <div className="info">
              <span>{car.type}</span>
              <span>{car.seats}</span>
              <span>{car.ac}</span>
            </div>

            <div className="card-btns">
              <button className="outline">Details</button>
              <button className="fill">Book</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
