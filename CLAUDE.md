# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a landing page for **Agon Argentina Sports**, a sports marketing and management consultancy. The project is a single-page application built with React via CDN (no build system), using Bootstrap 5 for styling, and designed to be deployed as static HTML.

**Key Business Context:**
- Client: Gerardo Blanche, Sports Marketing Consultant
- Focus: Event organization (Rugby, Hockey, Polo, Golf, MotoGP)
- Target audience: Sports clubs, associations, and event organizers
- Markets: Buenos Aires and Tucumán, Argentina

## Technology Stack

- **React 18** - Loaded via CDN (UMD build)
- **Bootstrap 5.3** - For responsive layout and components
- **Babel Standalone** - For JSX transpilation in-browser
- **Vanilla CSS** - Custom styles with CSS variables
- **No build process** - Runs directly in browser

## Development Commands

### Running the Application

Since this is a static site with no build process, you have two options:

**Option 1: Direct file opening**
```bash
# Simply open index.html in a browser
start index.html  # Windows
```

**Option 2: Local server (recommended for development)**
```bash
# Using Python (if installed)
python -m http.server 8000

# Using Node.js (if installed)
npx serve

# Then open http://localhost:8000
```

### No Build/Lint/Test Commands
This project has no package.json, no build step, no linting, and no tests configured.

## Code Architecture

### File Structure
- `index.html` - Entry point, loads React/Bootstrap via CDN, mounts to `#root`
- `app.js` - All React components (transpiled by Babel in-browser)
- `styles.css` - Custom styling with CSS variables for theming

### Component Hierarchy (app.js)

```
LandingPage (root)
├── Navbar (fixed-top navigation)
├── Hero (full-height intro section)
├── Carousel (events showcase)
├── Services (4-column service cards)
├── About (Gerardo Blanche bio + achievements)
├── ContactForm (stateful form with validation)
└── Footer (copyright info)
```

### React Patterns Used

**State Management:**
- Only `ContactForm` uses state (via `useState`)
- Form data: `{ nombre, email, telefono, mensaje }`
- Validation errors object
- Submit status tracking

**No Router:**
- Single page with anchor-based navigation (`#inicio`, `#servicios`, etc.)
- Smooth scroll enabled via CSS

**No API Integration:**
- Contact form currently logs to console (app.js:307)
- Ready to integrate with backend by replacing `handleSubmit` function

### Styling System

**CSS Variables (styles.css:2-7):**
```css
--primary-blue: #1e3a8a
--secondary-blue: #0ea5e9
--dark-blue: #0f172a
--light-bg: #f8fafc
```

**Key Patterns:**
- Gradient backgrounds using primary/secondary blue
- Card hover effects with transform/shadow
- Responsive breakpoints at 768px
- Smooth scroll behavior enabled globally

## Key Implementation Details

### Contact Form Validation (app.js:272-294)
- Client-side only validation
- Email regex: `/\S+@\S+\.\S+/`
- All fields required
- Errors cleared on input change
- Success message auto-dismisses after 5 seconds

### Events Carousel (app.js:92-113)
- 5 hardcoded events
- Uses Bootstrap carousel with indicators
- Placeholder icons instead of images
- To add real images: modify `eventos` array and add `imagen` property

### Services Section (app.js:160-181)
- 4 static services with emoji icons
- Event organization, commercial representation, audiovisual production, consulting

## Common Modifications

### Adding Backend Integration
Replace the `handleSubmit` function in ContactForm (app.js:296-320) with:
```javascript
const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
        setErrors(newErrors);
        return;
    }

    try {
        const response = await fetch('YOUR_API_ENDPOINT', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData)
        });

        if (response.ok) {
            setSubmitStatus('success');
            setFormData({ nombre: '', email: '', telefono: '', mensaje: '' });
        }
    } catch (error) {
        setSubmitStatus('error');
    }
};
```

### Adding Real Event Images
In app.js:92-113, add `imagen` property to each event object:
```javascript
const eventos = [
    {
        titulo: "Rugby - Argentina XV vs Toulon",
        descripcion: "Organización y realización general del evento",
        imagen: "path/to/image.jpg"  // Add this
    }
];
```

Then update the carousel item rendering to use `<img>` instead of placeholder.

### Changing Brand Colors
Modify CSS variables in styles.css:2-7, and all gradients/colors update automatically.

## Deployment Notes

This is a static site with no dependencies to install. To deploy:

1. Upload all 3 files (index.html, app.js, styles.css) to any static host
2. No build step required
3. Works on: GitHub Pages, Netlify, Vercel, AWS S3, etc.

## Migration Path to Production Setup

The README.md suggests migrating to Create React App for a more robust setup. If doing this:

1. Create new React app: `npx create-react-app agon-landing`
2. Install Bootstrap: `npm install bootstrap`
3. Split app.js into separate component files
4. Move from CDN React to npm packages
5. Add proper routing if needed
6. Set up API integration
7. Add testing framework
