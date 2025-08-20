# Overview

This is a CraftJS-based website builder application that allows users to create websites through a visual drag-and-drop interface. The application features a comprehensive editor with draggable elements, multi-page support, and JSON-based export/import functionality. Built with React, TypeScript, and modern web technologies, it provides an intuitive way to build websites without coding.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture

**React + TypeScript + Vite Setup**: The frontend uses React 18 with TypeScript for type safety and Vite for fast development and building. The application follows a modular component structure with clear separation of concerns.

**CraftJS Integration**: CraftJS serves as the core drag-and-drop editor framework, enabling users to visually build pages by dragging elements from a sidebar onto a canvas. The system includes custom draggable elements (Container, Text, Button, Image) with configurable properties.

**State Management**: Zustand is used for lightweight state management, specifically for handling multi-page functionality. The pages store manages page creation, switching, and persistence to localStorage.

**UI Component System**: shadcn/ui components built on Radix UI primitives provide a consistent design system. The application uses Tailwind CSS for styling with CSS variables for theming support.

**Layout Structure**: The editor follows a three-panel layout:
- Left sidebar for draggable elements and element properties
- Main canvas area for visual editing with zoom and grid support
- Top header for page management, save/load actions, and preview functionality

## Backend Architecture

**Express.js Server**: A minimal Express server handles static file serving and API endpoints. The server is configured for both development (with Vite middleware) and production builds.

**Memory Storage**: Currently implements in-memory storage for user data with an interface-based design that allows easy migration to persistent storage solutions.

**Development Setup**: The server integrates with Vite's development server for hot module replacement and includes request logging middleware for API debugging.

## Data Storage Solutions

**Client-Side Persistence**: Pages and editor state are stored in browser localStorage for immediate persistence without requiring server communication.

**Database Schema**: Drizzle ORM is configured with PostgreSQL schema definitions, including user management tables and page schema structures. The schema includes support for storing serialized CraftJS JSON data.

**Future Database Integration**: The system is prepared for Neon Database integration with connection strings and migration support through Drizzle Kit.

## External Dependencies

**UI Libraries**: 
- @craftjs/core for drag-and-drop editor functionality
- @radix-ui components for accessible UI primitives
- @tanstack/react-query for server state management
- Tailwind CSS for utility-first styling

**Development Tools**:
- Vite for build tooling and development server
- TypeScript for type checking
- ESBuild for server-side bundling

**Database & ORM**:
- Drizzle ORM for type-safe database operations
- @neondatabase/serverless for PostgreSQL connectivity
- Drizzle Kit for schema migrations

**Form & Validation**:
- React Hook Form with @hookform/resolvers
- Zod for schema validation
- drizzle-zod for seamless ORM/validation integration

**Routing & Navigation**:
- Wouter for lightweight client-side routing

**Utilities**:
- date-fns for date manipulation
- clsx and class-variance-authority for conditional styling
- Lucide React for icon components