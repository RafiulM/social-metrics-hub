# Project Requirements Document

## 1. Project Overview

Social Metrics Hub is a web-based SaaS platform designed to help marketers, influencers, and small businesses consolidate and visualize key performance metrics from multiple social media channels in one unified dashboard. Instead of logging into five different networks, a user can connect their Facebook, Twitter, Instagram, LinkedIn, and YouTube accounts once and immediately see follower growth, engagement rates, post performance, and audience demographics all in one place.

The primary purpose of building Social Metrics Hub is to save time and reduce manual data aggregation for users who rely heavily on social media for brand building or client reporting. Success will be measured by the number of connected accounts per user, average daily active usage, customer satisfaction scores (NPS), and reduction in time spent gathering metrics (target: 80% faster than manual reporting). Our key objectives are simplified onboarding, real-time data refresh, and clear visualizations that turn raw numbers into actionable insights.

## 2. In-Scope vs. Out-of-Scope

### In-Scope (MVP)
- User authentication and authorization with email/password and OAuth for social networks.
- Ability to connect and refresh metrics for Facebook, Twitter, Instagram, LinkedIn, and YouTube.
- Centralized dashboard displaying key KPIs: followers, likes, comments, shares, engagement rate, and impressions.
- Time-series charts for trend analysis over selectable date ranges (7 days, 30 days, 90 days).
- Exportable PDF and CSV reports of selected metrics.
- Basic alerts and notifications when metrics cross user-defined thresholds (e.g., 10% drop in engagement).
- Responsive web interface for desktop and tablet.

### Out-of-Scope (Later Phases)
- Mobile iOS/Android native apps.
- Sentiment analysis or NLP-driven content insights.
- Support for additional networks (TikTok, Pinterest, Snapchat).
- Team collaboration features like shared dashboards or role-based permissions.
- Automated posting or content scheduling capabilities.
- In-depth competitor benchmarking (beyond own account metrics).

## 3. User Flow

A new user lands on the Social Metrics Hub homepage and clicks "Get Started." They sign up with their email address or choose social login (Google account). After verifying email (via a one-time link), they arrive at an onboarding screen that prompts them to connect their first social network. They grant OAuth permissions, which lets the app fetch their metrics.

Once connected, the user is taken to the main dashboard: a left sidebar shows navigation links for Dashboard, Reports, Settings, and Notifications. The main content area displays a top-level overview card with total follower count, engagement rate, and an interactive time-series chart. Users can click on individual networks to drill down into network-specific breakdowns, adjust date ranges, or export data. In Settings, they can manage connections, update profile details, and set up alert thresholds.

## 4. Core Features

- **Authentication & Authorization**: Email/password signup, OAuth 2.0 for social media platforms.  
- **Social Network Connectors**: Integrations with Facebook Graph API, Twitter API, Instagram Basic Display API, LinkedIn Marketing API, YouTube Data API.  
- **Dashboard Overview**: Unified cards showing key KPIs across all networks.  
- **Time-Series Charts**: Interactive line/bar charts for followers, impressions, engagement over selectable time ranges.  
- **Network Drill-Down**: Detailed metric breakdown per network (e.g., post-level performance).  
- **Export Reports**: One-click PDF and CSV exports with branding header.  
- **Alerts & Notifications**: User-defined thresholds emailed when crossed.  
- **Settings & Profile**: Manage connected accounts, update password, notification preferences.  
- **Responsive UI**: Adapts to desktop and tablet devices.  

## 5. Tech Stack & Tools

- **Frontend**: Next.js (React framework) with TypeScript, Tailwind CSS for styling, Chart.js or Recharts for visualizations.  
- **Backend**: Node.js with Express, TypeScript, RESTful API endpoints.  
- **Database**: PostgreSQL for relational data, Redis for caching social metrics and API rate-limit handling.  
- **Authentication**: Auth0 or NextAuth.js for user identity and social OAuth.  
- **Job Scheduling**: Node-cron or serverless functions (AWS Lambda) for periodic data fetch.  
- **Deployment**: Vercel for frontend, AWS Elastic Beanstalk or DigitalOcean App Platform for backend.  
- **AI/Insights (optional future)**: GPT-4 via OpenAI API for trend analysis and suggestions.  
- **Developer Tools**: GitHub for version control, Docker for local containers, VS Code + relevant extensions.  

## 6. Non-Functional Requirements

- **Performance**: Dashboard load under 2 seconds for an average user. Data refresh API under 500ms for cached values.  
- **Scalability**: Able to support 10,000 concurrent users and connect up to 50,000 social accounts within the first year.  
- **Security**: All data in transit must use HTTPS/TLS. Store tokens encrypted at rest. OWASP Top 10 considerations in API design.  
- **Compliance**: Follow each social platform’s API rate limits and terms of service. GDPR data-handling for EU users.  
- **Usability**: Onboarding completion rate above 80%. UI must pass basic WCAG 2.1 Level AA color-contrast standards.  

## 7. Constraints & Assumptions

- We assume all target social media APIs remain publicly accessible under current rate limits.  
- Users have existing accounts on each social network to connect.  
- Real-time streaming of metrics is not required; a 5-15 minute fetch interval is acceptable.  
- OAuth token refresh flows will be handled automatically by the backend.  
- Budget and timeline limit MVP to browser-based web app only.  

## 8. Known Issues & Potential Pitfalls

- **API Rate Limits**: Each social API has its own rate cap. Mitigation: implement caching (Redis) and exponential backoff on 429 responses.  
- **Token Expiry**: User tokens may expire or be revoked. Mitigation: detect 401 errors, prompt user to reconnect, and send reminder emails.  
- **Data Inconsistency**: Different platforms define "engagement" differently. Mitigation: clearly label metrics and document definitions in settings/help section.  
- **UI Performance**: Large data sets may slow down chart rendering. Mitigation: paginate data points or downsample on the frontend.  
- **Compliance Drift**: API terms can change. Mitigation: schedule quarterly reviews of each platform’s documentation.
