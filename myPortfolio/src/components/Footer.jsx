import React from "react";
import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaEnvelope,
} from "react-icons/fa";

function Footer() {
  const socialLinks = {
    github: "https://github.com/your-github-username",
    linkedin: "https://linkedin.com/in/your-linkedin-username",
    instagram: "https://instagram.com/your-instagram-username",
    email: "mailto:yourmail@gmail.com",
  };

  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-left">
          <h2>Harshita Negi</h2>
          <p>
            Aspiring Data Scientist | Python Developer | React Enthusiast
          </p>
        </div>

        <div className="footer-center">
          <h3>Quick Links</h3>

          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-right">
          <h3>Connect With Me</h3>

          <div className="social-icons">
           

            <a
              href="https://www.linkedin.com/in/harshita-negi-00a945375?utm_source=share_via&utm_content=profile&utm_medium=member_android"
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedin />
            </a>

            <a
              href="https://www.instagram.com/harshitaaanegiii?igsh=MXVnaWpucW9hM2xqbA=="
              target="_blank"
              rel="noreferrer"
            >
              <FaInstagram />
            </a>
            <a href="mailto:harshitanegidec2005@gmail.com">
              <FaEnvelope />
            </a>
          </div>
        </div>

      </div>

      <hr />

      <p className="copyright">
        © {new Date().getFullYear()} Harshita Negi | All Rights Reserved ❤️
      </p>

    </footer>
  );
}

export default Footer;