import {
  Users,
  Briefcase,
  Settings2,
  Fuel,
  ArrowRight
} from "lucide-react";

const cars = [
  {
    name: "Maruti Swift Dzire",
    category: "SEDAN",
    image: "https://images.unsplash.com/photo-1590362891991-f776e747a588?w=900",
    seats: "4 Seats",
    luggage: "2 Bags",
    transmission: "Manual",
    fuel: "Petrol / CNG",
    price: "Starting at ₹11/km"
  },
  {
    name: "Toyota Innova Crysta",
    category: "PREMIUM MUV",
    image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=900",
    seats: "7 Seats",
    luggage: "4 Bags",
    transmission: "Manual",
    fuel: "Diesel",
    price: "Starting at ₹18/km"
  },
  {
    name: "Toyota Fortuner",
    category: "LUXURY SUV",
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=900",
    seats: "7 Seats",
    luggage: "4 Bags",
    transmission: "Automatic",
    fuel: "Diesel",
    price: "Starting at ₹25/km"
  },
  {
    name: "Tempo Traveller",
    category: "GROUP TRAVEL",
    image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=900",
    seats: "12-17 Seats",
    luggage: "Large Space",
    transmission: "Manual",
    fuel: "Diesel",
    price: "Starting at ₹24/km"
  }
];

export default function Fleet() {
  return (
    <section className="fleet-section" id="cabs">
      <div className="fleet-heading">
        <span>OUR PREMIUM FLEET</span>
        <h2>Choose Your Perfect Ride</h2>
        <p>
          From comfortable sedans to luxury SUVs,
          find the perfect vehicle for your journey.
        </p>
      </div>

      <div className="fleet-grid">
        {cars.map((car) => (
          <article className="car-card" key={car.name}>
            <div className="car-image">
              <img src={car.image} alt={car.name} />
              <span className="car-category">{car.category}</span>
            </div>

            <div className="car-details">
              <h3>{car.name}</h3>

              <div className="car-features">
                <span><Users size={16} /> {car.seats}</span>
                <span><Briefcase size={16} /> {car.luggage}</span>
                <span><Settings2 size={16} /> {car.transmission}</span>
                <span><Fuel size={16} /> {car.fuel}</span>
              </div>

              <div className="car-price">
                <strong>{car.price}</strong>
                <small>*Indicative demo pricing</small>
              </div>

              <a href="#booking" className="car-book-btn">
                Book This Cab <ArrowRight size={17} />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}