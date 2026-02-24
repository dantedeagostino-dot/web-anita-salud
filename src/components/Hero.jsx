import './Hero.css'

function Hero() {
    return (
        <section id="hero" className="hero">
            <div className="hero-bg">
                <div className="hero-blob blob-1"></div>
                <div className="hero-blob blob-2"></div>
                <div className="hero-blob blob-3"></div>
            </div>
            <div className="hero-container container">
                <div className="hero-content">
                    <span className="hero-tag">AR Nutrición</span>
                    <h1>Nutre tu <em>Cambio Hormonal</em></h1>
                    <p className="hero-description">
                        Soy Analia, Lic. en Nutrición especializada en salud hormonal femenina.
                        Te acompaño con ciencia y calidez en cada etapa de tu transformación.
                    </p>
                    <div className="hero-ctas">
                        <a href="#servicios" className="btn btn-primary" onClick={e => {
                            e.preventDefault()
                            document.querySelector('#servicios')?.scrollIntoView({ behavior: 'smooth' })
                        }}>
                            Quiero mi consulta
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                        </a>
                        <a href="#ebook" className="btn btn-secondary" onClick={e => {
                            e.preventDefault()
                            document.querySelector('#ebook')?.scrollIntoView({ behavior: 'smooth' })
                        }}>
                            Conocé el E-book
                        </a>
                    </div>
                    <div className="hero-stats">
                        <div className="stat">
                            <span className="stat-number">+500</span>
                            <span className="stat-label">Pacientes</span>
                        </div>
                        <div className="stat-divider"></div>
                        <div className="stat">
                            <span className="stat-number">10+</span>
                            <span className="stat-label">Años exp.</span>
                        </div>
                        <div className="stat-divider"></div>
                        <div className="stat">
                            <span className="stat-number">⭐ 5.0</span>
                            <span className="stat-label">Valoración</span>
                        </div>
                    </div>
                </div>
                <div className="hero-image-wrapper">
                    <div className="hero-image-ring"></div>
                    <img src="/profile.png" alt="Analia Rodriguez — Nutricionista" className="hero-image" />
                    <div className="hero-badge badge-1">
                        <span className="badge-icon">🎓</span>
                        <span className="badge-text">Lic. en Nutrición</span>
                    </div>
                    <div className="hero-badge badge-2">
                        <span className="badge-icon">💚</span>
                        <span className="badge-text">Salud Hormonal</span>
                    </div>
                </div>
            </div>
            <div className="hero-wave">
                <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
                    <path d="M0,60 C360,120 720,0 1080,60 C1260,90 1380,30 1440,60 L1440,120 L0,120 Z" fill="var(--off-white)" />
                </svg>
            </div>
        </section>
    )
}

export default Hero
