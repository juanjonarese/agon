function Services() {
    const servicios = [
        {
            icono: "🏆",
            titulo: "Organización de Eventos",
            descripcion: "Rugby, Hockey, Polo, Golf, MotoGP y más deportes de alto nivel"
        },
        {
            icono: "🤝",
            titulo: "Representación Comercial",
            descripcion: "Gestión comercial para clubes y asociaciones deportivas"
        },
        {
            icono: "📺",
            titulo: "Producción Audiovisual",
            descripcion: "Programas deportivos, cobertura y realización de eventos"
        },
        {
            icono: "💼",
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
