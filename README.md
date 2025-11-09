# React + Vite + Tailwind Template

A modern, fast, and efficient template for building React applications with Vite and Tailwind CSS.

## Features

- ⚡️ **Vite** - Lightning fast build tool and dev server
- ⚛️ **React 18** - Latest React with modern features
- 🎨 **Tailwind CSS** - Utility-first CSS framework
- 🔥 **Hot Module Replacement (HMR)** - Instant updates during development

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm, yarn, or pnpm

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to the URL shown in the terminal (usually `http://localhost:5173`)

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
.
├── index.html          # HTML entry point
├── vite.config.js      # Vite configuration
├── tailwind.config.js  # Tailwind CSS configuration
├── postcss.config.js   # PostCSS configuration
├── package.json        # Dependencies and scripts
└── src/
    ├── main.jsx        # React entry point
    ├── App.jsx         # Main App component
    └── index.css       # Global styles with Tailwind directives
```

## Customization

- Edit `tailwind.config.js` to customize Tailwind theme
- Modify `src/App.jsx` to start building your application
- Add your components in the `src` directory

## License

MIT
