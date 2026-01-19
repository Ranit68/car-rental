import "../styles/cars.css";
import CarCard from "../components/CarCard";

const cars = [
  {
    name: "BMW 5 Series",
    price: "900rs / Day",
    img: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738",
    featured: true,
  },
  {
    name: "Mercedes C Class",
    price: "1000rs / Day",
    img: "https://auto.hindustantimes.com/htmobile1/mercedesbenz_cclass2022/images/exterior_mercedes-benz-c-class-2022_front-left-view_600x400.jpg?imwidth=420",
    featured: true,
  },
  {
    name: "Audi A6",
    price: "950rs / Day",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSagp60Tt7HHZpzaLOqwDDshhphbnE2sQCUKA&s",
  },
  {
    name: "Toyota Fortuner",
    price: "700rs / Day",
    img: "https://editorial.pxcrush.net/carsales/general/editorial/230503_toyota_fortuner_gxl_01.jpg?width=1024&height=682",
  },
  {
    name: "Hyundai Creta",
    price: "500rs / Day",
    img: "https://i.ytimg.com/vi/pHfgTXP5kpM/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLCZFD9o3pb2SsaAoHxgvxbhZp_EFg",
  },
  {
    name: "Tata Harrier",
    price: "550rs / Day",
    img: "https://imgd.aeplcdn.com/642x361/n/cw/ec/159355/tata-harrier-facelift-left-front-three-quarter6.jpeg?isig=0&wm=1&q=75",
  },
];

export default function Cars() {
  return (
    <section className="cars-page">
      <h1>Available Cars</h1>

      <div className="cars-grid">
        {cars.map((car, i) => (
          <CarCard key={i} car={car} />
        ))}
      </div>
    </section>
  );
}
