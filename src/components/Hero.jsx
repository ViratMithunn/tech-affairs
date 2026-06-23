import "./Hero.css";
import ParticleBackground from "./ParticleBackground";

function Hero() {
  return (
    <section className="hero" id="home">
      <ParticleBackground />

      <div className="hero-content">
        <h1>
          TECHFEST <span>2026</span>
        </h1>

        <button
          className="hero-btn"
          onClick={() =>
            document.getElementById("register").scrollIntoView({
              behavior: "smooth",
            })
          }
        >
          Register Now
        </button>
      </div>
    </section>
  );
}

export default Hero;
