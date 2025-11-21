# Configuración de EmailJS para el Formulario de Contacto

El formulario de contacto está configurado para enviar emails a **juanjo.narese@gmail.com** usando EmailJS.

## Pasos para configurar EmailJS:

### 1. Crear cuenta en EmailJS
- Ve a [https://www.emailjs.com/](https://www.emailjs.com/)
- Crea una cuenta gratuita (permite 200 emails/mes)

### 2. Conectar tu servicio de email
- En el dashboard, ve a "Email Services"
- Haz clic en "Add New Service"
- Selecciona Gmail (o el proveedor que prefieras)
- Conecta tu cuenta de Gmail
- Copia el **Service ID** que se genera

### 3. Crear una plantilla de email
- Ve a "Email Templates"
- Haz clic en "Create New Template"
- Usa esta plantilla:

```
Asunto: Nuevo contacto desde Agon Argentina Sports

De: {{from_name}}
Email: {{from_email}}
Teléfono: {{phone}}

Mensaje:
{{message}}

---
Este mensaje fue enviado desde el formulario de contacto de agonargentinasports.com
```

- En la configuración de la plantilla, asegúrate de que:
  - **To Email**: juanjo.narese@gmail.com
  - **From Name**: {{from_name}}
  - **Reply To**: {{reply_to}}
- Guarda y copia el **Template ID**

### 4. Obtener tu Public Key
- Ve a "Account" > "General"
- Copia tu **Public Key**

### 5. Actualizar el código
Abre el archivo `src/components/ContactForm.jsx` y reemplaza estas líneas (83-87):

```javascript
await emailjs.send(
    'YOUR_SERVICE_ID',      // Reemplaza con tu Service ID
    'YOUR_TEMPLATE_ID',     // Reemplaza con tu Template ID
    templateParams,
    'YOUR_PUBLIC_KEY'       // Reemplaza con tu Public Key
);
```

### 6. Probar el formulario
- Abre tu sitio en http://localhost:5176
- Llena el formulario de contacto
- Deberías recibir el email en juanjo.narese@gmail.com

## Notas importantes:
- La cuenta gratuita permite 200 emails al mes
- Los emails pueden tardar unos segundos en llegar
- Si no funciona, revisa la consola del navegador para ver errores
- Asegúrate de que el email de destino (juanjo.narese@gmail.com) esté correctamente configurado en la plantilla de EmailJS
