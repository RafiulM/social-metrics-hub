# Frontend Guideline Document

This document describes the frontend setup, architecture, design approach, and tools used in the **social-metrics-hub** project. It’s written in everyday language so that anyone—developers or non-technical stakeholders—can understand how the frontend is built, styled, and maintained.

## 1. Frontend Architecture

### 1.1 Framework and Libraries
- **Next.js (App Router):** We use Next.js as our core framework. Its file-based routing (in `/app`) makes it easy to map folders to URL paths, handle server-side rendering (SSR), static site generation (SSG), and API endpoints—all in one codebase.
- **React:** Under the hood, Next.js uses React for building reusable UI components.
- **API Routes:** Located in `/app/api`, these serverless functions handle authentication (e.g., login/signup) and will later fetch social media metrics.

### 1.2 Scalability and Maintainability
- **Modular Folder Structure:** Each feature lives in its own folder (e.g., `/app/dashboard`, `/app/sign-in`, `/app/sign-up`), so new pages or sections can be added without clutter.
- **File-Based Routing:** Simplifies adding or renaming pages—just create or move files, and Next.js handles the routes automatically.
- **Shared Layouts:** A top-level `layout.tsx` holds common UI (header, navigation, footer). Updates made once here propagate everywhere.

### 1.3 Performance
- **SSR & SSG:** Next.js renders pages on the server or at build time, delivering HTML that’s ready to view—this speeds up the initial load and improves SEO.
- **Code Splitting:** By default, Next.js splits code per page, so users only download what they need.
- **Image & Asset Optimization:** The built-in `<Image>` component and automatic optimization ensure images are served in modern formats and appropriate sizes.

## 2. Design Principles

### 2.1 Usability
- **Clear Flows:** Authentication pages guide new or returning users step by step (sign-up ➔ sign-in ➔ dashboard).
- **Consistent Feedback:** Forms show inline error messages on invalid input or failed API calls.

### 2.2 Accessibility
- **Semantic HTML:** Use `<header>`, `<nav>`, `<main>`, `<form>`, and appropriate ARIA roles to help screen readers.
- **Keyboard Navigation:** Ensure all interactive elements (buttons, links, form fields) can be reached and operated via keyboard.
- **Color Contrast:** Text and background combinations meet WCAG AA standards.

### 2.3 Responsiveness
- **Fluid Layouts & Breakpoints:** Define breakpoints for mobile, tablet, and desktop. Components adapt their layout (e.g., grid to stacked) automatically.
- **Flexible Units:** Use relative units (%, rem, vh/vw) instead of fixed pixels where possible.

## 3. Styling and Theming

### 3.1 Styling Approach
- **CSS Modules & Global CSS:** We have a global stylesheet (`globals.css`) and component-level CSS modules (e.g., `Button.module.css`) for local scope.
- **Utility-First Extensions:** We use a small set of utility classes in `theme.css` to speed up common patterns (spacing, typography).

### 3.2 Theming
- **CSS Variables:** Defined in `theme.css` under the `:root` selector for colors, font sizes, and spacing. Components reference these variables to keep the look consistent.

### 3.3 Visual Style
- **Flat & Modern Design:** Clean surfaces, minimal shadows, crisp edges.
- **Subtle Glassmorphism Accents:** Occasional use of semi-transparent panels with backdrop blur on the dashboard cards to give depth without heavy shadows.

### 3.4 Color Palette
- Primary Blue: `#1A73E8`  
- Secondary Green: `#34A853`  
- Accent Yellow: `#FBBC05`  
- Danger Red: `#EA4335`  
- Neutral Dark (text): `#202124`  
- Neutral Light (background): `#F1F3F4`

### 3.5 Typography
- **Font Family:** “Inter”, system-fallback (ui-sans-serif, system-ui, sans-serif).
- **Font Weights & Sizes:** 400 (regular), 500 (medium), 700 (bold). Sizes scale from `0.875rem` (small captions) up to `2rem` (page titles).

