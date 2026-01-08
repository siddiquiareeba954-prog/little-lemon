import React, { useState } from 'react';

function BookingForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    date: '',
    time: '',
    guests: ''
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validate = () => {
    let newErrors = {};
    if (!formData.name) newErrors.name = "Name is required";
    if (!formData.email) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Email is invalid";
    if (!formData.date) newErrors.date = "Date is required";
    if (!formData.time) newErrors.time = "Time is required";
    if (!formData.guests || formData.guests < 1) newErrors.guests = "Guests must be at least 1";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length === 0) {
      setErrors({});
      setSubmitted(true);
    } else {
      setErrors(validationErrors);
    }
  };

  return (
    <div>
      <h2>Book a Table</h2>
      {submitted && <p style={{ color: "green" }}>Booking submitted successfully!</p>}
      <form onSubmit={handleSubmit} aria-label="Booking Form">
        <div>
          <label htmlFor="name">Name:</label>
          <input id="name" name="name" value={formData.name} onChange={handleChange} />
          {errors.name && <span style={{ color: "red" }}>{errors.name}</span>}
        </div>
        <div>
          <label htmlFor="email">Email:</label>
          <input id="email" name="email" type="email" value={formData.email} onChange={handleChange} />
          {errors.email && <span style={{ color: "red" }}>{errors.email}</span>}
        </div>
        <div>
          <label htmlFor="date">Date:</label>
          <input id="date" name="date" type="date" value={formData.date} onChange={handleChange} />
          {errors.date && <span style={{ color: "red" }}>{errors.date}</span>}
        </div>
        <div>
          <label htmlFor="time">Time:</label>
          <input id="time" name="time" type="time" value={formData.time} onChange={handleChange} />
          {errors.time && <span style={{ color: "red" }}>{errors.time}</span>}
        </div>
        <div>
          <label htmlFor="guests">Number of Guests:</label>
          <input id="guests" name="guests" type="number" value={formData.guests} onChange={handleChange} />
          {errors.guests && <span style={{ color: "red" }}>{errors.guests}</span>}
        </div>
        <button type="submit">Book Now</button>
      </form>
    </div>
  );
}

export default BookingForm;
