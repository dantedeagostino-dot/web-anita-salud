import './About.css'

function About() {
    return (
        <section id="sobre-mi" className="about">
            <div className="container">
                <div className="about-wrapper">
                    <div className="about-image-col fade-in-left">
                        <div className="about-image-frame">
                            <img src="/profile.png" alt="Analia Rodriguez — Nutricionista" />
                            <div className="about-frame-accent"></div>
                        </div>
                    </div>
                    <div className="about-content fade-in-right">
                        <span className="section-tag">Sobre mí</span>
                        <h2>Hola, soy <em>Analia</em></h2>
                        <p>
                            Tengo 45 años, soy mamá de León de 9, y soy <strong>Licenciada en Nutrición</strong> con una
                            <strong> Diplomatura en Nutrición Clínica aplicada a la Endocrinología Femenina</strong>.
                        </p>
                        <p>
                            Te confieso que decidí estudiar este posgrado para mí misma, como mujer, porque encontré un vacío
                            importante en esta temática en el ámbito médico. Cuando comencé a experimentar cambios en mi cuerpo
                            que afectaban mi calidad de vida, dije: "manos a la obra".
                        </p>
                        <p>
                            Fui la primera en poner en práctica todo este contenido. Hoy me siento otra vez yo, y quiero
                            compartir ese camino con vos. <strong>Somos afortunadas de haber llegado hasta acá.</strong>
                        </p>
                        <div className="about-credentials">
                            <div className="credential">
                                <span className="credential-icon">🎓</span>
                                <span>Lic. en Nutrición</span>
                            </div>
                            <div className="credential">
                                <span className="credential-icon">📋</span>
                                <span>Dipl. Nutrición Clínica y Endocrinología Femenina</span>
                            </div>
                            <div className="credential">
                                <span className="credential-icon">📍</span>
                                <span>Buenos Aires, Argentina</span>
                            </div>
                        </div>
                        <a href="#contacto" className="btn btn-primary" onClick={e => {
                            e.preventDefault()
                            document.querySelector('#contacto')?.scrollIntoView({ behavior: 'smooth' })
                        }}>
                            Charlemos sobre tu bienestar
                        </a>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default About
