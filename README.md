# Landing Page - Agon Argentina Sports

## 📋 Descripción
Landing page profesional para Agon Argentina Sports - Consultora de Marketing & Management Deportivo.

## 🛠️ Tecnologías Utilizadas
- React 18 (mediante CDN)
- Bootstrap 5.3
- JavaScript (ES6+)
- CSS3

## 📁 Estructura del Proyecto
```
proyecto/
│
├── index.html      # Archivo HTML principal
├── app.js          # Componentes React
├── styles.css      # Estilos personalizados
└── README.md       # Este archivo
```

## 🚀 Cómo Usar

### Opción 1: Abrir directamente en el navegador
1. Descargá todos los archivos en una carpeta
2. Abrí el archivo `index.html` con tu navegador
3. ¡Listo! La página debería funcionar

### Opción 2: Con un servidor local (recomendado)
```bash
# Si tenés Python instalado:
python -m http.server 8000

# O si tenés Node.js:
npx serve
```

Luego abrí tu navegador en `http://localhost:8000`

## 🎨 Personalización

### Cambiar colores
En el archivo `styles.css`, modificá las variables CSS:
```css
:root {
    --primary-blue: #1e3a8a;      /* Color azul principal */
    --secondary-blue: #0ea5e9;     /* Color azul secundario */
    --dark-blue: #0f172a;          /* Azul oscuro */
    --light-bg: #f8fafc;           /* Fondo claro */
}
```

### Agregar imágenes reales al carrusel
En el archivo `app.js`, buscá la función `Carousel` y modificá el array `eventos`:
```javascript
const eventos = [
    {
        titulo: "Tu título",
        descripcion: "Tu descripción",
        imagen: "ruta/a/tu/imagen.jpg"  // Agregá esta línea
    }
];
```

### Modificar el formulario
El formulario actualmente solo muestra los datos en la consola. Para conectarlo a un backend:

1. En `app.js`, buscá la función `handleSubmit`
2. Reemplazá el `console.log` con tu llamada a la API:

```javascript
const handleSubmit = async (e) => {
    e.preventDefault();
    
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
        setErrors(newErrors);
        return;
    }
    
    try {
        // Ejemplo con fetch
        const response = await fetch('TU_URL_DE_API', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData)
        });
        
        if (response.ok) {
            setSubmitStatus('success');
            setFormData({ nombre: '', email: '', telefono: '', mensaje: '' });
        }
    } catch (error) {
        console.error('Error:', error);
        setSubmitStatus('error');
    }
};
```

## 📱 Secciones de la Página

1. **Navbar**: Navegación fija con logo y enlaces
2. **Hero**: Presentación principal con llamados a la acción
3. **Carrusel**: Eventos destacados
4. **Servicios**: 4 servicios principales
5. **Nosotros**: Información sobre Gerardo Blanche
6. **Contacto**: Formulario de consulta
7. **Footer**: Información de copyright

## 🔧 Próximos Pasos Sugeridos

### Para producción:
1. **Migrar a Create React App** para mejor organización
2. **Agregar imágenes reales** de los eventos
3. **Conectar el formulario** a un backend (Node.js/Express)
4. **Agregar base de datos** para almacenar consultas
5. **Implementar validación en backend**
6. **Optimizar imágenes** para mejor rendimiento
7. **Agregar Google Analytics**
8. **Implementar SEO**: meta tags, sitemap, etc.

### Comando para crear proyecto React (alternativa profesional):
```bash
npx create-react-app agon-landing
cd agon-landing
npm install bootstrap
npm start
```

## 📞 Contacto de Referencia
**Agon Argentina Sports**
- Ubicación: Buenos Aires - Tucumán
- Email: info@agonargentinasports.com

## 📝 Notas del Desarrollo
- Se usaron CDNs para facilitar el inicio rápido
- El formulario incluye validación básica en frontend
- Diseño responsive para mobile, tablet y desktop
- Animaciones suaves con CSS
- Componentes React modulares para fácil mantenimiento

## 🎓 Conceptos de React Utilizados

Este proyecto usa varios conceptos importantes que viste en tu curso:

1. **Componentes Funcionales**: Cada sección es un componente
2. **Hooks**: `useState` para manejar el estado del formulario
3. **Props**: Pasamos datos entre componentes
4. **Event Handlers**: `onChange`, `onSubmit`
5. **Renderizado Condicional**: Mensajes de éxito/error
6. **Mapeo de arrays**: Para renderizar listas dinámicamente

¡Cualquier duda, preguntame! 🚀
