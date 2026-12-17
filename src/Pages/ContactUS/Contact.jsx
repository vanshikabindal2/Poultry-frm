
import React, { useState } from "react";
import "./Contact.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Thank you! Your message has been received.");

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <>
      {/* Contact Banner */}
      <section className="contact-banner">
        <div className="contact-banner-overlay">
          <div className="contact-banner-content">
            <h1>CONTACT US</h1>
            <p>
              Get in touch with us today. We're always happy to hear from you
              and help with your queries.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-section">
        <div className="contact-wrapper">

          {/* Left Contact Information */}
          <div className="contact-info">
            <h2>WE'RE HERE</h2>

            <p className="contact-description">
              Have questions or need more information?
              Get in touch with us. We're always happy
              to help you.
            </p>

            <h3>GET IN TOUCH</h3>

            <div className="contact-socials">
              {/* <a href="#" aria-label="Facebook">f</a>
              <a href="#" aria-label="Twitter">♥</a> */}
              <a href="https://www.youtube.com/@jojocherukode9810" aria-label="YouTube">▶</a>
            </div>

            <div className="contact-details">
              <p>
                <span>☎</span> +91 9871782194
              </p>

              <p>
                <span>📍</span>JOJO CG
Cherukode Kalam, Nemmeni post, Kollengode, Palakkad,  Kerala 678506

              </p>

              <p>
                <span>✉</span> info@example.com
              </p>
            </div>

            <div className="contact-map">
              <iframe
                title="Google Map"
               src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14005.057945689832!2d77.192916!3d28.651798350000004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d029c5f402ed3%3A0x942174294c9dd946!2sKarol%20Bagh%2C%20New%20Delhi%2C%20Delhi!5e0!3m2!1sen!2sin!4v1796897240020!5m2!1sen!2sin"
                loading="lazy"
                allowFullScreen
              ></iframe>
            </div>
          </div>

          {/* Right Contact Form */}
          <div className="contact-form-area">
            <h2>SAY HELLO!</h2>

            <p className="form-description">
              We'd love to hear from you. Send us a message
              and we'll get back to you soon.
            </p>

            <form onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
              />

              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
              />

              <input
                type="text"
                name="subject"
                placeholder="Subject"
                value={formData.subject}
                onChange={handleChange}
                required
              />

              <textarea
                name="message"
                placeholder="Message"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>

              <button type="submit">
                Send Now
              </button>
            </form>
          </div>

        </div>
      </section>
    </>
  );
};

export default Contact;
