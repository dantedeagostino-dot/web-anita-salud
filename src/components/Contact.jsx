import { useState } from 'react'
import './Contact.css'

function Contact() {
    const [formState, setFormState] = useState({ name: '', email: '', message: '' })
    const [submitted, setSubmitted] = useState(false)

    const handleSubmit = (e) => {
        e.preventDefault()
        setSubmitted(true)
        setTimeout(() => setSubmitted(false), 4000)
        setFormState({ name: '', email: '', message: '' })
    }

    return (
        <section id="contacto" className="contact">
            <div className="container">
                <div className="fade-in">
                    <span className="section-tag">Contacto</span>
                    <h2 className="section-title">Empezá tu transformación hoy</h2>
                    <p className="section-subtitle">
                        Escribime y te respondo a la brevedad. ¡Tu bienestar es mi prioridad!
                    </p>
                </div>
                <div className="contact-wrapper">
                    <div className="contact-info fade-in-left">
                        <div className="info-card glass-card">
                            <div className="info-item">
                                <span className="info-icon">📍</span>
                                <div>
                                    <span className="info-label">Ubicación</span>
                                    <span className="info-value">Buenos Aires, Argentina</span>
                                </div>
                            </div>
                            <div className="info-item">
                                <span className="info-icon">📧</span>
                                <div>
                                    <span className="info-label">Email</span>
                                    <span className="info-value">contacto@arnutricion.com</span>
                                </div>
                            </div>
                            <div className="info-item">
                                <span className="info-icon">📱</span>
                                <div>
                                    <span className="info-label">WhatsApp</span>
                                    <span className="info-value">+54 11 XXXX-XXXX</span>
                                </div>
                            </div>
                            <div className="info-item">
                                <span className="info-icon">🕐</span>
                                <div>
                                    <span className="info-label">Horarios</span>
                                    <span className="info-value">Lun a Vie 9:00 - 18:00</span>
                                </div>
                            </div>
                        </div>
                        <div className="social-links">
                            <a href="#" className="social-link" aria-label="Instagram">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" /></svg>
                            </a>
                            <a href="#" className="social-link" aria-label="Facebook">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385h-3.047v-3.47h3.047v-2.642c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953h-1.514c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385c5.737-.9 10.125-5.864 10.125-11.854z" /></svg>
                            </a>
                            <a href="#" className="social-link" aria-label="LinkedIn">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667h-3.554v-11.452h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zm-15.11-13.019c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019h-3.564v-11.452h3.564v11.452zm17.338-20.452h-21.338c-.985 0-1.782.797-1.782 1.782v20.452c0 .984.797 1.782 1.782 1.782h21.338c.984 0 1.782-.798 1.782-1.782v-20.452c-.001-.985-.798-1.782-1.782-1.782z" /></svg>
                            </a>
                        </div>
                    </div>
                    <form className="contact-form glass-card fade-in-right" onSubmit={handleSubmit}>
                        {submitted ? (
                            <div className="form-success">
                                <div className="success-icon">✅</div>
                                <h3>¡Mensaje enviado!</h3>
                                <p>Te respondo a la brevedad. ¡Gracias por escribirme!</p>
                            </div>
                        ) : (
                            <>
                                <div className="form-group">
                                    <label htmlFor="name">Tu nombre</label>
                                    <input
                                        type="text"
                                        id="name"
                                        value={formState.name}
                                        onChange={e => setFormState({ ...formState, name: e.target.value })}
                                        placeholder="Ej: María"
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="email">Tu email</label>
                                    <input
                                        type="email"
                                        id="email"
                                        value={formState.email}
                                        onChange={e => setFormState({ ...formState, email: e.target.value })}
                                        placeholder="tu@email.com"
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="message">Tu mensaje</label>
                                    <textarea
                                        id="message"
                                        rows={5}
                                        value={formState.message}
                                        onChange={e => setFormState({ ...formState, message: e.target.value })}
                                        placeholder="Contame en qué puedo ayudarte..."
                                        required
                                    />
                                </div>
                                <button type="submit" className="btn btn-primary form-submit">
                                    Enviar mensaje
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" /></svg>
                                </button>
                            </>
                        )}
                    </form>
                </div>
            </div>
        </section>
    )
}

export default Contact
