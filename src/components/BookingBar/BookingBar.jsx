import "./BookingBar.css";
import { MapPin, CalendarDays } from "lucide-react";

export default function BookingBar() {
  return (
    <section className="booking-section">
      <div className="booking-container">

        {/* Destination */}
        <div className="booking-item">
          <div className="icon">
            <MapPin size={18} />
          </div>
          <div>
            <label>Destination</label>
            <select>
              <option>Choose Location</option>
              <option>Shantiniketan</option>
              <option>Dooars</option>
            </select>
          </div>
        </div>

        {/* Check-in */}
        <div className="booking-item">
          <div className="icon">
            <CalendarDays size={18} />
          </div>
          <div>
            <label>Check In</label>
            <input type="date" />
          </div>
        </div>

        {/* Check-out */}
        <div className="booking-item">
          <div className="icon">
            <CalendarDays size={18} />
          </div>
          <div>
            <label>Check Out</label>
            <input type="date" />
          </div>
        </div>

        {/* Button */}
        <div className="booking-btn-wrap">
          <button className="booking-btn">
            Book Now
          </button>
        </div>

      </div>
    </section>
  );
}