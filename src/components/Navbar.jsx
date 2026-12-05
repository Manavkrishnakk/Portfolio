import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import './Navbar.css'
function Navbar() {

    const [menuOpen, setMenuOpen] = useState(false)
    const navlink = [
        { name: 'Home', href: '#home' },
        { name: 'About', href: '#about' },
        { name: 'Skills', href: '#skills' },
        { name: 'Projects', href: '#projects' },
        { name: 'Contact', href: '#contact' }
    ]

    function closeMenu() {
        setMenuOpen(false)
    }
    return (
        <nav className='navbar'>
            <a href="#home" className="nav-logo">
                Manav <span>Krishna</span><b>.</b>
            </a>
            <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
                {navlink.map((link) => (
                    <a
                        key={link.name}
                        href={link.href}
                        onClick={closeMenu}
                    >
                        {link.name}
                    </a>
                ))}
            </div>
            <a href="#contact" className="nav-button">
                Let's Talk <span>↗</span>
            </a>
            <button
                className="menu-toggle"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle navigation menu"
                aria-expanded={menuOpen}
            >
                {menuOpen ? <X /> : <Menu />}
            </button>
        </nav >
    )
}
export default Navbar