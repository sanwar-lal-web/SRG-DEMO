"use client";

import { useState, useEffect} from "react";
import {
  MapPin,
  CalendarDays,
  Clock,
  ArrowRightLeft,
  Search,
  Plane,
  CarFront,
  Map
} from "lucide-react";

export default function BookingForm() {
  const [trip, setTrip] = useState("One Way");
  const [pickup, setPickup] = useState("");
  const [drop, setDrop] = useState("");
  const [date, setDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [time, setTime] = useState("");
  const [message, setMessage] = useState("");

 const [today, setToday] = useState("");

useEffect(() => {
  const currentDate = new Date();
  const localDate = [
    currentDate.getFullYear(),
    String(currentDate.getMonth() + 1).padStart(2, "0"),
    String(currentDate.getDate()).padStart(2, "0")
  ].join("-");

  setToday(localDate);
}, []);

  const tripTypes = [
    { name: "One Way", icon: <ArrowRightLeft size={17} /> },
    { name: "Round Trip", icon: <CarFront size={17} /> },
    { name: "Local", icon: <Map size={17} /> },
    { name: "Airport", icon: <Plane size={17} /> }
  ];

  function handleSubmit(e) {
    e.preventDefault();

    if (!pickup || !date || !time) {
      setMessage("Please fill all required details.");
      return;
    }

    if (trip !== "Local" && !drop) {
      setMessage("Please enter your drop location.");
      return;
    }

    if (trip === "Round Trip" && !returnDate) {
      setMessage("Please select your return date.");
      return;
    }

    setMessage(
      `Your ${trip} journey from ${pickup} ${
        drop ? "to " + drop : ""
      } is ready for enquiry.`
    );
  }

  function swapLocations() {
    setPickup(drop);
    setDrop(pickup);
  }

  return (
    <section className="booking-section">
      <div className="booking-heading">
        <span>PLAN YOUR JOURNEY</span>
        <h2>Book Your Perfect Ride</h2>
        <p>Choose your trip type and get ready for a comfortable journey.</p>
      </div>

      <div className="booking-card">
        <div className="trip-tabs">
          {tripTypes.map((item) => (
            <button
              type="button"
              key={item.name}
              className={trip === item.name ? "trip-tab active" : "trip-tab"}
              onClick={() => {
                setTrip(item.name);
                setMessage("");
              }}
            >
              {item.icon}
              {item.name}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit}>
          <div className="booking-fields">
            <div className="booking-field">
              <label>
                <MapPin size={16} /> PICKUP LOCATION
              </label>
              <input
                value={pickup}
                onChange={(e) => setPickup(e.target.value)}
                placeholder="Enter pickup city"
                required
              />
            </div>

            {trip !== "Local" && (
              <>
                <button
                  type="button"
                  className="swap-btn"
                  onClick={swapLocations}
                  aria-label="Swap pickup and drop"
                >
                  <ArrowRightLeft size={19} />
                </button>

                <div className="booking-field">
                  <label>
                    <MapPin size={16} /> DROP LOCATION
                  </label>
                  <input
                    value={drop}
                    onChange={(e) => setDrop(e.target.value)}
                    placeholder="Enter destination"
                    required
                  />
                </div>
              </>
            )}

            <div className="booking-field">
              <label>
                <CalendarDays size={16} /> JOURNEY DATE
              </label>
              <input
                type="date"
                min={today}
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />
            </div>

            {trip === "Round Trip" && (
              <div className="booking-field">
                <label>
                  <CalendarDays size={16} /> RETURN DATE
                </label>
                <input
                  type="date"
                  min={date || today}
                  value={returnDate}
                  onChange={(e) => setReturnDate(e.target.value)}
                  required
                />
              </div>
            )}

            <div className="booking-field">
              <label>
                <Clock size={16} /> PICKUP TIME
              </label>
              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="booking-submit">
            <div>
              <strong>Ready for your journey?</strong>
              <p>Enter your details to continue.</p>
            </div>

            <button type="submit">
              Search Cabs <Search size={18} />
            </button>
          </div>

          {message && (
            <p className="booking-message" role="status">
              {message}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}