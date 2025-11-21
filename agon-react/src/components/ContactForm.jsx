import { useState } from 'react';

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
                                    <p>Buenos Aires - Tucumán<br />Argentina</p>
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

export default ContactForm;
