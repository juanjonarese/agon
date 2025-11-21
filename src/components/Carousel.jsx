import eventoImagen from '../asset/markus-spiske-WUehAgqO5hE-unsplash.jpg';

function Carousel() {
    const eventos = [
        {
            titulo: "Rugby - Argentina XV vs Toulon",
            descripcion: "Organización y realización general del evento",
            imagen: eventoImagen
        },
        {
            titulo: "Hockey - Las Leonas vs Estados Unidos",
            descripcion: "Evento internacional en Tucumán",
            imagen: eventoImagen
        },
        {
            titulo: "Polo - 100 Años Tucumán Polo Club",
            descripcion: "Con la visita de Adolfo Cambiaso",
            imagen: eventoImagen
        },
        {
            titulo: "MotoGP - Experiencia Ducati",
            descripcion: "Evento exclusivo para fanáticos del motociclismo",
            imagen: eventoImagen
        },
        {
            titulo: "Golf - Torneos a Beneficio",
            descripcion: "Fundación Unión Argentina de Rugby",
            imagen: eventoImagen
        }
    ];

    return (
        <section className="py-5 bg-light">
            <div className="container">
                <h2 className="text-center mb-5">Eventos Realizados</h2>
                <div id="eventosCarousel" className="carousel slide" data-bs-ride="carousel">
                    <div className="carousel-indicators">
                        {eventos.map((_, index) => (
                            <button
                                key={index}
                                type="button"
                                data-bs-target="#eventosCarousel"
                                data-bs-slide-to={index}
                                className={index === 0 ? "active" : ""}
                            ></button>
                        ))}
                    </div>
                    <div className="carousel-inner">
                        {eventos.map((evento, index) => (
                            <div key={index} className={`carousel-item ${index === 0 ? "active" : ""}`}>
                                <img
                                    src={evento.imagen}
                                    className="d-block w-100 carousel-image"
                                    alt={evento.titulo}
                                />
                                <div className="carousel-caption-overlay">
                                    <div className="carousel-caption">
                                        <h3>{evento.titulo}</h3>
                                        <p>{evento.descripcion}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <button className="carousel-control-prev" type="button" data-bs-target="#eventosCarousel" data-bs-slide="prev">
                        <span className="carousel-control-prev-icon"></span>
                    </button>
                    <button className="carousel-control-next" type="button" data-bs-target="#eventosCarousel" data-bs-slide="next">
                        <span className="carousel-control-next-icon"></span>
                    </button>
                </div>
            </div>
        </section>
    );
}

export default Carousel;
