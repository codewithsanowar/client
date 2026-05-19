import React, { useState } from "react";
import "./Contact.css";
import axios from "../../utils/axios.js";
import { server } from "../../config";

import {
  FaEnvelope,
  FaPhoneAlt,
  FaUser,
  FaTag,
  FaPaperPlane,
  FaShieldAlt,
  FaHeadset,
  FaUsers,
} from "react-icons/fa";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      await axios.post(`${server}/api/contact`, form);

      setSuccess(true);

      setForm({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });

      setTimeout(() => {
        setSuccess(false);
      }, 3000);
    } catch (err) {
      console.error(err);

      alert(
        err?.response?.data?.message ||
          "Failed to send message"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contact-page">
      {/* LEFT SIDE */}
      <div className="contact-left">
        <span className="contact-subtitle">
          GET IN TOUCH
        </span>

        <h1>Contact Us</h1>

        <p className="contact-description">
          We are available for questions,
          feedback, or collaboration
          opportunities. Let us know how we
          can help!
        </p>

        <div className="contact-email-box">
          <div className="email-icon">
            <FaEnvelope />
          </div>

          <div>
            <p>You can also contact us at</p>

            <span>
              contact@codewithsanowar.com
            </span>

            <small>
              for any payment or course access
              related queries.
            </small>
          </div>
        </div>

        <img
          src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
          alt="contact"
          className="contact-image"
        />

        {/* FEATURES */}
        <div className="feature-boxes">
          <div className="feature-item">
            <div className="feature-icon">
              <FaHeadset />
            </div>

            <div>
              <h4>Quick Support</h4>
              <p>We reply as soon as possible</p>
            </div>
          </div>

          <div className="feature-item">
            <div className="feature-icon">
              <FaShieldAlt />
            </div>

            <div>
              <h4>Secure & Safe</h4>
              <p>Your information is protected</p>
            </div>
          </div>

          <div className="feature-item">
            <div className="feature-icon">
              <FaUsers />
            </div>

            <div>
              <h4>We Care</h4>
              <p>Your satisfaction is priority</p>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="contact-right">
        <form
          className="contact-form"
          onSubmit={handleSubmit}
        >
          {success && (
            <div className="success-message">
              ✅ Message sent successfully!
            </div>
          )}

          <div className="input-group">
            <label>Name</label>

            <div className="input-box">
              <FaUser className="input-icon" />

              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your Name"
                required
              />
            </div>
          </div>

          <div className="input-group">
            <label>Email</label>

            <div className="input-box">
              <FaEnvelope className="input-icon" />

              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Email Address"
                required
              />
            </div>
          </div>

          <div className="input-group">
            <label>Phone Number</label>

            <div className="input-box">
              <FaPhoneAlt className="input-icon" />

              <input
                type="text"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="9876543210"
              />
            </div>
          </div>

          <div className="input-group">
            <label>Subject</label>

            <div className="input-box">
              <FaTag className="input-icon" />

              <input
                type="text"
                name="subject"
                value={form.subject}
                onChange={handleChange}
                placeholder="Subject"
              />
            </div>
          </div>

          <div className="input-group">
            <label>Message</label>

            <div className="input-box textarea-box">
              <textarea
                name="message"
                rows="5"
                value={form.message}
                onChange={handleChange}
                placeholder="Write your message..."
                required
              ></textarea>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
          >
            <FaPaperPlane />

            {loading
              ? "Sending..."
              : "Send Message"}
          </button>

          <p className="bottom-text">
            🔒 Your information is 100%
            secure and will never be shared.
          </p>
        </form>
      </div>
    </div>
  );
};

export default Contact;