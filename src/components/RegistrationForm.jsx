import { useState } from "react";
import "./RegistrationForm.css";

function RegistrationForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    college: "",
    event: "",
  });

  const [success, setSuccess] = useState(false);

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    console.log(formData);

    setSuccess(true);

    setFormData({
      name: "",
      email: "",
      college: "",
      event: "",
    });

    setTimeout(() => {
      setSuccess(false);
    }, 3000);
  }

  return (
    <section className="registration" id="register">
      <h2>Register Now</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="college"
          placeholder="College Name"
          value={formData.college}
          onChange={handleChange}
          required
        />

        <select
          name="event"
          value={formData.event}
          onChange={handleChange}
          required
        >
          <option value="">Select an Event</option>
          <option>CodeStorm 2026</option>
          <option>Startup Pitch Arena</option>
          <option>AI Innovation Challenge</option>
          <option>Cyber Siege</option>
          <option>Tech Treasure Hunt</option>
        </select>

        <button type="submit">Register</button>
      </form>

      {success && (
        <div className="success-popup">🎉 Registration Successful!</div>
      )}
    </section>
  );
}

export default RegistrationForm;
