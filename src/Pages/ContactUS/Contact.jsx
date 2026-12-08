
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
              <a href="#" aria-label="Facebook">f</a>
              <a href="#" aria-label="Twitter">♥</a>
              <a href="#" aria-label="YouTube">▶</a>
            </div>

            <div className="contact-details">
              <p>
                <span>☎</span> +91 98765 43210
              </p>

              <p>
                <span>📍</span> Your Farm Address, India
              </p>

              <p>
                <span>✉</span> info@example.com
              </p>
            </div>

            <div className="contact-map">
              <iframe
                title="Google Map"
                src="https://www.google.com/maps/place/Delhi,+India/@28.6442875,76.7635691,10z/data=!3m1!4b1!4m6!3m5!1s0x390cfd5b347eb62d:0x37205b715389640!8m2!3d28.7040592!4d77.1024902!16zL20vMDlmMDc?hl=en-GB&entry=ttu&g_ep=EgoyMDI2MTIwMi4wIKXMDSoASAFQAw%3D%3D"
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
