import { useEffect, useState } from "react";
import "./Countdown.css";

function Countdown() {
  const festDate = new Date("2026-09-15T09:00:00");

  const calculateTimeLeft = () => {
    const difference = festDate - new Date();

    if (difference <= 0) {
      return {
        days: "00",
        hours: "00",
        minutes: "00",
        seconds: "00",
      };
    }

    return {
      days: String(Math.floor(difference / (1000 * 60 * 60 * 24))).padStart(
        2,
        "0",
      ),

      hours: String(Math.floor((difference / (1000 * 60 * 60)) % 24)).padStart(
        2,
        "0",
      ),

      minutes: String(Math.floor((difference / (1000 * 60)) % 60)).padStart(
        2,
        "0",
      ),

      seconds: String(Math.floor((difference / 1000) % 60)).padStart(2, "0"),
    };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="countdown" id="countdown">
      <h2>Countdown to TechFest</h2>

      <div className="countdown-container">
        <div className="time-box">
          <h1>{timeLeft.days}</h1>
          <p>Days</p>
        </div>

        <div className="time-box">
          <h1>{timeLeft.hours}</h1>
          <p>Hours</p>
        </div>

        <div className="time-box">
          <h1>{timeLeft.minutes}</h1>
          <p>Minutes</p>
        </div>

        <div className="time-box">
          <h1>{timeLeft.seconds}</h1>
          <p>Seconds</p>
        </div>
      </div>
    </section>
  );
}

export default Countdown;
