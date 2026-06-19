import stationeryImg from "./assets/images/stationery.jpg";
import hardwareImg from "./assets/images/it-hardware.jpeg";
import repairsImg from "./assets/images/repairs.jpeg";
import officeImg from "./assets/images/office-stationery.jpeg";
import "./App.css";

export default function App() {
  return (
    <main>
      <section className="hero">
        <div>
          <h1>APEX TECH</h1>
          <h3>Supplies and Services</h3>
          <p className="tagline">Supplying. Supporting. Solving.</p>
          <p>Everything your school or office needs, in one place.</p>

          <div className="buttons">
            <a href="#contact">Request a Quote</a>
            <a href="https://wa.me/27763324754">WhatsApp Us</a>
          </div>
        </div>
      </section>

      <section className="section">
  <h2>Our Services</h2>

  <div className="cards">
    <Card
      image={stationeryImg}
      title="Stationery Packs for Schools"
      text="Quality stationery packs tailored to your school and learner needs."
    />

    <Card
      image={hardwareImg}
      title="IT Hardware"
      text="Laptops, desktops, printers, scanners and networking equipment."
    />

    <Card
      image={repairsImg}
      title="IT Hardware Repairs"
      text="Repairs, upgrades, troubleshooting and maintenance."
    />

    <Card
      image={officeImg}
      title="Office Stationery"
      text="Pens, notebooks, files, envelopes, toner and ink cartridges."
    />
  </div>
</section>

      <section className="section blue">
        <h2>Why Choose Us?</h2>
        <div className="features">
          <span>Quality Products</span>
          <span>Reliable Service</span>
          <span>Competitive Prices</span>
          <span>Custom Packs</span>
        </div>
      </section>

      <section className="section" id="contact">
        <h2>Contact Us</h2>
        <p><strong>Phone:</strong> 076 332 4754</p>
        <p><strong>Email:</strong> shantepayne75@gmail.com</p>

        <form>
          <input placeholder="Your name" />
          <input placeholder="Phone number" />
          <input placeholder="School / Business name" />
          <textarea placeholder="What do you need?" />
          <button type="submit">Send Request</button>
        </form>
      </section>
    </main>
  );
}

function Card({ image, title, text }) {
  return (
    <div className="card">
      <img src={image} alt={title} className="card-image" />

      <div className="card-content">
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
    </div>
  );
}