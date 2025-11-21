function Hero() {
    return (
        <section id="inicio" className="hero-section">
            <div className="container">
                <div className="row align-items-center min-vh-100">
                    <div className="col-lg-6">
                        <h1 className="display-3 fw-bold text-white mb-4">
                            Marketing & Management Deportivo
                        </h1>
                        <p className="lead text-white mb-4">
                            Consultora especializada en la organización de eventos deportivos
                            y representación comercial de clubes y asociaciones.
                        </p>
                        <div className="d-flex gap-3">
                            <a href="#contacto" className="btn btn-light btn-lg">
                                Contactános
                            </a>
                            <a href="#servicios" className="btn btn-outline-light btn-lg">
                                Nuestros Servicios
                            </a>
                        </div>
                    </div>
                    <div className="col-lg-6 text-center">
                        <div className="hero-logo">
                            <div className="logo-box">
                                <h2 className="text-white display-1 mb-0">AGON</h2>
                                <p className="text-white fs-4 mb-0">ARGENTINA SPORTS</p>
                                <p className="text-white-50 small">BUENOS AIRES - TUCUMÁN</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Hero;