## 4. Component Structure

### 4.1 Organization
- **Feature Folders:** `/app/sign-in`, `/app/sign-up`, `/app/dashboard` each include their page component (`page.tsx`), any subcomponents, and local CSS modules.
- **Shared Components:** A `components/` folder (to be created) will hold buttons, form inputs, cards, charts, etc. These are used across multiple pages.

### 4.2 Reusability
- **Single Responsibility:** Each component has one clear purpose (e.g., `TextInput`, `MetricCard`).
- **API-Friendly Props:** Components accept plain JavaScript objects and simple callbacks to keep them flexible.

### 4.3 Benefits of Component-Based Design
- **Maintainability:** Fix or update UI in one place.
- **Testability:** Isolate components for unit tests.
- **Consistency:** Shared components ensure a uniform look and feel.

## 5. State Management

### 5.1 Approach
- **React Context API:** We use a dedicated AuthContext for user authentication state (logged in user info, tokens).
- **Local State with `useState` & `useReducer`:** For simple component-level state (form fields, toggles).

### 5.2 Data Fetching
- **SWR (Stale-While-Revalidate):** For fetching dashboard metrics—provides caching, revalidation, and built-in loading/error states.

### 5.3 Sharing State
- **Context Providers:** Wrap the app in providers (AuthProvider, MetricsProvider) in `layout.tsx` so any component can access shared state via `useContext`.

## 6. Routing and Navigation

### 6.1 Next.js App Router
- **File-Based Routes:** Folders under `/app` map to application URLs:
  - `/app/sign-in` ➔ `/sign-in`
  - `/app/sign-up` ➔ `/sign-up`
  - `/app/dashboard` ➔ `/dashboard`

### 6.2 Navigation Structure
- **Link Component:** Use Next.js `<Link>` for client-side transitions without full page reloads.
- **Protected Routes:** Dashboard pages check the AuthContext—if the user isn’t signed in, they get redirected to `/sign-in`.

## 7. Performance Optimization

### 7.1 Lazy Loading
- **Dynamic Imports:** Use `next/dynamic` to load heavy components (charts, maps) only when needed.

### 7.2 Code Splitting & Chunking
- Handled automatically by Next.js per page and per dynamic import.

### 7.3 Asset Optimization
- **Images:** `<Image>` component with `priority` for above-the-fold, and responsive `sizes`.
- **Fonts:** Preload critical font files in `<Head>` for faster text rendering.

## 8. Testing and Quality Assurance

### 8.1 Unit Testing
- **Jest & React Testing Library:** Test individual components and utility functions. Example: validating form input logic, rendering of `MetricCard` with mock data.

### 8.2 Integration Testing
- **Testing Library + MSW (Mock Service Worker):** Simulate API routes and test how components work together (e.g., sign-in form calling `/api/auth/login`).

### 8.3 End-to-End Testing
- **Cypress:** Automate critical user flows:
  - Sign-up ➔ Sign-in ➔ Dashboard loads metrics.
  - Error scenarios (wrong password, network failure).

### 8.4 Code Quality Tools
- **ESLint:** Enforce consistent code style and catch common bugs.
- **Prettier:** Auto-format code for readability.

## 9. Conclusion and Overall Frontend Summary

This frontend setup leverages Next.js and React to deliver a fast, maintainable, and scalable dashboard application. By following clear design principles—usability, accessibility, responsiveness—and organizing code into modular components, we ensure that both developers and end users have a smooth experience. Styling with CSS variables, flat design with subtle glassmorphism, and a consistent font family unify the look and feel across pages. State is managed via React Context and SWR, while routing and protected navigation keep user flows secure. Finally, performance optimizations and a robust testing strategy guarantee reliability as the project grows.

With these guidelines in place, any developer joining the project can quickly understand how to build, style, test, and optimize the frontend, keeping the social-metrics-hub a high-quality and user-friendly application.