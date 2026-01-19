import "../styles/booking.css";

export default function BookingBar() {
  return (
    <div className="booking-bar">
      <input placeholder="Pick-up location" />
      <input type="date" />
      <input type="date" />
      <button>Search →</button>
    </div>
  );
}
