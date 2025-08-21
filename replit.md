# Overview

Roots to Realities is a comprehensive web application that connects global users with authentic South African tribal villages through immersive virtual experiences and e-commerce. The platform enables users to explore traditional Zulu, Xhosa, Tswana, Sotho, Ndebele, and Venda communities through 360° virtual tours, purchase authentic South African traditional products (beadwork, blankets, biltong, rooibos tea), and access digital skills training modules designed for African rural development. The application aims to preserve and promote South African cultural heritage while empowering rural communities with sustainable economic opportunities through cultural tourism and direct market access.

## Recent Updates (August 2025)

**Major Content Localization to South Africa:**
- Completely rebuilt village database with 6 authentic South African tribal villages
- Updated all entrepreneurs to represent traditional South African artisans  
- Replaced products with authentic South African items (biltong, bobotie experiences, Zulu beadwork, Basotho blankets)
- Training modules now focus on Ubuntu business principles and South African rural development
- All content now authentically represents Zulu, Xhosa, Tswana, Sotho, Ndebele, and Venda cultures

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The client-side application is built with React 18 and TypeScript, utilizing a modern component-based architecture. The UI framework is based on shadcn/ui components with Radix UI primitives, providing accessible and consistent design patterns. Styling is handled through Tailwind CSS with a custom design system that includes cultural color palettes (terracotta, forest, amber, etc.) to reflect the application's rural heritage theme. The application uses Wouter for client-side routing and TanStack Query for state management and API communication.

## Backend Architecture
The server is built with Express.js and TypeScript, following a RESTful API design pattern. The application uses a modular approach with separate concerns for routing, authentication, data storage, and external service integrations. The server handles both API endpoints and serves the static frontend assets in production, with Vite providing development server capabilities and hot module replacement.

## Authentication System
Authentication is implemented using Replit's OpenID Connect (OIDC) system with Passport.js strategy. The system includes session management using PostgreSQL-backed session storage with automatic session expiration and secure cookie handling. User data is persisted with profile information including Stripe integration for subscription management.

## Database Layer
The application uses Drizzle ORM with PostgreSQL as the primary database, configured for Neon serverless deployment. The schema includes comprehensive models for users, villages, entrepreneurs, products, AI-generated stories, training modules, and user progress tracking. Database migrations are managed through Drizzle Kit with version control support.

## Payment Processing
Stripe integration is implemented for handling payments and subscriptions, with separate components for payment forms using Stripe Elements. The system supports both one-time purchases for products/experiences and recurring subscription models for premium features.

## AI Integration
OpenAI integration enables dynamic story generation for villages based on user interests and emotional responses. The AI system creates personalized cultural narratives that enhance the virtual exploration experience.

## Virtual Reality Features
The VR viewer component provides immersive 360° experiences using panoramic images, with interactive controls for rotation, zoom, and navigation between different village locations. The system supports both traditional viewing and VR-enabled devices.

# External Dependencies

## Core Services
- **Neon Database**: Serverless PostgreSQL hosting for primary data storage
- **Replit Authentication**: OIDC-based user authentication and session management
- **Stripe**: Payment processing for e-commerce transactions and subscription billing
- **OpenAI**: AI-powered content generation for personalized village stories

## Development and Infrastructure
- **Vite**: Build tool and development server with hot module replacement
- **Vercel/Node.js**: Production deployment and runtime environment
- **Replit**: Development environment integration with specialized plugins

## Frontend Libraries
- **Radix UI**: Accessible component primitives for complex UI interactions
- **Tailwind CSS**: Utility-first styling framework with custom design tokens
- **TanStack Query**: Server state management and API data fetching
- **React Hook Form**: Form handling with validation support

## Media and Assets
- **Unsplash**: Stock imagery for village photos and cultural content
- **Google Fonts**: Typography with Poppins and custom font families for cultural authenticity