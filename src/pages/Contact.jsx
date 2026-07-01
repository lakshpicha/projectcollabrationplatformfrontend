import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setStatus('Thanks for reaching out! Your message has been submitted successfully.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="contact-page">
      <header className="contact-header">
        <div>
          <h1>Contact Us</h1>
          <p>
            Have a question or want to collaborate? Send us a message and our team will get back to you as soon as possible.
          </p>
        </div>
      </header>

      <div className="contact-content">
        <div className="contact-details">
          <h2>Contact Information</h2>
          <p>
            <strong>Email:</strong> support@devcruise.com
          </p>
          <p>
            <strong>Phone:</strong> +1 (555) 123-4567
          </p>
          <p>
            <strong>Office Hours:</strong> Mon - Fri, 9:00 AM - 6:00 PM
          </p>
          <p>
            <strong>Address:</strong> 123 Innovation Lane, Tech City, CA 94000
          </p>
          <p>
            Reach out for support, partnership requests, or general inquiries.
          </p>
        </div>

        <div className="contact-form-card">
          <h2>Send a Message</h2>
          <p>Fill out the form below and we will respond within 1-2 business days.</p>
          <form className="contact-form" onSubmit={handleSubmit}>
            <label htmlFor="name">Name</label>
            <input
              id="name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your name"
              required
            />

            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              required
            />

            <label htmlFor="subject">Subject</label>
            <input
              id="subject"
              name="subject"
              type="text"
              value={formData.subject}
              onChange={handleChange}
              placeholder="What is this about?"
              required
            />

            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              rows="6"
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell us more about your question or request."
              required
            />

            <button type="submit">Submit Query</button>
            {status && <p className="contact-status">{status}</p>}
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
