import { useState } from "react";
import "../styles/reviews.css";

const reviews = [
  {
    text:
      "There are amazing people working here who do not treat us as clients, but as partners. Their priority is to take care of our needs and make sure we are satisfied.",
    name: "Mark Luke",
    role: "CEO, Auto Collection",
    car:
      "https://images.unsplash.com/photo-1617814076367-b759c7d7e738",
  },
  {
    text:
      "Excellent service and premium vehicles. Booking was smooth and support team was extremely helpful throughout the journey.",
    name: "Rahul Mehta",
    role: "Business Consultant",
    car:
      "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c8",
  },
  {
    text:
      "Best car rental experience in India. Clean cars, fair pricing, and fast support. Highly recommended!",
    name: "Aman Verma",
    role: "Startup Founder",
    car:
      "https://images.unsplash.com/photo-1626443253224-ef4f7c3e63c2",
  },
];

export default function Reviews() {
  const [index, setIndex] = useState(0);

  const next = () =>
    setIndex((index + 1) % reviews.length);

  const prev = () =>
    setIndex(index === 0 ? reviews.length - 1 : index - 1);

  return (
    <section className="reviews">

      <div className="reviews-left">
        <h2>Our Client’s Reviews & Testimonials</h2>

        <p className="desc">
          The majority of our users trust us to deliver excellent
          car rental services across India.
        </p>

        <p className="quote">
          “{reviews[index].text}”
        </p>

        <div className="review-user">
          <strong>{reviews[index].name}</strong>
          <span>{reviews[index].role}</span>
        </div>

        <div className="review-arrows">
          <button onClick={prev}>←</button>
          <button onClick={next}>→</button>
        </div>
      </div>

      <div className="reviews-right">
        <img src={reviews[index].car} alt="car" />
      </div>

    </section>
  );
}
