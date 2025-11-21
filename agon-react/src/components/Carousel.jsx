function Carousel() {
  const eventos = [
    {
      titulo: "Rugby - Argentina XV vs Toulon",
      descripcion: "Organización y realización general del evento",
      imagen:
        "https://images.unsplash.com/photo-1529663297269-6d349ec39b57?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cnVnYnl8ZW58MHwwfDB8fHww",
    },
    {
      titulo: "Hockey - Las Leonas vs Estados Unidos",
      descripcion: "Evento internacional en Tucumán",
      imagen: "https://www.ole.com.ar/2025/08/01/TI6OhZfnT_720x0__1.jpg",
    },
    {
      titulo: "Polo - 100 Años Tucumán Polo Club",
      descripcion: "Con la visita de Adolfo Cambiaso",
      imagen:
        "https://media.lv12.com.ar/p/cfbdc4928760abef376872fc5413db3e/adjuntos/261/imagenes/000/253/0000253247/1200x675/smart/resize_1493413597jpg.jpg",
    },
    {
      titulo: "MotoGP - Experiencia Ducati",
      descripcion: "Evento exclusivo para fanáticos del motociclismo",
      imagen:
        "https://images.unsplash.com/photo-1514760263916-4ac83991b2e6?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      titulo: "Golf - Torneos a Beneficio",
      descripcion: "Fundación Unión Argentina de Rugby",
      imagen:
        "https://plus.unsplash.com/premium_photo-1679710943658-1565004c00ac?q=80&w=1172&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
  ];

  return (
    <section className="py-5 bg-light">
      <div className="container">
        <h2 className="text-center mb-5">Eventos Realizados</h2>
        <div
          id="eventosCarousel"
          className="carousel slide"
          data-bs-ride="carousel"
        >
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
              <div
                key={index}
                className={`carousel-item ${index === 0 ? "active" : ""}`}
              >
                {evento.imagen ? (
                  <img
                    src={evento.imagen}
                    alt={evento.titulo}
                    className="d-block w-100 carousel-image"
                  />
                ) : (
                  <div className="carousel-image-placeholder">
                    <i className="bi bi-trophy-fill display-1"></i>
                  </div>
                )}
                <div className="carousel-caption d-block">
                  <h3>{evento.titulo}</h3>
                  <p>{evento.descripcion}</p>
                </div>
              </div>
            ))}
          </div>
          <button
            className="carousel-control-prev"
            type="button"
            data-bs-target="#eventosCarousel"
            data-bs-slide="prev"
          >
            <span className="carousel-control-prev-icon"></span>
          </button>
          <button
            className="carousel-control-next"
            type="button"
            data-bs-target="#eventosCarousel"
            data-bs-slide="next"
          >
            <span className="carousel-control-next-icon"></span>
          </button>
        </div>
      </div>
    </section>
  );
}

export default Carousel;
