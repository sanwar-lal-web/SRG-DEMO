import { MapPin, Clock, ArrowRight } from "lucide-react";

const packages = [
  {
    name: "Jaipur Royal Tour",
    state: "Rajasthan",
    days: "3 Days / 2 Nights",
    price: "₹8,999",
    image: "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?w=900"
  },
  {
    name: "Udaipur Lake City",
    state: "Rajasthan",
    days: "3 Days / 2 Nights",
    price: "₹9,999",
    image: "https://images.unsplash.com/photo-1602643163983-ed0babc39797?w=900"
  },
  {
    name: "Manali Mountain Escape",
    state: "Himachal Pradesh",
    days: "5 Days / 4 Nights",
    price: "₹14,999",
    image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=900"
  },
  {
    name: "Kashmir Paradise",
    state: "Jammu & Kashmir",
    days: "6 Days / 5 Nights",
    price: "₹19,999",
    image: "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?w=900"
  },
  {
    name: "Goa Beach Holiday",
    state: "Goa",
    days: "4 Days / 3 Nights",
    price: "₹12,999",
    image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=900"
  },
  {
    name: "Kerala Backwater Tour",
    state: "Kerala",
    days: "5 Days / 4 Nights",
    price: "₹16,999",
    image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=900"
  },
  {
    name: "Agra Heritage Tour",
    state: "Uttar Pradesh",
    days: "2 Days / 1 Night",
    price: "₹6,999",
    image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=900"
  },
  {
    name: "Mumbai City Experience",
    state: "Maharashtra",
    days: "3 Days / 2 Nights",
    price: "₹10,999",
    image: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=900"
  }
];

export default function TourPackages() {
  return (
    <section className="tour-section" id="tour-packages">

      <div className="tour-heading">
        <span>EXPLORE INDIA WITH US</span>
        <h2>Popular Tour Packages</h2>
        <p>
          Discover India's beautiful destinations with
          comfortable rides and unforgettable experiences.
        </p>
      </div>

      <div className="tour-grid">
        {packages.map((item) => (
          <article className="tour-card" key={item.name}>

            <div className="tour-image">
              <img src={item.image} alt={item.name} />

              <span className="tour-duration">
                <Clock size={14} />
                {item.days}
              </span>
            </div>

            <div className="tour-details">

              <span className="tour-state">
                <MapPin size={14} />
                {item.state}
              </span>

              <h3>{item.name}</h3>

              <div className="tour-bottom">
                <div>
                  <small>Starting from</small>
                  <strong>{item.price}</strong>
                </div>

                <a href="#booking" aria-label={`Enquire about ${item.name}`}>
                  <ArrowRight size={20} />
                </a>
              </div>

            </div>
          </article>
        ))}
      </div>

      <div className="tour-footer">
        <a href="#booking">Explore All Packages →</a>
      </div>

    </section>
  );
}