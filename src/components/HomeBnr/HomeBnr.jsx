import "./HomeBnr.css";
import bnrVideo from "../../assets/videos/bnr-video.mp4";

export default function HomeBnr() {
  return (
    <section className="home-bnr">
      
      {/* Background Video */}
      <video
        className="home-bnr-video"
        autoPlay
        muted
        loop
        playsInline
      >
        <source src={bnrVideo} type="video/mp4" />
      </video>

      {/* Overlay (dark layer for readability) */}
      <div className="home-bnr-overlay"></div>

      {/* Content */}
      <div className="home-bnr-content">
        <h1>
          Affordable
          Luxury Living <br />
          at Shantiniketan
          & Dooars
        </h1>
      </div>
    </section>
  );
}