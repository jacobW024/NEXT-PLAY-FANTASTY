# Overview

"NEXT PLAY" is a full-stack, AI-powered fantasy football prediction platform designed to provide premium analytics and predictions. Its primary purpose is to help users win championships in their fantasy leagues. Key capabilities include AI-driven player predictions, real-time analytics, watchlist functionality, and a subscription-based model. The platform is built with a React frontend and Express backend, integrating authentication, database management, and payment processing. The business vision is to become a leading resource for fantasy sports enthusiasts, offering unparalleled insights and a competitive edge.

## Recent Changes (January 2025)
- MAJOR ARCHITECTURE OVERHAUL: Hardened for production scale
- Security: Added helmet, CORS, rate limiting, CSRF protection, secure cookies
- Sessions: Redis for production, memory store for development (no more brittle Postgres sessions)
- Payments: Stripe-only for MVP (removed PayPal complexity)
- Data: SportsData.io only (removed unreliable ESPN API)
- AI Predictions: Renamed "confidence" to "aiScore" (not calibrated until Brier scoring implemented)
- Background Jobs: BullMQ with Redis for nightly predictions and data updates
- Observability: Added Sentry integration for error tracking
- Platform 100% deployment-ready with nextplayfantasyai.com domain configured
- User preference: ONLY ONE "Start Free Trial" button (avoid pushy multiple CTAs)
- BETA LAUNCH PREP (January 2025): Complete color theme consistency, NFL countdown timer, pricing standardization ($15 Silver, $20 Gold), business email integration (nextplayfantasyai@gmail.com)

### Latest Critical Fixes (January 2025)
- DEPLOYMENT READY: Complete Stripe payment integration with checkout sessions and webhooks
- MOBILE AUTH FIXED: Ultra-compact form fields (h-8) with dynamic viewport height and safe area padding
- COLOR THEME: Changed from teal to blue across all components per user preference
- STRIPE INTEGRATION: Full payment processing with subscription management and webhook handling
- PRODUCTION APIS: All data sources verified working (OpenAI, SportsData.io, NFL data)
- DEPLOYMENT CONFIGURED: Ready for Replit Autoscale deployment with all secrets properly configured
- AUTH FLOW FIXED: Login/signup now redirect to /home, subscribe page redirects to auth when not logged in
- API ENDPOINTS FIXED: Added /api/auth/signup, /api/auth/login, /api/auth/user to match frontend calls

## Latest UI/UX Overhaul (January 2025)
- COMPLETE FONT STANDARDIZATION: Georgia font implemented across ALL pages and components
- COMPREHENSIVE BUTTON STYLING: Gold and teal borders added to all buttons with enhanced hover effects
- MOBILE OPTIMIZATION: Full iOS and Android compatibility with safe area support
- LOGIN PAGE FIX: Resolved button overlapping issues with proper spacing
- TAGLINE ENHANCEMENT: Made "Real-time AI predictions..." bold and well-spaced for readability
- COLOR SCHEME CLEANUP: Removed ALL red/green/blue colors from badges and buttons (user preference)
- CHAMPIONSHIP THEME COMPLETE: Bronze=white, Silver=dark grey, Gold=championship gold across all components
- STREAMING INTEGRATION: YouTube/Twitch buttons standardized with clean white styling
- NFL COUNTDOWN TIMER: Live countdown to September 4, 2025 kickoff with real-time updates
- DRAFT ASSISTANT ENHANCED: 90-second timer, VALUE/REACH analysis, position indicators

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend
The frontend is built with React 18 and TypeScript, utilizing Vite for fast development and bundling. Tailwind CSS provides a professional teal, gold, and black color scheme. `shadcn/ui` components based on Radix UI ensure UI consistency. Client-side routing is handled by Wouter, while TanStack Query manages server state and caching. React Hook Form with Zod is used for form validation. The UI emphasizes a championship-focused theme with immersive imagery and an integrated header. Mobile optimization includes iOS safe areas, fluid typography, and touch-friendly targets.

## Backend
The backend is an Express.js server developed with TypeScript, featuring a RESTful API design. It uses session-based authentication with PostgreSQL for session storage. A modular storage layer handles database operations, and robust error handling middleware provides structured responses. Request logging is implemented for monitoring.

## Database
PostgreSQL is the primary database, hosted serverlessly on Neon. Drizzle ORM ensures type-safe database operations and schema management. The schema includes tables for users (with subscription and Stripe integration), predictions, user watchlists, and sessions.

## Authentication
A custom local authentication system manages user login with username/email and password, secured by `scrypt` hashing. Passport.js with a local strategy is used for authentication flows. Session management is handled by `connect-pg-simple` for PostgreSQL-backed sessions. Role-based access controls and subscription tier enforcement are implemented.

## Subscription & Payment
Stripe-only payment processing for MVP reliability, supporting three-tier model: Bronze (Free), Silver ($15/mo), Gold ($20/mo). PayPal removed to reduce complexity. Feature gating controls AI access and data freshness. Automated subscription management with secure webhook handling.

## AI & Real-time Features
OpenAI's GPT-4o powers predictions and analysis across the platform. AI predictions use "aiScore" (1-100) rather than statistical confidence until calibrated with Brier scoring. Background jobs via BullMQ handle nightly prediction generation. Data freshness tiered: Gold (30s), Silver (5min), Bronze (static).

## Content & Design
Assets are managed for optimized image loading. Custom fonts (Orbitron for headings, Inter for body) are integrated. The platform features an integrated header, AI chat sidebar, and championship-themed imagery. UX optimizations include a simplified navigation, sticky mobile CTAs, and a trust bar. SEO enhancements include sitemap, robots.txt, unique page titles, and OpenGraph images.

## Development Practices
TypeScript is used throughout the full stack for type safety. ESM modules are utilized, and development includes hot reloading via Vite. Production builds are optimized with code splitting. Environment-based configuration supports different deployment stages.

# External Dependencies

- **Stripe**: Payment gateway for subscription management.
- **OpenAI API**: Powers AI predictions and analysis (GPT-4).
- **SportsData.io API**: Provides real-time NFL statistics (standings, red zone, game stats, teams).
- **The Odds API**: Supplies real-time betting odds.
- **ESPN API**: Provides NFL scoreboard, team information, standings, and news.
- **PostgreSQL**: Primary database (hosted on Neon).
- **YouTube Live, Twitch**: Integrated for streaming content.
- **PayPal SDK**: Integrated for payment processing.