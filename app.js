const { useState } = React;

// Componente principal
function LandingPage() {
    return (
        <div className="landing-page">
            <Navbar />
            <Hero />
            <Carousel />
            <Services />
            <About />
            <ContactForm />
            <Footer />
        </div>
    );
}

// Navbar
function Navbar() {
    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-primary fixed-top">
            <div className="container">
                <a className="navbar-brand fw-bold" href="#inicio">
                    <span className="fs-4">AGON</span>
                    <br />
                    <small className="fs-6">ARGENTINA SPORTS</small>
                </a>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav ms-auto">
                        <li className="nav-item">
                            <a className="nav-link" href="#inicio">Inicio</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="#servicios">Servicios</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="#nosotros">Nosotros</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="#contacto">Contacto</a>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
}

// Hero Section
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

// Carrusel de imágenes
function Carousel() {
    const eventos = [
        {
            titulo: "Rugby - Argentina XV vs Toulon",
            descripcion: "Organización y realización general del evento"
        },
        {
            titulo: "Hockey - Las Leonas vs Estados Unidos",
            descripcion: "Evento internacional en Tucumán"
        },
        {
            titulo: "Polo - 100 Años Tucumán Polo Club",
            descripcion: "Con la visita de Adolfo Cambiaso"
        },
        {
            titulo: "MotoGP - Experiencia Ducati",
            descripcion: "Evento exclusivo para fanáticos del motociclismo"
        },
        {
            titulo: "Golf - Torneos a Beneficio",
            descripcion: "Fundación Unión Argentina de Rugby"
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
                                <div className="carousel-content">
                                    <div className="carousel-image-placeholder">
                                        <i className="bi bi-trophy-fill display-1"></i>
                                    </div>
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

// Servicios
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

// Sección Nosotros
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

// Formulario de contacto
function ContactForm() {
    const [formData, setFormData] = useState({
        nombre: '',
        email: '',
        telefono: '',
        mensaje: ''
    });

    const [errors, setErrors] = useState({});
    const [submitStatus, setSubmitStatus] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
        // Limpiar error del campo cuando el usuario empiece a escribir
        if (errors[name]) {
            setErrors({
                ...errors,
                [name]: ''
            });
        }
    };

    const validateForm = () => {
        const newErrors = {};
        
        if (!formData.nombre.trim()) {
            newErrors.nombre = 'El nombre es requerido';
        }
        
        if (!formData.email.trim()) {
            newErrors.email = 'El email es requerido';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'El email no es válido';
        }
        
        if (!formData.telefono.trim()) {
            newErrors.telefono = 'El teléfono es requerido';
        }
        
        if (!formData.mensaje.trim()) {
            newErrors.mensaje = 'El mensaje es requerido';
        }
        
        return newErrors;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        const newErrors = validateForm();
        
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }
        
        // Aquí irían las llamadas a tu API
        console.log('Datos del formulario:', formData);
        
        setSubmitStatus('success');
        setFormData({
            nombre: '',
            email: '',
            telefono: '',
            mensaje: ''
        });
        
        setTimeout(() => {
            setSubmitStatus('');
        }, 5000);
    };

    return (
        <section id="contacto" className="py-5">
            <div className="container">
                <h2 className="text-center mb-5">Contactános</h2>
                <div className="row justify-content-center">
                    <div className="col-lg-8">
                        <div className="card shadow">
                            <div className="card-body p-4">
                                {submitStatus === 'success' && (
                                    <div className="alert alert-success" role="alert">
                                        ¡Mensaje enviado con éxito! Nos pondremos en contacto pronto.
                                    </div>
                                )}
                                
                                <form onSubmit={handleSubmit}>
                                    <div className="row">
                                        <div className="col-md-6 mb-3">
                                            <label htmlFor="nombre" className="form-label">
                                                Nombre Completo *
                                            </label>
                                            <input
                                                type="text"
                                                className={`form-control ${errors.nombre ? 'is-invalid' : ''}`}
                                                id="nombre"
                                                name="nombre"
                                                value={formData.nombre}
                                                onChange={handleChange}
                                            />
                                            {errors.nombre && (
                                                <div className="invalid-feedback">{errors.nombre}</div>
                                            )}
                                        </div>
                                        
                                        <div className="col-md-6 mb-3">
                                            <label htmlFor="email" className="form-label">
                                                Email *
                                            </label>
                                            <input
                                                type="email"
                                                className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                                                id="email"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                            />
                                            {errors.email && (
                                                <div className="invalid-feedback">{errors.email}</div>
                                            )}
                                        </div>
                                    </div>
                                    
                                    <div className="mb-3">
                                        <label htmlFor="telefono" className="form-label">
                                            Teléfono *
                                        </label>
                                        <input
                                            type="tel"
                                            className={`form-control ${errors.telefono ? 'is-invalid' : ''}`}
                                            id="telefono"
                                            name="telefono"
                                            value={formData.telefono}
                                            onChange={handleChange}
                                        />
                                        {errors.telefono && (
                                            <div className="invalid-feedback">{errors.telefono}</div>
                                        )}
                                    </div>
                                    
                                    <div className="mb-3">
                                        <label htmlFor="mensaje" className="form-label">
                                            Mensaje *
                                        </label>
                                        <textarea
                                            className={`form-control ${errors.mensaje ? 'is-invalid' : ''}`}
                                            id="mensaje"
                                            name="mensaje"
                                            rows="5"
                                            value={formData.mensaje}
                                            onChange={handleChange}
                                        ></textarea>
                                        {errors.mensaje && (
                                            <div className="invalid-feedback">{errors.mensaje}</div>
                                        )}
                                    </div>
                                    
                                    <div className="text-center">
                                        <button type="submit" className="btn btn-primary btn-lg px-5">
                                            Enviar Consulta
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                        
                        <div className="row mt-4">
                            <div className="col-md-6">
                                <div className="text-center p-3">
                                    <h5>📍 Ubicación</h5>
                                    <p>Buenos Aires - Tucumán<br/>Argentina</p>
                                </div>
                            </div>
                            <div className="col-md-6">
                                <div className="text-center p-3">
                                    <h5>📧 Email</h5>
                                    <p>info@agonargentinasports.com</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

// Footer
function Footer() {
    return (
        <footer className="bg-dark text-white py-4">
            <div className="container">
                <div className="row">
                    <div className="col-md-6">
                        <h5>AGON ARGENTINA SPORTS</h5>
                        <p className="small">Marketing & Management Deportivo</p>
                    </div>
                    <div className="col-md-6 text-md-end">
                        <p className="small mb-0">
                            © 2024 Agon Argentina Sports. Todos los derechos reservados.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}

// Renderizar la aplicación
ReactDOM.render(<LandingPage />, document.getElementById('root'));
