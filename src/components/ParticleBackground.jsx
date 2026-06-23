import Particles from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

function ParticleBackground() {
  const particlesInit = async (engine) => {
    await loadSlim(engine);
  };

  return (
    <Particles
      id="tsparticles"
      init={particlesInit}
      options={{
        fullScreen: false,

        particles: {
          number: {
            value: 120,
          },

          color: {
            value: "#ffffff",
          },

          links: {
            enable: true,
            color: "#2563ff",
            distance: 150,
            opacity: 0.25,
          },

          move: {
            enable: true,
            speed: 1,
          },

          size: {
            value: 2,
          },

          opacity: {
            value: 0.8,
          },
        },

        background: {
          color: "transparent",
        },
      }}
    />
  );
}

export default ParticleBackground;
