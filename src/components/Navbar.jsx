import { useState, useEffect } from 'react'
import './Navbar.css'

function Navbar() {
    const [scrolled, setScrolled] = useState(false)
    const [menuOpen, setMenuOpen] = useState(false)

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50)
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const links = [
        { label: 'Inicio', href: '#hero' },
        { label: 'Servicios', href: '#servicios' },
        { label: 'E-book', href: '#ebook' },
        { label: 'Sobre Mí', href: '#sobre-mi' },
        { label: 'Testimonios', href: '#testimonios' },
        { label: 'Contacto', href: '#contacto' },
    ]

    const handleClick = (e, href) => {
        e.preventDefault()
        setMenuOpen(false)
        document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
    }

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="navbar-container container">
                <a href="#hero" className="navbar-logo" onClick={e => handleClick(e, '#hero')}>
                    <img src="/logo.png" alt="AR Nutrición" />
                </a>
                <button
                    className={`hamburger ${menuOpen ? 'active' : ''}`}
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Menú"
                >
                    <span></span><span></span><span></span>
                </button>
                <ul className={`navbar-links ${menuOpen ? 'open' : ''}`}>
                    {links.map(l => (
                        <li key={l.href}>
                            <a href={l.href} onClick={e => handleClick(e, l.href)}>{l.label}</a>
                        </li>
                    ))}
                    <li className="nav-cta">
                        <a href="#contacto" className="btn btn-primary" onClick={e => handleClick(e, '#contacto')}>
                            Reservá tu consulta
                        </a>
                    </li>
                </ul>
            </div>
        </nav>
    )
}

export default Navbar
