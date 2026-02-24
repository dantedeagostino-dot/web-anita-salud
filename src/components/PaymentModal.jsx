import { useState } from 'react'
import './PaymentModal.css'

function PaymentModal({ service, price, onClose }) {
    const [step, setStep] = useState('form') // form | processing | success
    const [form, setForm] = useState({
        cardNumber: '',
        expiry: '',
        cvv: '',
        name: '',
        dni: '',
    })

    const formatCard = (v) => {
        const digits = v.replace(/\D/g, '').slice(0, 16)
        return digits.replace(/(\d{4})(?=\d)/g, '$1 ')
    }

    const formatExpiry = (v) => {
        const digits = v.replace(/\D/g, '').slice(0, 4)
        if (digits.length > 2) return digits.slice(0, 2) + '/' + digits.slice(2)
        return digits
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        setStep('processing')
        setTimeout(() => setStep('success'), 2000)
    }

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
                <button className="modal-close" onClick={onClose}>✕</button>

                {/* Header */}
                <div className="modal-header">
                    <div className="mp-logos">
                        <svg width="32" height="32" viewBox="0 0 32 32" fill="var(--mp-blue)">
                            <circle cx="16" cy="16" r="16" fill="var(--mp-blue)" opacity="0.1" />
                            <text x="16" y="21" textAnchor="middle" fill="var(--mp-blue)" fontSize="14" fontWeight="700">MP</text>
                        </svg>
                        <span className="mp-title">MercadoPago</span>
                    </div>
                    <div className="modal-service">
                        <span className="modal-service-name">{service}</span>
                        <span className="modal-service-price">{price}</span>
                    </div>
                </div>

                {step === 'form' && (
                    <form className="mp-form" onSubmit={handleSubmit}>
                        <div className="mp-form-group">
                            <label>Número de tarjeta</label>
                            <input
                                type="text"
                                placeholder="1234 5678 9012 3456"
                                value={form.cardNumber}
                                onChange={e => setForm({ ...form, cardNumber: formatCard(e.target.value) })}
                                required
                            />
                            <div className="card-icons">
                                <span className="card-brand">VISA</span>
                                <span className="card-brand">MC</span>
                                <span className="card-brand">AMEX</span>
                            </div>
                        </div>

                        <div className="mp-form-row">
                            <div className="mp-form-group">
                                <label>Vencimiento</label>
                                <input
                                    type="text"
                                    placeholder="MM/AA"
                                    value={form.expiry}
                                    onChange={e => setForm({ ...form, expiry: formatExpiry(e.target.value) })}
                                    required
                                />
                            </div>
                            <div className="mp-form-group">
                                <label>CVV</label>
                                <input
                                    type="text"
                                    placeholder="123"
                                    maxLength={4}
                                    value={form.cvv}
                                    onChange={e => setForm({ ...form, cvv: e.target.value.replace(/\D/g, '') })}
                                    required
                                />
                            </div>
                        </div>

                        <div className="mp-form-group">
                            <label>Nombre del titular</label>
                            <input
                                type="text"
                                placeholder="Ej: MARIA LOPEZ"
                                value={form.name}
                                onChange={e => setForm({ ...form, name: e.target.value.toUpperCase() })}
                                required
                            />
                        </div>

                        <div className="mp-form-group">
                            <label>DNI del titular</label>
                            <input
                                type="text"
                                placeholder="12345678"
                                value={form.dni}
                                onChange={e => setForm({ ...form, dni: e.target.value.replace(/\D/g, '').slice(0, 8) })}
                                required
                            />
                        </div>

                        <button type="submit" className="btn btn-mp">
                            Pagar {price}
                        </button>

                        <div className="mp-security">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--sage)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0110 0v4" /></svg>
                            <span>Pago seguro con encriptación SSL — Simulación de demostración</span>
                        </div>
                    </form>
                )}

                {step === 'processing' && (
                    <div className="mp-processing">
                        <div className="spinner"></div>
                        <p>Procesando tu pago...</p>
                    </div>
                )}

                {step === 'success' && (
                    <div className="mp-success">
                        <div className="success-checkmark">✓</div>
                        <h3>¡Pago aprobado!</h3>
                        <p>Tu compra de <strong>{service}</strong> fue exitosa.</p>
                        <p className="success-note">📧 Recibirás un email con los detalles.</p>
                        <p className="success-demo">⚠️ Esta es una simulación de demostración</p>
                        <button className="btn btn-primary" onClick={onClose}>Cerrar</button>
                    </div>
                )}
            </div>
        </div>
    )
}

export default PaymentModal
