import './Footer.css'

function Footer() {
    const year = new Date().getFullYear()

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-brand">
                        <img src="/logo.png" alt="AR Nutrición" className="footer-logo" />
                        <p>Nutrición especializada en salud hormonal femenina. Te acompaño con ciencia y calidez.</p>
                    </div>
                    <div className="footer-links">
                        <h4>Navegación</h4>
                        <a href="#hero">Inicio</a>
                        <a href="#servicios">Servicios</a>
                        <a href="#ebook">E-book</a>
                        <a href="#sobre-mi">Sobre Mí</a>
                        <a href="#testimonios">Testimonios</a>
                        <a href="#contacto">Contacto</a>
                    </div>
                    <div className="footer-links">
                        <h4>Servicios</h4>
                        <a href="#servicios">Consultas Virtuales</a>
                        <a href="#servicios">Membresía Mensual</a>
                        <a href="#servicios">Consultas Presenciales</a>
                        <a href="#servicios">Mentoría 1 a 1</a>
                        <a href="#ebook">E-book</a>
                    </div>
                    <div className="footer-links">
                        <h4>Legal</h4>
                        <a href="#">Política de Privacidad</a>
                        <a href="#">Términos y Condiciones</a>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>© {year} AR Nutrición — Analia Rodriguez. Todos los derechos reservados.</p>
                    <p className="footer-made">Hecho con 💚 en Buenos Aires</p>
                </div>
            </div>
        </footer>
    )
}

export default Footer
