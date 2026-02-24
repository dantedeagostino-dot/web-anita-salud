import { useState } from 'react'
import './Testimonials.css'

const testimonials = [
    {
        name: 'María Laura',
        age: '48 años',
        text: 'Analia me cambió la vida. Después de meses de sofocos y malhumor, el plan nutricional que me hizo me devolvió la energía y la alegría. ¡Mi familia lo nota!',
        rating: 5,
    },
    {
        name: 'Carolina',
        age: '52 años',
        text: 'La mentoría 1 a 1 fue una inversión increíble. En 8 semanas aprendí a comer conscientemente, mejoré mi sueño y hasta bajé de peso sin restricciones absurdas.',
        rating: 5,
    },
    {
        name: 'Gabriela',
        age: '45 años',
        text: 'El e-book es una joya. Tengo toda la info que necesitaba en un solo lugar, con las recetas que uso todos los días. Analia explica todo con ciencia pero con mucho amor.',
        rating: 5,
    },
    {
        name: 'Silvina',
        age: '50 años',
        text: 'La membresía mensual es perfecta para mí. Tener a Analia disponible para consultas y recetas nuevas cada semana me mantiene motivada y en el camino correcto.',
        rating: 5,
    },
]

function Testimonials() {
    const [active, setActive] = useState(0)

    return (
        <section id="testimonios" className="testimonials">
            <div className="testimonials-bg-leaf"></div>
            <div className="container">
                <div className="fade-in">
                    <span className="section-tag">Testimonios</span>
                    <h2 className="section-title">Lo que dicen mis pacientes</h2>
                    <p className="section-subtitle">
                        Historias reales de mujeres que decidieron nutrir su cambio hormonal.
                    </p>
                </div>

                {/* Desktop grid */}
                <div className="testimonials-grid">
                    {testimonials.map((t, i) => (
                        <div key={i} className="testimonial-card glass-card fade-in" style={{ transitionDelay: `${i * 0.15}s` }}>
                            <div className="testimonial-stars">
                                {'⭐'.repeat(t.rating)}
                            </div>
                            <p className="testimonial-text">"{t.text}"</p>
                            <div className="testimonial-author">
                                <div className="author-avatar">{t.name[0]}</div>
                                <div>
                                    <span className="author-name">{t.name}</span>
                                    <span className="author-age">{t.age}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Mobile carousel indicator */}
                <div className="testimonial-dots">
                    {testimonials.map((_, i) => (
                        <button
                            key={i}
                            className={`dot ${active === i ? 'active' : ''}`}
                            onClick={() => setActive(i)}
                            aria-label={`Testimonio ${i + 1}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Testimonials
