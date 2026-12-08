import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Send, MapPin } from 'lucide-react'
import { SiGithub } from '@icons-pack/react-simple-icons'
import { FaLinkedin } from 'react-icons/fa'
import './Contact.css'
function Contact() {

    const [formData, setFormData] = useState({ name: '', email: '', message: '' })

    function handleChange(e) {
        const { name, value } = e.target
        setFormData((prev) => ({
            ...prev,
            [name]: value
        }))
    }

    function handleSubmit(e) {
        e.preventDefault()

        const subject = encodeURIComponent(
            `Portfolio enquiry from ${formData.name}`
        )

        const body = encodeURIComponent(
            `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
        )

        window.location.href =
            `mailto:manavkrishnakk25@gmail.com?subject=${subject}&body=${body}`
    }

    return (

        <section className="contact section-padding" id="contact">
            <motion.div
                className="contact-heading"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
            >
                <p className="section-subtitle">GET IN TOUCH</p>
                <h2>Let's Work <span>Together</span></h2>
                <p>
                    Have a project or opportunity in mind?
                    I'd love to hear from you.
                </p>
            </motion.div>
            <div className="contact-container">
                <motion.div
                    className="contact-info"
                    initial={{ opacity: 0, x: -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                >
                    <h3>Let's talk about your project</h3>

                    <p className="contact-description">
                        I'm interested in frontend development opportunities,
                        collaborations and exciting projects.
                        Feel free to contact me.
                    </p>

                    <div className="contact-detail">
                        <div className="contact-icon">
                            <Mail />
                        </div>
                        <div>
                            <span>Email</span>
                            <a href="mailto:manavkrishnakk25@gmail.com">
                                manavkrishnakk25@gmail.com
                            </a>
                        </div>
                    </div>

                    <div className="contact-detail">
                        <div className="contact-icon">
                            <MapPin />
                        </div>
                        <div>
                            <span>Location</span>
                            <p>Kerala, India</p>
                        </div>
                    </div>

                    <div className="contact-socials">
                        <a href="https://github.com/Manavkrishnakk" target="_blank" rel="noreferrer">
                            <SiGithub />
                        </a>

                        <a href="https://linkedin.com/" target="_blank" rel="noreferrer">
                            < FaLinkedin />
                        </a>
                    </div>

                </motion.div>

                <motion.form
                    className="contact-form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0, x: 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                >

                    <div className="form-group">
                        <label htmlFor="name">Your Name</label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            placeholder="Enter your name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="email">Your Email</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            placeholder="Enter your email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="message">Your Message</label>
                        <textarea
                            id="message"
                            name="message"
                            rows="5"
                            placeholder="Tell me about your project..."
                            value={formData.message}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <button type="submit" className="contact-submit">
                        Send Message
                        <Send size={17} />
                    </button>

                </motion.form>
            </div>
        </section>

    )
}
export default Contact