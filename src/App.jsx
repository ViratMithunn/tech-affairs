import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Countdown from "./components/Countdown";
import Schedule from "./components/Schedule";
import RegistrationForm from "./components/RegistrationForm";

function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <Countdown />
      <Schedule />
      <RegistrationForm />
    </div>
  );
}

export default App;
