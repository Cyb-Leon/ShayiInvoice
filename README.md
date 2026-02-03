# ShayiInvoice

A stunning Three.js frontend prototype for the South African Invoice API. Features an immersive 3D animated background, glassmorphism UI design, and a modular architecture for developer readability.

![ShayiInvoice Preview](https://via.placeholder.com/800x400/0a0a0f/00d4aa?text=ShayiInvoice)

## Features

- **Immersive 3D Background**: Animated particles, floating geometric shapes, and dynamic lighting using Three.js
- **Glassmorphism UI**: Modern frosted glass design with smooth animations
- **South African Focus**: Built specifically for SA businesses with ZAR currency, VAT support, and local payment methods
- **Modular Architecture**: Clean separation of concerns for easy maintenance and extension
- **Dark/Light Theme**: Toggle between themes with smooth transitions
- **Responsive Design**: Works on desktop and mobile devices
- **Real-time API Integration**: Full CRUD operations with the Invoice API backend

## Tech Stack

- **Three.js** - 3D graphics and WebGL rendering
- **GSAP** - Smooth UI animations
- **Vite** - Fast development server and build tool
- **Vanilla JavaScript** - No framework dependencies, pure ES modules

## Project Structure

```
ShayiInvoice/
├── index.html              # Main HTML entry point
├── package.json            # Dependencies and scripts
├── vite.config.js          # Vite configuration
├── README.md               # This file
└── src/
    ├── main.js             # Application entry point
    ├── styles/
    │   └── main.css        # Global styles and design system
    ├── three/              # Three.js 3D visualization
    │   ├── index.js        # Three.js main module
    │   ├── scene.js        # Scene setup
    │   ├── camera.js       # Camera management
    │   ├── renderer.js     # WebGL renderer
    │   ├── lights.js       # Lighting setup
    │   ├── animations.js   # Animation loop
    │   └── objects/        # 3D objects
    │       ├── particles.js    # Particle system
    │       └── shapes.js       # Floating shapes
    ├── api/                # API client modules
    │   ├── index.js        # API exports
    │   ├── client.js       # Base HTTP client
    │   ├── companies.js    # Companies API
    │   ├── clients.js      # Clients API
    │   ├── invoices.js     # Invoices API
    │   └── payments.js     # Payments API
    ├── ui/                 # UI components
    │   ├── index.js        # UI exports
    │   └── components/
    │       ├── toast.js    # Toast notifications
    │       ├── modal.js    # Modal dialogs
    │       ├── forms.js    # Form templates
    │       └── cards.js    # Card templates
    └── utils/
        └── helpers.js      # Utility functions
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Invoice API backend running on port 8080

### Installation

1. Navigate to the ShayiInvoice directory:
```bash
cd ShayiInvoice
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser to `http://localhost:3000`

### Running with the Backend

Make sure the Spring Boot Invoice API is running on port 8080:

```bash
# In the invoice-api root directory
mvn spring-boot:run
```

The Vite dev server proxies `/api` requests to `http://localhost:8080`.

## Build for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

## Design System

### Color Palette

| Color | Hex | Usage |
|-------|-----|-------|
| Primary Accent | `#00d4aa` | Teal - Primary actions, highlights |
| Secondary Accent | `#7c3aed` | Purple - Secondary elements |
| Tertiary Accent | `#f59e0b` | Gold/Orange - Warnings, attention |
| Success | `#10b981` | Green - Success states |
| Error | `#ef4444` | Red - Error states |
| Background | `#0a0a0f` | Dark mode background |

### Typography

- **Display Font**: Space Grotesk - Used for headings and brand
- **Body Font**: Inter - Used for body text and UI elements

### Glass Effect

The glassmorphism effect is achieved with:
```css
background: rgba(255, 255, 255, 0.05);
backdrop-filter: blur(20px);
border: 1px solid rgba(255, 255, 255, 0.1);
```

## Module Documentation

### Three.js Modules

- **scene.js**: Creates and configures the Three.js scene with fog
- **camera.js**: Perspective camera with smooth movement
- **renderer.js**: WebGL renderer with optimal settings
- **lights.js**: Ambient, directional, and colored point lights
- **particles.js**: Atmospheric particle system
- **shapes.js**: Floating geometric shapes (icosahedrons, octahedrons, torus knots)
- **animations.js**: Main animation loop coordination

### API Modules

All API modules follow a consistent pattern:
```javascript
// Example: Creating a company
import { companiesApi } from './api/index.js';

const company = await companiesApi.createCompany({
  name: 'My Company',
  email: 'info@mycompany.co.za',
  // ...
});
```

### UI Components

- **Toast**: `toast.success('Message')`, `toast.error('Message')`, etc.
- **Modal**: `openModal({ title, content, onSubmit })`
- **Forms**: Pre-built form templates for companies, clients, invoices, payments
- **Cards**: Card templates for displaying data

## Customization

### Adding New 3D Objects

1. Create a new file in `src/three/objects/`
2. Export creation and animation functions
3. Import and add to scene in `src/three/index.js`

### Adding New API Endpoints

1. Create or update a file in `src/api/`
2. Use the base `api` client from `client.js`
3. Export from `src/api/index.js`

### Adding New UI Components

1. Create a new file in `src/ui/components/`
2. Export from `src/ui/index.js`
3. Use in `main.js` or other modules

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

Requires WebGL 2.0 support for Three.js visualization.

## Performance Tips

- The particle count can be reduced in `particles.js` for lower-end devices
- Reduce shape complexity in `shapes.js` if needed
- The animation loop automatically adjusts for device pixel ratio

## License

MIT License - See the main project LICENSE file.

---

**ShayiInvoice** - Beautiful invoicing for South African businesses 🇿🇦
