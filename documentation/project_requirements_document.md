# Project Requirements Document (PRD) for Social Metrics Hub

## 1. Project Overview
Social Metrics Hub is a web-based dashboard that allows users to sign up, sign in, and view aggregated social media metrics in one place. The core problem it solves is scattered analytics: instead of logging into multiple social media platforms to check engagement, reach, or follower counts, users can see all key numbers in a single, customizable interface. Initially, the app will use mock data for demonstration, with a clear path to replace it with live data from external social media APIs and a real database.

We’re building this dashboard to streamline how individuals and small businesses monitor their online presence. Success means users can securely create accounts, log in without friction, and immediately see accurate metric summaries presented as charts, tables, and cards. Key objectives include a smooth authentication flow, fast page loads, clear data visualizations, and a modular codebase that makes future feature additions—like new social platforms or real-time updates—straightforward.

## 2. In-Scope vs. Out-of-Scope

**In-Scope (Version 1.0)**
- User authentication: sign-up and sign-in pages with form validation and error messages.
- Dashboard page displaying social metric widgets using static `data.json`.
- Next.js App Router for page routing and API routes for auth logic.
- Global and theme CSS for basic styling and responsive layout.
- Modular folder structure: `dashboard`, `sign-in`, `sign-up`, `api/auth`, `layout.tsx`.
- Local JSON file serving as mock data source.

**Out-of-Scope (Later Phases)**
- Integration with external social media APIs (e.g., Twitter, Facebook, Instagram) for live data.
- Production database setup and data persistence (e.g., PostgreSQL, MongoDB).
- Payment or subscription features.
- Real-time updates via WebSockets or server-sent events.
- Third-party OAuth providers or multi-factor authentication.
- Advanced analytics like sentiment analysis or AI-driven insights.

## 3. User Flow
A new visitor lands on the homepage and is prompted to either sign up or sign in. When they click “Sign Up,” they’re taken to `/app/sign-up`, where they fill out a basic registration form (email, password). Client-side validation checks for valid email format and password strength. On submission, the form sends a POST request to the Next.js API route at `/app/api/auth/signup`. If successful, the user is redirected to the dashboard; if there are errors (e.g., email already in use), a descriptive message appears.

Returning users click “Sign In” and go to `/app/sign-in`. They enter credentials, and the form POSTS to `/app/api/auth/signin`. Upon successful authentication, the system sets a session cookie or token and redirects them to `/app/dashboard`. The dashboard page fetches mock metric data from `data.json` via an API route or client-side fetch. The user sees a layout with a sidebar (for navigation) and a main area showing metric widgets—charts, tables, summary cards. Users can view all metrics at a glance and log out from a header action.

## 4. Core Features
- **Authentication Module**: Sign-up and sign-in forms; client-side validation; server-side session/token management.
- **Dashboard Page**: Renders multiple metric widgets (charts, tables, cards) based on JSON data.
- **API Routes**: Next.js serverless functions under `/app/api/auth` to handle registration and login requests.
- **Mock Data Layer**: `data.json` file serving development data; easy to swap for real APIs later.
- **Layout Component**: Centralized header, footer, and sidebar navigation shared across pages.
- **Responsive Styling**: Global CSS and theme files ensuring mobile to desktop compatibility.

## 5. Tech Stack & Tools
- **Frontend Framework**: Next.js (App Router) using React for UI components.
- **Styling**: Plain CSS (`globals.css`, `theme.css`), extendable to a CSS framework (e.g., Tailwind).
- **Backend**: Next.js API Routes (Node.js) for authentication and data-fetch endpoints.
- **Data Store (Mock)**: Local `data.json`; future scope for databases like PostgreSQL or MongoDB.
- **Deployment**: Vercel or similar serverless platform supporting Next.js.
- **IDE & Plugins**: VS Code with TypeScript extensions and linting tools (ESLint, Prettier).

## 6. Non-Functional Requirements
- **Performance**: Initial page load under 2 seconds on broadband; dashboard interactions under 200ms.
- **Security**: Passwords hashed (bcrypt recommended); HTTPS for all requests; CSRF protection on forms.
- **Usability**: WCAG AA accessibility standards; semantic HTML and keyboard navigation support.
- **Responsiveness**: Fully functional on mobile (320px width) up to large screens (1920px).
- **Maintainability**: Clear folder structure; reusable React components; documented API contracts.

## 7. Constraints & Assumptions
- **Next.js Version**: Assumes App Router available (Next.js 13+).
- **No Real Database**: Version 1 relies solely on `data.json`; database integration deferred.
- **Authentication State**: Session or token stored in HTTP-only cookie; no SSR token refresh needed initially.
- **External API Availability**: Live social media API integration is not yet required.
- **Deployment Environment**: Serverless platform that supports Node.js API routes and static asset hosting.

## 8. Known Issues & Potential Pitfalls
- **Mock Data Limitations**: Relying on `data.json` won’t reveal live API latency or rate-limit issues. Mitigation: build a mock API server with latency simulation.
- **API Rate Limits (Future)**: When external APIs are added, request quotas may be hit. Mitigation: implement caching (e.g., Redis) and backoff strategies.
- **Authentication Edge Cases**: Without proper CSRF protection, forms could be vulnerable. Mitigation: use built-in Next.js middleware or libraries like `csrf`.
- **Routing Conflicts**: Next.js file-based routing may clash if duplicate folder names occur. Mitigation: maintain strict naming conventions.
- **CSS Scalability**: Global CSS can become unwieldy. Mitigation: consider CSS modules or utility-first frameworks for future.

---

This document serves as the single source of truth for the AI to generate subsequent technical specs: Tech Stack Document, Frontend Guidelines, Backend Structure, App Flow, and more. Every detail is spelled out to avoid ambiguity and ensure smooth development.