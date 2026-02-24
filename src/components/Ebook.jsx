import './Ebook.css'

const chapters = [
    { num: '01', title: 'Menopausia y sus etapas', desc: 'Entendé los cambios hormonales y sus efectos.' },
    { num: '02', title: 'Gestión Alimentaria', desc: 'Alimentación antiinflamatoria y macronutrientes estratégicos.' },
    { num: '03', title: 'Suplementación Inteligente', desc: 'Calcio, Vitamina D, Magnesio, Omega-3 y más.' },
    { num: '04', title: 'Sueño Reparador', desc: 'Estrategias nutricionales para dormir mejor.' },
    { num: '05', title: 'Recetas Antiinflamatorias', desc: 'Desayunos, comidas, snacks y bebidas funcionales.' },
    { num: '06', title: 'Rutina de Ejercicios 14 Días', desc: 'Fuerza, cardio y flexibilidad adaptada.' },
]

function Ebook({ onBuy }) {
    return (
        <section id="ebook" className="ebook">
            <div className="ebook-bg-shape"></div>
            <div className="container">
                <div className="ebook-wrapper">
                    <div className="ebook-visual fade-in-left">
                        <div className="ebook-book-container">
                            <img src="/ebook-cover.png" alt="E-book Nutre tu Cambio Hormonal" className="ebook-cover" />
                            <div className="ebook-glow"></div>
                        </div>
                    </div>
                    <div className="ebook-content fade-in-right">
                        <span className="section-tag">E-book</span>
                        <h2>Nutre tu <em>Cambio Hormonal</em></h2>
                        <p className="ebook-subtitle">
                            Tu Guía Integral para el Bienestar Hormonal y la Vitalidad.
                            Basada en ciencia, diseñada con amor para mujeres en premenopausia, menopausia y postmenopausia.
                        </p>
                        <div className="ebook-chapters">
                            {chapters.map(ch => (
                                <div key={ch.num} className="chapter-item">
                                    <span className="chapter-num">{ch.num}</span>
                                    <div>
                                        <span className="chapter-title">{ch.title}</span>
                                        <span className="chapter-desc">{ch.desc}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="ebook-cta-row">
                            <div className="ebook-price-block">
                                <span className="ebook-price">$9.990</span>
                                <span className="ebook-price-note">Acceso inmediato en PDF</span>
                            </div>
                            <button className="btn btn-gold" onClick={() => onBuy('E-book: Nutre tu Cambio Hormonal', '$9.990')}>
                                Compralo ahora
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Ebook
