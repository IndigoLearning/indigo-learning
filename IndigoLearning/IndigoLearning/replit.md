# Math Facts Learning Application

## Overview

This is a full-stack web application designed to help students practice math facts across different grade levels (Pre-K through 12th grade). The application provides an interactive learning experience with various math topics including addition, subtraction, multiplication, division, fractions, decimals, geometry, and algebra. Students can select their grade level, choose a topic, and practice problems in an engaging interface that tracks their progress, accuracy, and streaks.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **Routing**: Wouter for lightweight client-side routing with pages for Home, Grade Selection, Topic Selection, and Practice Session
- **State Management**: React Query (@tanstack/react-query) for server state management and caching
- **UI Components**: Shadcn/ui component library built on Radix UI primitives with Tailwind CSS for styling
- **Styling**: Tailwind CSS with custom CSS variables for theming, using a warm color palette with blue primary, yellow secondary, and green accent colors

### Backend Architecture
- **Server**: Express.js with TypeScript running on Node.js
- **API Design**: RESTful API with endpoints for practice sessions (`/api/practice-sessions`) and math problems (`/api/math-problems`)
- **Data Storage**: In-memory storage implementation with interfaces designed for easy migration to persistent storage
- **Error Handling**: Centralized error handling middleware with proper HTTP status codes
- **Development**: Hot module replacement and development middleware integration with Vite

### Data Storage Solutions
- **Current Implementation**: Memory-based storage using Maps for users, practice sessions, and math problems
- **Database Schema**: Drizzle ORM schema definitions prepared for PostgreSQL with tables for users, practice sessions, and math problems
- **Migration Ready**: Drizzle configuration set up for future database integration with migration support

### Authentication and Authorization
- **Current State**: Basic user schema defined but authentication not yet implemented
- **Prepared Structure**: User table with username/password fields ready for authentication implementation
- **Session Management**: Practice sessions can be associated with users via userId field

### Key Features and Business Logic
- **Grade-Based Learning**: Content and difficulty automatically adjust based on selected grade level (Pre-K through 12th grade)
- **Topic Variety**: Eight different math topics with grade-appropriate problems
- **Progress Tracking**: Real-time tracking of correct answers, streaks, accuracy, and time spent
- **Problem Generation**: Dynamic math problem generation based on grade level and topic
- **Interactive UI**: Immediate feedback, celebration animations, and progress visualization
- **Responsive Design**: Mobile-first design with proper breakpoints and touch-friendly interfaces

## External Dependencies

### Core Framework Dependencies
- **React Ecosystem**: React 18, React DOM, React Query for state management
- **TypeScript**: Full TypeScript support across frontend and backend
- **Vite**: Modern build tool with hot module replacement and development server
- **Express.js**: Backend web framework with middleware support

### Database and ORM
- **Drizzle ORM**: Type-safe ORM with PostgreSQL dialect configuration
- **Neon Database**: Serverless PostgreSQL provider (@neondatabase/serverless)
- **Connection Pooling**: PostgreSQL session store (connect-pg-simple) ready for implementation

### UI and Styling
- **Tailwind CSS**: Utility-first CSS framework with custom design system
- **Radix UI**: Comprehensive set of low-level UI primitives for accessibility
- **Lucide React**: Icon library for consistent iconography
- **Class Variance Authority**: Utility for creating variant-based component APIs

### Development and Build Tools
- **ESBuild**: Fast JavaScript bundler for production builds
- **PostCSS**: CSS processing with Autoprefixer
- **TSX**: TypeScript execution for development server
- **Replit Plugins**: Development tools for Replit environment integration

### Utility Libraries
- **Zod**: Schema validation library integrated with Drizzle
- **Date-fns**: Date utility library for time calculations
- **Nanoid**: Secure URL-friendly unique ID generator
- **CLSX**: Utility for constructing className strings conditionally