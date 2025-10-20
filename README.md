# React Template - Argon Dashboard Material-UI

A modern, elegant React dashboard template built with Material-UI, featuring the Argon Dashboard design system. This template provides a clean and professional starting point for building admin dashboards and data-driven applications with beautiful gradients and smooth animations.

## Features

- **Material-UI** - Comprehensive React component library
- **Argon Design System** - Beautiful gradients and modern UI patterns
- **React 18** - Latest React with modern features
- **TypeScript** - Type safety out of the box
- **Vite** - Lightning-fast HMR and optimized builds
- **React Router** - Client-side routing
- **Chart.js** - Beautiful data visualizations
- **Responsive Design** - Works on all devices

## Tech Stack

- React 18.2.0
- Material-UI 7.3.4
- Vite 5.2.0
- TypeScript 5.9.3
- React Router DOM 6.30.1
- Chart.js 4.5.1
- React Chartjs 2 5.3.0

## Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

## Project Structure

```
react-template-argon-dashboard-material-ui/
├── src/
│   ├── components/
│   │   ├── ArgonBox.tsx
│   │   ├── ArgonButton.tsx
│   │   ├── ArgonTypography.tsx
│   │   ├── StatisticsCard.tsx
│   │   ├── MiniStatisticsCard.tsx
│   │   ├── DashboardLayout.tsx
│   │   └── Navbar.tsx
│   ├── pages/
│   │   ├── Dashboard.tsx
│   │   ├── Tables.tsx
│   │   ├── Billing.tsx
│   │   └── Profile.tsx
│   ├── theme.ts
│   ├── App.tsx
│   └── main.tsx
├── public/
├── index.html
├── vite.config.ts
└── package.json
```

## Key Features

### Argon Design System

The template uses the Argon Dashboard design system with:
- Beautiful gradient backgrounds
- Smooth hover animations
- Modern card designs
- Professional color palette (primary: #5e72e4)

### Custom Components

- **ArgonBox** - Flexible container component
- **ArgonButton** - Styled button with gradient support
- **ArgonTypography** - Typography component with custom styling
- **StatisticsCard** - Card component for displaying statistics
- **MiniStatisticsCard** - Compact statistics card

### Pages

- **Dashboard** - Overview with statistics and charts
- **Tables** - Data table examples
- **Billing** - Billing information page
- **Profile** - User profile page

## Deployment

This template is configured for GitHub Pages deployment.

1. Update the `base` path in `vite.config.ts` to match your repository name
2. Update the `basename` in `src/App.tsx` router configuration
3. Push to GitHub and enable GitHub Pages in repository settings

## Customization

### Theme Colors

Edit `src/theme.ts` to customize the color palette:

```typescript
palette: {
  primary: {
    main: '#5e72e4', // Argon primary blue
    light: '#7889e8',
    dark: '#4150c0',
  },
  // ... other colors
}
```

### Components

All Argon components are located in `src/components/` and can be customized to match your needs.

## License

MIT

## Contributing

Contributions, issues, and feature requests are welcome!
