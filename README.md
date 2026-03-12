# Full workflow test 2

A production-ready HTML, CSS, and JavaScript project with modern development tooling and best practices.

## Description

This is a clean, minimal but functional web application built with vanilla HTML, CSS, and JavaScript. The project includes proper linting, formatting, and build configurations for professional development.

## Features

- 🚀 Modern vanilla JavaScript (ES6+)
- 🎨 Clean CSS architecture
- 📦 Production build system
- 🔍 ESLint for JavaScript linting
- 💅 Stylelint for CSS linting
- ✨ Prettier for code formatting
- 🔄 Live reload for development

## Project Structure

```
.
├── src/
│   ├── index.html          # Main HTML file
│   ├── css/
│   │   ├── styles.css      # Main stylesheet
│   │   └── reset.css       # CSS reset
│   ├── js/
│   │   ├── main.js         # Main JavaScript file
│   │   └── utils.js        # Utility functions
│   └── assets/
│       └── images/         # Image files
├── .eslintrc.json          # ESLint configuration
├── .stylelintrc.json       # Stylelint configuration
├── .prettierrc             # Prettier configuration
├── .gitignore              # Git ignore rules
├── package.json            # Project dependencies and scripts
└── README.md               # This file
```

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone or download this project
2. Install dependencies:

```bash
npm install
```

### Development

Start the development server with live reload:

```bash
npm run dev
```

The application will be available at `http://localhost:8080` (or the next available port).

Alternatively, use a simple static server:

```bash
npm start
```

### Building for Production

Create an optimized production build:

```bash
npm run build
```

This will create a `dist/` folder with minified CSS and JavaScript files.

### Code Quality

Run linting:

```bash
npm run lint
```

Format code:

```bash
npm run format
```

## Scripts

- `npm start` - Start a static server
- `npm run dev` - Start development server with live reload
- `npm run build` - Build for production
- `npm run lint` - Run all linters
- `npm run lint:js` - Lint JavaScript files
- `npm run lint:css` - Lint CSS files
- `npm run format` - Format all files with Prettier

## Browser Support

This project supports all modern browsers:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT
