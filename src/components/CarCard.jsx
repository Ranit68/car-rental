import "../styles/carCard.css";

export default function CarCard({ car }) {
  return (
    <div className="car-card2">
      {car.featured && (
        <span className="featured-badge">Featured</span>
      )}

      <img src={car.img} alt={car.name} />

      <h3>{car.name}</h3>
      <p>{car.price}</p>

      <button>Book Now</button>
    </div>
  );
}
