import "./Schedule.css";
import {
  FaCode,
  FaRocket,
  FaRobot,
  FaGamepad,
  FaShieldAlt,
  FaClock,
} from "react-icons/fa";

const events = [
  {
    day: "29",
    month: "November, 2026",
    title: "CodeStorm 2026",
    description: "36-Hour National Hackathon",
    time: "9:00 AM",
    icon: <FaCode />,
  },
  {
    day: "30",
    month: "November, 2026",
    title: "Startup Pitch Arena",
    description: "Pitch your startup ideas to founders and investors.",
    time: "11:00 AM",
    icon: <FaRocket />,
  },
  {
    day: "01",
    month: "December, 2026",
    title: "AI Innovation Challenge",
    description: "Build and showcase AI solutions.",
    time: "2:00 PM",
    icon: <FaRobot />,
  },
  {
    day: "02",
    month: "December, 2026",
    title: "Tech Escape Room",
    description: "Solve puzzles and crack coding mysteries.",
    time: "4:30 PM",
    icon: <FaGamepad />,
  },
  {
    day: "02",
    month: "December, 2026",
    title: "Cyber Siege",
    description:
      "Crack passwords, solve cybersecurity puzzles, and defend against simulated attacks.",
    time: "6:30 PM",
    icon: <FaShieldAlt />,
  },
];

function Schedule() {
  return (
    <section className="schedule" id="schedule">
      <h2>Upcoming Events</h2>

      <div className="schedule-container">
        {events.map((event, index) => (
          <div className="event-card" key={index}>
            <div className="event-date">
              <h1>{event.day}</h1>
              <p>{event.month}</p>
            </div>

            <div className="divider"></div>

            <div className="event-content">
              <div className="event-title">
                {event.icon}
                <h3>{event.title}</h3>
              </div>

              <p>{event.description}</p>

              <span>
                <FaClock />
                {event.time}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Schedule;
