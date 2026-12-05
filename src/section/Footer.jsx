
import {  Mail, ArrowUp } from 'lucide-react'
import { SiGithub } from '@icons-pack/react-simple-icons'
import { FaLinkedin } from 'react-icons/fa'
import './Footer.css'

function Footer() {

  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-top">

          <div className="footer-brand">
            <a href="#home" className="footer-logo">
              MANAV KRISHNA<span>.</span>
            </a>

            <p>
              Building modern digital experiences
              with creativity and code.
            </p>
          </div>

          <div className="footer-links">
            <h4>Quick Links</h4>

            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>

          <div className="footer-social">
            <h4>Connect With Me</h4>

            <div className="footer-social-icons">

              <a
                href="https://github.com/Manavkrishnakk"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <SiGithub />
              </a>

              <a
                href="https://linkedin.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <FaLinkedin />
              </a>

              <a
                href="mailto:manavkrishnakk25@gmail.com"
                aria-label="Email"
              >
                <Mail />
              </a>

            </div>
          </div>

        </div>

        <div className="footer-bottom">

          <p>
            © {currentYear} Manav Krishna. All rights reserved.
          </p>

          <a href="#home" className="back-to-top">
            Back to top
            <ArrowUp size={16} />
          </a>

        </div>

      </div>

    </footer>
  )
}

export default Footer
