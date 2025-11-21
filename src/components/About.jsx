function About() {
    return (
        <section id="nosotros" className="py-5 bg-light">
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-lg-6">
                        <h2 className="mb-4">Sobre Nosotros</h2>
                        <p className="lead">
                            <strong>Gerardo Blanche</strong> - Licenciado en Marketing
                        </p>
                        <p>
                            Socio Director de Agon Argentina Sports, con amplia trayectoria en el
                            deporte tanto como ex deportista amateur y profesional de rugby.
                        </p>
                        <ul className="list-unstyled">
                            <li className="mb-2">✓ Coordinador Sub Comisión de Marketing - CGCE Tucumán</li>
                            <li className="mb-2">✓ Director Ejecutivo - Asociación de Marketing del NOA</li>
                            <li className="mb-2">✓ Ex Deportista Profesional - País Vasco, Rugby</li>
                        </ul>
                    </div>
                    <div className="col-lg-6">
                        <div className="bg-primary text-white p-5 rounded">
                            <h3 className="mb-4">Trabajos Destacados</h3>
                            <ul className="list-unstyled">
                                <li className="mb-2">• Agente Comercial - Los Tarcos Rugby Club</li>
                                <li className="mb-2">• Agente Comercial - Unión de Rugby de Tucumán</li>
                                <li className="mb-2">• Agente Comercial - Asociación de Hockey de Tucumán</li>
                                <li className="mb-2">• Producción - Programas televisivos deportivos</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default About;
