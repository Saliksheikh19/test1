# Gaming Leaderboard Platform

## Overview

This is a React-based gaming leaderboard and rewards platform that displays competitions across multiple gaming sites like Roobet, Packdraw, CSGOGem, and Chicken.gg. The application features a modern dark-themed UI for showcasing leaderboards, rewards, and promotional codes with a focus on gaming community engagement.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite as the build tool
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent, modern UI components
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Form Handling**: React Hook Form with Zod validation for type-safe form validation

### UI Component System
- **Component Library**: Comprehensive shadcn/ui implementation with custom dark theme
- **Design System**: New York style variant with neutral base colors and CSS variables for theming
- **Typography**: Multiple font families including Architects Daughter, DM Sans, Fira Code, and Geist Mono
- **Responsive Design**: Mobile-first approach with custom breakpoints and mobile detection hooks

### Backend Architecture
- **Server**: Express.js with TypeScript for REST API endpoints
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Session Management**: PostgreSQL session store with connect-pg-simple
- **Development**: Hot module replacement and development middleware with Vite integration

### Data Layer
- **ORM**: Drizzle ORM with PostgreSQL dialect for database schema management
- **Schema**: User management system with username/password authentication
- **Validation**: Zod schemas for runtime type validation and API contract enforcement
- **Storage Interface**: Abstracted storage layer with in-memory implementation for development

### Development Environment
- **Build System**: Vite for fast development and optimized production builds
- **TypeScript**: Strict mode enabled with path mapping for clean imports
- **Code Quality**: ESBuild for production bundling with external packages optimization
- **Hot Reload**: Vite HMR integration with Express server for development

## External Dependencies

### Database & Hosting
- **Neon Database**: Serverless PostgreSQL database for production data storage
- **Database Migrations**: Drizzle Kit for schema migrations and database management

### UI & Styling
- **Radix UI**: Comprehensive set of low-level UI primitives for accessibility and behavior
- **Tailwind CSS**: Utility-first CSS framework with custom configuration
- **Lucide React**: Icon library for consistent iconography
- **Class Variance Authority**: Type-safe component variant management

### Development Tools
- **Replit Integration**: Development environment integration with runtime error overlay
- **PostCSS**: CSS processing with Tailwind and Autoprefixer plugins
- **Date-fns**: Date manipulation and formatting library

### Gaming Platform Integration
- **Static Data**: Hardcoded gaming site information for Roobet, Packdraw, CSGOGem, and Chicken.gg
- **Promotional System**: Referral codes and claim links for various gaming platforms
- **Leaderboard Data**: Prize pools, winner counts, and competition descriptions