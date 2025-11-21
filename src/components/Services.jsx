function Services() {
    const servicios = [
        {
            icono: (
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/>
                    <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/>
                    <path d="M4 22h16"/>
                    <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/>
                    <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/>
                    <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>
                </svg>
            ),
            titulo: "Organización de Eventos",
            descripcion: "Rugby, Hockey, Polo, Golf, MotoGP y más deportes de alto nivel"
        },
        {
            icono: (
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
                    <circle cx="9" cy="7" r="4"/>
                    <path d="M22 21v-2a4 4 0 0 0-3-3.87"/>
                    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                </svg>
            ),
            titulo: "Representación Comercial",
            descripcion: "Gestión comercial para clubes y asociaciones deportivas"
        },
        {
            icono: (
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <polygon points="23 7 16 12 23 17 23 7"/>
                    <rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>
                </svg>
            ),
            titulo: "Producción Audiovisual",
            descripcion: "Programas deportivos, cobertura y realización de eventos"
        },
        {
            icono: (
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="18" y1="20" x2="18" y2="10"/>
                    <line x1="12" y1="20" x2="12" y2="4"/>
                    <line x1="6" y1="20" x2="6" y2="14"/>
                </svg>
            ),
            titulo: "Consultoría Deportiva",
            descripcion: "Marketing y management deportivo especializado"
        }
    ];

    return (
        <section id="servicios" className="py-5">
            <div className="container">
                <h2 className="text-center mb-5">Nuestros Servicios</h2>
                <div className="row g-4">
                    {servicios.map((servicio, index) => (
                        <div key={index} className="col-md-6 col-lg-3">
                            <div className="card h-100 text-center service-card">
                                <div className="card-body">
                                    <div className="service-icon mb-3">
                                        {servicio.icono}
                                    </div>
                                    <h5 className="card-title">{servicio.titulo}</h5>
                                    <p className="card-text">{servicio.descripcion}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Services;
