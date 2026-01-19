import "../styles/brands.css";

export default function Brands() {
  const brands = [
    "Maruti", "Hyundai", "Tata", "Mahindra", "Kia",
    "Toyota", "Honda", "BMW", "Mercedes", "Audi", "Jaguar"
  ];

  return (
    <section className="brands">
      <div className="brands-track">
        {[...brands, ...brands].map((b, i) => (
          <span key={i}>{b}</span>
        ))}
      </div>
    </section>
  );
}
