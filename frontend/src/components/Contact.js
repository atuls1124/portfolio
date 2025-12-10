import React, { useState } from 'react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = e => {
    e.preventDefault();
    alert('Form submitted!');
  };

  return (
    <section id="contact" style={{ padding: '60px 20px' }}>
      <h2>Contact Me</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" onChange={handleChange} required /><br />
        <input name="email" type="email" placeholder="Email" onChange={handleChange} required /><br />
        <textarea name="message" placeholder="Message" onChange={handleChange} required /><br />
        <button type="submit">Send</button>
      </form>
    </section>
  );
}
