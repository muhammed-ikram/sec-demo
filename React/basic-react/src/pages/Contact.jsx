import React, { useState } from 'react';


const Contact = () => {
  const [form, setForm] = useState({
    name: '',
    roll: '',
    department: '',
    email: '',
    phone: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Submitted!\nName: ${form.name}\nRoll No: ${form.roll}\nDepartment: ${form.department}\nEmail: ${form.email}\nPhone: ${form.phone}`);
    setForm({ name: '', roll: '', department: '', email: '', phone: '' });
  };

  return (
    <div className="contact-page">
      <h1>Student Details Form</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Name: </label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label>Roll Number: </label>
          <input
            type="text"
            name="roll"
            value={form.roll}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label>Department: </label>
          <input
            type="text"
            name="department"
            value={form.department}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label>Email: </label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label>Phone: </label>
          <input
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            required
          />
        </div>
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default Contact;
