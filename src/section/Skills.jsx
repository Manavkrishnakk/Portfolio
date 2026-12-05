
import { motion } from 'framer-motion'
import { SiHtml5, SiCss, SiJavascript, SiReact, SiBootstrap, SiTailwindcss, SiPython, SiPhp, SiMysql, SiGit, SiGithub, SiVite } from '@icons-pack/react-simple-icons'
import './Skills.css'
const skillCategories = [
    {
        title: 'Frontend Development',
        skills: [
            { name: 'HTML5', icon: SiHtml5, color: '#E34F26' },
            { name: 'CSS', icon: SiCss, color: '#1572B6' },
            { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
            { name: 'React', icon: SiReact, color: '#61DAFB' },
            { name: 'Bootstrap', icon: SiBootstrap, color: '#7952B3' },
            { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#06B6D4' }
        ]
    },
    {
        title: 'Backend & Database',
        skills: [
            { name: 'Python', icon: SiPython, color: '#3776AB' },
            { name: 'PHP', icon: SiPhp, color: '#777BB4' },
            { name: 'MySQL', icon: SiMysql, color: '#4479A1' }
        ]
    },
    {
        title: 'Tools & Technologies',
        skills: [
            { name: 'Git', icon: SiGit, color: '#F05032' },
            { name: 'GitHub', icon: SiGithub, color: '#FFFFFF' },
            { name: 'Vite', icon: SiVite, color: '#646CFF' }
        ]
    }
]

function Skills() {
    return (
        <section className="skills section-padding" id="skills">
            <motion.div
                className="skills-heading"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
            >
                <p className="section-subtitle">MY EXPERTISE</p>
                <h2>Technical <span>Skills</span></h2>
                <p className="skills-intro">
                    Technologies and tools I use to build modern web applications.
                </p>
            </motion.div>

            <div className="skills-container">
                {skillCategories.map((category, index)=>(
                <motion.div
                    className="skill-category"
                    key={category.title}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.15 }}
                >
                    <h3>{category.title}</h3>
                <div className="skills-grid">
                    {category.skills.map((skill) => {
                        const Icon = skill.icon
                        return (
                            <div className="skill-card" key={skill.name}>
                                <Icon size={36}
                                    color={skill.color}
                                    title={skill.name} 
                                />
                                <span>{skill.name}</span>
                            </div>
                        )
                    })}
                </div>
                </motion.div>
                ))}
            </div>
        </section>
    )
}

export default Skills