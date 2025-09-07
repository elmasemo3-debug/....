# Carpenter Website - Ernad Tralješić

## Overview

Beautiful carpenter website showcasing kitchen services by Ernad Tralješić. Features modern design with smooth animations, comprehensive kitchen gallery, transparent pricing for mat and high gloss finishes, and professional contact system. Built for GitHub deployment compatibility.

## User Preferences

- Preferred communication style: Simple, everyday language
- Owner: Ernad Tralješić (professional carpenter)
- Focus: Kitchen design and manufacturing
- Languages: Serbian/Bosnian interface

## Recent Changes

- **September 7, 2025**: Complete website development
  - Created beautiful homepage with hero section and animations
  - Built kitchen gallery with category filtering
  - Implemented pricing system (mat/high gloss finishes per meter)
  - Added professional contact form and information
  - Deployed smooth animations throughout the site

## Project Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for client-side navigation
- **State Management**: React Query for server state
- **Styling**: Tailwind CSS with custom carpenter theme
- **UI Components**: Radix UI primitives with custom styling
- **Animations**: Custom CSS animations with utility classes

### Backend Architecture
- **Server Framework**: Express.js with Vite integration
- **API Design**: RESTful endpoints for kitchen types, gallery, and contact
- **Request Handling**: JSON middleware with proper error handling
- **Port Configuration**: Backend on 3000, Frontend on 5000

### Data Layer
- **Storage**: In-memory storage with mock data
- **Data Models**: Kitchen types, gallery images, contact forms
- **Validation**: Zod schemas for type safety and form validation

### Key Features
- **Kitchen Types**: Modern, Classic, Rustic, Luxury with pricing
- **Gallery**: Categorized images with filtering capabilities
- **Pricing**: Transparent per-meter pricing for different finishes
- **Contact**: Professional contact form with validation
- **Animations**: Smooth fade-in, scale, and hover effects

### Deployment Strategy
- **Platform**: GitHub compatible (zip download and extract)
- **Build Process**: No complex build requirements
- **Startup**: Simple `node server/index.js` command
- **Static Assets**: Self-contained with placeholder images

## External Dependencies

### Core Framework Dependencies
- **React/React-DOM**: Frontend framework and rendering
- **Express**: Backend server framework
- **Vite**: Development server and build tool
- **TypeScript**: Type safety and development experience

### UI and Styling
- **Tailwind CSS**: Utility-first CSS framework
- **Radix UI**: Accessible component primitives
- **Lucide React**: Icon library
- **Class Variance Authority**: Component variant management

### Data and Forms
- **React Hook Form**: Form state management
- **Zod**: Schema validation and type inference
- **React Query**: Server state management and caching

### Development Tools
- **PostCSS**: CSS processing
- **Autoprefixer**: CSS vendor prefixing
- **Wouter**: Lightweight routing

## Running the Application

Start the application with:
```bash
node server/index.js
```

This starts both backend (port 3000) and frontend (port 5000) servers with Vite integration for development.