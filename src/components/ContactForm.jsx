import { useState } from 'react';
import emailjs from '@emailjs/browser';
import Swal from 'sweetalert2';

function ContactForm() {
    const [formData, setFormData] = useState({
        nombre: '',
        email: '',
        telefono: '',
        mensaje: ''
    });

    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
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

    const handleSubmit = async (e) => {
        e.preventDefault();

        const newErrors = validateForm();

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        setIsSubmitting(true);

        try {
            // Inicializar EmailJS con la Public Key
            emailjs.init('xWHvqTZTcP7p7fgPJ');

            // Configurar parámetros del template
            const templateParams = {
                from_name: formData.nombre,
                from_email: formData.email,
                phone: formData.telefono,
                message: formData.mensaje,
                to_email: 'juanjo.narese@gmail.com'
            };

            // Enviar email usando EmailJS
            await emailjs.send(
                'service_te6aasp',
                'template_7n8t26f',
                templateParams
            );

            // Limpiar formulario
            setFormData({
                nombre: '',
                email: '',
                telefono: '',
                mensaje: ''
            });

            // Mostrar SweetAlert de éxito
            Swal.fire({
                title: 'Consulta enviada con éxito',
                text: 'Nos pondremos en contacto contigo pronto',
                icon: 'success',
                confirmButtonText: 'Aceptar',
                confirmButtonColor: '#1e3a8a'
            });

        } catch (error) {
            console.error('Error completo:', error);
            console.error('Mensaje de error:', error.text || error.message);

            // Mostrar SweetAlert de error con más detalles
            Swal.fire({
                title: 'Error al enviar',
                text: `Hubo un problema: ${error.text || error.message || 'Error desconocido'}. Verifica la consola para más detalles.`,
                icon: 'error',
                confirmButtonText: 'Aceptar',
                confirmButtonColor: '#1e3a8a'
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section id="contacto" className="py-5">
            <div className="container">
                <h2 className="text-center mb-5">Contactános</h2>
                <div className="row justify-content-center">
                    <div className="col-lg-8">
                        <div className="card shadow">
                            <div className="card-body p-4">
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
                                        <button type="submit" className="btn btn-primary btn-lg px-5" disabled={isSubmitting}>
                                            {isSubmitting ? 'Enviando...' : 'Enviar Consulta'}
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default ContactForm;
