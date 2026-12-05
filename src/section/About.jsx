
import { GraduationCap, Code2, BriefcaseBusiness } from 'lucide-react'
import { motion } from 'framer-motion'
import './About.css'

function About() {
  return (
    <section className="about section-padding" id="about">

      <motion.div
        className="about-heading"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <p className="section-subtitle">GET TO KNOW ME</p>
        <h2>About <span>Me</span></h2>
      </motion.div>

      <div className="about-container">

        <motion.div
          className="about-content"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h3>
            I'm a passionate developer who loves building
            <span> digital experiences.</span>
          </h3>

          <p>
            Hello! I'm Manav Krishna, an aspiring Fullstack Developer
            passionate about creating modern, responsive and
            user-friendly web applications.
          </p>

          <p>
            I have completed my Bachelor's degree in Computer
            Applications and my Master's in Computer
            Applications. I enjoy exploring new technologies and
            transforming ideas into practical web solutions.
          </p>

          <p>
            Currently, I'm focusing on improving my React and
            JavaScript skills while building real-world projects
            and expanding my development experience.
          </p>
        </motion.div>

        <motion.div
          className="about-cards"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >

          <div className="about-card">
            <div className="about-icon">
              <Code2 />
            </div>
            <div>
              <h4>Frontend Development</h4>
              <p>Building responsive and interactive interfaces.</p>
            </div>
          </div>

          <div className="about-card">
            <div className="about-icon">
              <GraduationCap />
            </div>
            <div>
              <h4>Education</h4>
              <p>BCA Graduate | MCA Graduate</p>
            </div>
          </div>

          <div className="about-card">
            <div className="about-icon">
              <BriefcaseBusiness />
            </div>
            <div>
              <h4>Professional Growth</h4>
              <p>Learning, building projects and gaining experience.</p>
            </div>
          </div>

        </motion.div>

      </div>
    </section>
  )
}

export default About
