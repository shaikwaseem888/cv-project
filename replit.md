# CV Portfolio Application

## Overview

This is a full-stack web application for displaying professional CV/resume portfolios. The application features a modern, responsive design with a React frontend and Express backend, using PostgreSQL for data persistence. The system allows users to view professionally formatted CVs with sections for personal information, work experience, skills, education, and certifications.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **React with TypeScript**: Modern single-page application using functional components and hooks
- **Vite**: Fast build tool and development server with hot module replacement
- **Wouter**: Lightweight client-side routing solution
- **TanStack Query**: Data fetching, caching, and synchronization for API calls
- **shadcn/ui + Radix UI**: Comprehensive component library with accessible primitives
- **Tailwind CSS**: Utility-first styling with custom design system and CSS variables

### Backend Architecture
- **Express.js**: RESTful API server with TypeScript support
- **In-Memory Storage**: Current implementation uses a memory-based storage layer with sample data
- **RESTful API Design**: Standard HTTP methods for CV profile operations (GET, POST, PATCH, DELETE)
- **Request Logging**: Custom middleware for API request monitoring and debugging
- **Error Handling**: Centralized error handling with proper HTTP status codes

### Data Storage & Schema
- **Drizzle ORM**: Type-safe database operations with PostgreSQL dialect
- **PostgreSQL Schema**: Structured CV profile data with JSON fields for complex nested data
- **Zod Validation**: Runtime type checking and schema validation for API requests
- **Database Migration**: Managed through Drizzle Kit with migration files

### Key Design Patterns
- **Shared Schema**: Common TypeScript types and validation schemas between frontend and backend
- **Component Composition**: Modular CV sections (header, experience, skills, education, contact info)
- **Responsive Design**: Mobile-first approach with print-friendly styling
- **Type Safety**: End-to-end TypeScript with strict type checking
- **Path Aliases**: Clean import statements using @ prefix for better developer experience

### API Structure
- `GET /api/cv-profiles` - Retrieve all CV profiles
- `GET /api/cv-profiles/:id` - Retrieve specific CV profile
- `POST /api/cv-profiles` - Create new CV profile
- `PATCH /api/cv-profiles/:id` - Update existing CV profile
- `DELETE /api/cv-profiles/:id` - Delete CV profile

## External Dependencies

### Database & ORM
- **Neon Database**: Serverless PostgreSQL hosting (@neondatabase/serverless)
- **Drizzle ORM**: Type-safe database toolkit with PostgreSQL support
- **Drizzle Kit**: Database migration and introspection tool

### UI & Styling
- **Radix UI**: Comprehensive collection of accessible UI primitives
- **Tailwind CSS**: Utility-first CSS framework with PostCSS processing
- **Lucide React**: Modern icon library with consistent design
- **React Icons**: Additional icon sets including Font Awesome

### Development & Build Tools
- **Vite**: Fast build tool with React plugin and development server
- **TypeScript**: Static type checking with strict configuration
- **ESBuild**: Fast JavaScript bundler for production builds
- **TSX**: TypeScript execution environment for development

### Data Management
- **TanStack React Query**: Server state management and caching
- **React Hook Form**: Form handling with validation
- **Zod**: Schema validation and type inference
- **Date-fns**: Date manipulation and formatting utilities

### Deployment & Runtime
- **Express Session**: Session management with PostgreSQL store
- **Connect-pg-simple**: PostgreSQL session store adapter
- **Node.js**: Runtime environment with ES module support