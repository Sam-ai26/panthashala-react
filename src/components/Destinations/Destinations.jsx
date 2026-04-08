import "./Destinations.css";
import { MapPin, ArrowRight } from "lucide-react";
import shantiniketanImg from "../../assets/images/shantiniketan-img-1.jpg";
import dooarsImg from "../../assets/images/dooars-img-1.jpg";

const destinations = [
  {
    name: "Shantiniketan",
    desc: "Experience culture, peace, and nature in the heart of Bengal.",
    img: shantiniketanImg,
    link: "/destinations/shantiniketan",
  },
  {
    name: "Dooars",
    desc: "Explore lush forests, wildlife, and serene tea gardens.",
    img: dooarsImg,
    link: "/destinations/dooars",
  },
];

export default function Destinations() {
  return (
    <section className="dest-section">
      <div className="container mx-auto">

        {/* Heading */}
        <div className="section-header">
          <h2>Explore Our Destinations</h2>
          <p>Discover handpicked locations crafted for comfort and experience</p>
        </div>

        {/* Cards */}
        <div className="dest-grid">
          {destinations.map((item, index) => (
            <div className="dest-card" key={index}>

              {/* Image */}
              <div className="card-img">
                <img src={item.img} alt={item.name} />
                <div className="overlay"></div>
              </div>

              {/* Content */}
              <div className="card-content">
                <div className="location">
                  <MapPin size={16} />
                  <span>{item.name}</span>
                </div>

                <p>{item.desc}</p>

                <a href={item.link} className="explore-btn">
                  Explore <ArrowRight size={16} />
                </a>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}