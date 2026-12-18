import Navbar from "./components/Navbar";
import BookingForm from "./components/BookingForm";
import Fleet from "./components/Fleet"
import TourPakages from "./components/TourPackages"

export default function Home() {
  return (
    <main>
      <section className="hero">
        <video
          className="hero-video"
          autoPlay
          muted
          loop
          playsInline
          poster="/images/hero-poster.jpg"
        >
          <source src="/videos/hero-bg.mp4" type="video/mp4" />
        </video>

        <div className="hero-overlay"></div>

        <Navbar />

        <div className="hero-content">
          <span className="hero-tag">
            YOUR JOURNEY, OUR PRIORITY
          </span>

          <h1>
            Explore The World
            <br />
            With <span>SRG Holidays</span>
          </h1>

          <p>
            Experience comfortable rides, premium cabs
            and unforgettable journeys.
          </p>

          <div className="hero-buttons">
            <a href="#booking" className="primary-btn">
              Book Your Ride →
            </a>
            <a href="#packages" className="outline-btn">
              Explore Packages
            </a>
          </div>
        </div>

        <div className="hero-bottom">
          PREMIUM CAB SERVICES · SAFE · RELIABLE · COMFORTABLE
        </div>
      </section>

      <div id="booking">
        <BookingForm />
        
      </div>
      <Fleet />
      <TourPakages />
    </main>
  );
}