import './Services.css'

const services = [
    {
        icon: '💻',
        title: 'Consultas Virtuales',
        description: 'Sesión online personalizada desde la comodidad de tu hogar. Evaluación nutricional completa y plan adaptado a tu etapa hormonal.',
        features: ['Sesión de 45 min por videollamada', 'Plan alimentario personalizado', 'Seguimiento por WhatsApp', 'Material de apoyo digital'],
        price: '$15.000',
        popular: false,
    },
    {
        icon: '⭐',
        title: 'Membresía Mensual',
        description: 'Acompañamiento continuo con consultas quincenales, acceso a recetas exclusivas y comunidad de bienestar.',
        features: ['2 consultas mensuales', 'Recetas semanales exclusivas', 'Comunidad privada de soporte', 'Ajustes de plan incluidos', 'Acceso a webinars en vivo'],
        price: '$25.000',
        priceLabel: '/mes',
        popular: true,
    },
    {
        icon: '🏥',
        title: 'Consultas Presenciales',
        description: 'Atención personalizada en consultorio en Buenos Aires. Experiencia completa con mediciones y evaluación detallada.',
        features: ['Sesión de 60 min presencial', 'Antropometría completa', 'Plan nutricional detallado', 'Control mensual presencial'],
        price: '$20.000',
        popular: false,
    },
    {
        icon: '🌟',
        title: 'Mentoría 1 a 1',
        description: 'Programa intensivo de 8 semanas con acompañamiento personalizado para una transformación profunda de tus hábitos.',
        features: ['8 sesiones semanales individuales', 'Plan integral personalizado', 'Soporte diario por WhatsApp', 'Guías y materiales exclusivos', 'Acceso de por vida al material'],
        price: '$120.000',
        priceLabel: ' (8 semanas)',
        popular: false,
    },
]

function Services({ onSelect }) {
    return (
        <section id="servicios" className="services">
            <div className="container">
                <div className="fade-in">
                    <span className="section-tag">Servicios</span>
                    <h2 className="section-title">Encontrá el acompañamiento ideal para vos</h2>
                    <p className="section-subtitle">
                        Cada mujer es única. Elegí la modalidad que mejor se adapte a tu estilo de vida y objetivos.
                    </p>
                </div>
                <div className="services-grid">
                    {services.map((s, i) => (
                        <div key={i} className={`service-card glass-card fade-in ${s.popular ? 'popular' : ''}`} style={{ transitionDelay: `${i * 0.1}s` }}>
                            {s.popular && <div className="popular-badge">Más popular</div>}
                            <div className="service-icon">{s.icon}</div>
                            <h3>{s.title}</h3>
                            <p className="service-desc">{s.description}</p>
                            <ul className="service-features">
                                {s.features.map((f, j) => (
                                    <li key={j}>
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--sage)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                                        {f}
                                    </li>
                                ))}
                            </ul>
                            <div className="service-price">
                                <span className="price-amount">{s.price}</span>
                                {s.priceLabel && <span className="price-label">{s.priceLabel}</span>}
                            </div>
                            <button className="btn btn-primary service-cta" onClick={() => onSelect(s.title, s.price)}>
                                Contratar
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Services
