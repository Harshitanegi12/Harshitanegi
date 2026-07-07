import React from "react";

function Contact() {
  return (
    <section className="contact" id="contact">
      <h2>Contact Me</h2>

      <div className="contact-container">

        {/* Contact Form */}
        <div className="contact-form">
          <input type="text" placeholder="Your Name" />
          <input type="email" placeholder="Your Email" />
          <textarea placeholder="Your Message"></textarea>
          <button>Send Message</button>
        </div>

        {/* Get In Touch */}
        <div className="get-touch">
          <h3>Get In Touch</h3>
          <p>
            Have a project, internship opportunity, or just want to say hello?
            Feel free to reach out. I'll get back to you as soon as possible.
          </p>

          <div className="info">
            <p>📧 <b>Email:</b> harshitanegidec2005@gmail.com</p>
            <p>📞 <b>Phone:</b> +91 8840868313</p>
            <p>📍 <b>Location:</b> Lucknow, India</p>
          </div>

          <div className="socials">
            <a href="https://github.com/yourusername" target="_blank">GitHub</a>
            <a href="https://linkedin.com/in/yourusername" target="_blank">LinkedIn</a>
            <a href="https://instagram.com/yourusername" target="_blank">Instagram</a>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Contact;