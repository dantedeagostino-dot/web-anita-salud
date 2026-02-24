import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import Ebook from './components/Ebook'
import About from './components/About'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'
import PaymentModal from './components/PaymentModal'
import WhatsAppButton from './components/WhatsAppButton'

function App() {
    const [paymentModal, setPaymentModal] = useState({ open: false, service: '', price: '' })

    const openPayment = (service, price) => setPaymentModal({ open: true, service, price })
    const closePayment = () => setPaymentModal({ open: false, service: '', price: '' })

    /* Scroll-triggered animations */
    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible')
                }
            })
        }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' })

        document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right').forEach(el => {
            observer.observe(el)
        })

        return () => observer.disconnect()
    }, [])

    return (
        <>
            <Navbar />
            <Hero />
            <Services onSelect={openPayment} />
            <Ebook onBuy={openPayment} />
            <About />
            <Testimonials />
            <Contact />
            <Footer />
            <WhatsAppButton />
            {paymentModal.open && (
                <PaymentModal
                    service={paymentModal.service}
                    price={paymentModal.price}
                    onClose={closePayment}
                />
            )}
        </>
    )
}

export default App
