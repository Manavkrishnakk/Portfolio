import { SiGithub} from '@icons-pack/react-simple-icons'
import { FaLinkedin } from 'react-icons/fa'
import { ArrowUpRight, Download } from 'lucide-react'
import { motion } from 'framer-motion'
import './Hero.css'

function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-content">

        <motion.p
          className="hero-greeting"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          HELLO, I'M
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Manav <span>Krishna.</span>
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Fullstack Developer
        </motion.h2>

        <motion.p
          className="hero-description"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          I build modern, responsive and user-friendly web
          experiences using React, JavaScript and modern web technologies.
          Passionate about turning creative ideas into functional websites.
        </motion.p>

        <motion.div
          className="hero-buttons"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <a href="/Manav_resume.pdf" download className="hero-btn primary">
            <Download size={18} />
            Download Resume
          </a>

          <a href="#contact" className="hero-btn secondary">
            Contact Me
            <ArrowUpRight size={18} />
          </a>
        </motion.div>

        <motion.div
          className="hero-socials"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.7 }}
        >
          <a href="https://github.com/Manavkrishnakk" target="_blank" rel="noreferrer">
            <SiGithub size={21} />
          </a>

          <a href="https://linkedin.com/" target="_blank" rel="noreferrer">
            <FaLinkedin size={21} />
          </a>
        </motion.div>

      </div>

     <div className="hero-decoration">
  <div className="hero-card">
    <div className="card-header">
      <div className="card-dots">
        <span></span>
        <span></span>
        <span></span>
      </div>
      <p>developer.jsx</p>
    </div>

    <div className="code-content">
      <p><span className="purple">const</span> developer = {'{'}</p>
      <p className="indent">name: <span className="green">'Manav Krishna'</span>,</p>
      <p className="indent">role: <span className="green">'Web Developer'</span>,</p>
      <p className="indent">passion: <span className="green">'Building ideas'</span>,</p>
      <p className="indent">learning: <span className="orange">'React.js'</span></p>
      <p>{'}'}</p>
    </div>

    <div className="card-footer">
      <span className="status-dot"></span>
      Available for opportunities
    </div>
  </div>
</div>

    </section>
  )
}

export default Hero
