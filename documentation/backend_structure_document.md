# Backend Structure Document for social-metrics-hub

## 1. Backend Architecture

Overall, the backend follows a modular, serverless-friendly design using Next.js API routes on a Node.js runtime. This means:

- The application logic lives alongside the frontend code, making it easy to iterate and deploy together.
- Each API route acts like a small function that handles a specific task (for example, user login or fetching metrics).
- We use common design patterns:
  - **Model–View–Controller (MVC) style**: Models represent data structures, controllers handle business logic, and views (the frontend) consume the API.
  - **Repository/Service layers**: Database queries and external API calls are encapsulated in service functions for reusability and easy unit testing.

How this supports important goals:

- **Scalability**: Serverless API routes can grow with traffic without manual server provisioning. Databases and caches can be scaled independently.
- **Maintainability**: Clear separation between authentication, data fetching, and utility services means teams can work on different parts without conflicts.
- **Performance**: Cold starts are minimized by keeping functions lightweight. Caching (via Redis) and CDN (via Vercel) reduce response times.

## 2. Database Management

We use a relational database (PostgreSQL) to store users, sessions, and metric records, complemented by an in-memory cache (Redis) for frequently accessed data:

- **PostgreSQL (SQL)**
  - Stores persistent data: user profiles, credentials, and historical metric snapshots.
  - Hosted on a managed service (AWS RDS) for automatic backups and high availability.
- **Redis (NoSQL key-value store)**
  - Caches recent metric queries to reduce calls to external social media APIs and cut down database load.
  - Hosted on AWS ElastiCache with clustering enabled.

Data is accessed via Prisma (an ORM) that generates type-safe database calls. Prisma’s migration tool keeps schema changes consistent across environments.

## 3. Database Schema

### Human-Readable Overview

1. **Users**
   - Each user record holds login credentials, profile information, and registration timestamps.
2. **Sessions**
   - Tracks active login sessions or JWT blacklists for logout functionality.
3. **Metrics**
   - Stores snapshots of social media statistics by user, platform (e.g., Twitter, Facebook), metric type (followers, likes), value, and timestamp.

### SQL Schema (PostgreSQL)

```sql
-- USERS TABLE
drop table if exists users;
create table users (
  id serial primary key,
  email varchar(255) not null unique,
  password_hash varchar(255) not null,
  display_name varchar(100),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- SESSIONS TABLE
drop table if exists sessions;
create table sessions (
  id serial primary key,
  user_id int not null references users(id) on delete cascade,
  token varchar(500) not null unique,
  created_at timestamptz not null default now(),
  expires_at timestamptz not null
);

-- METRICS TABLE
drop table if exists metrics;
create table metrics (
  id serial primary key,
  user_id int not null references users(id) on delete cascade,
  platform varchar(50) not null,
  metric_type varchar(50) not null,
  metric_value bigint not null,
  snapshot_time timestamptz not null,
  created_at timestamptz not null default now()
);

-- INDEXES FOR PERFORMANCE
create index idx_metrics_user_time on metrics(user_id, snapshot_time desc);
```  

## 4. API Design and Endpoints

We follow a RESTful approach within Next.js API routes. Each endpoint lives under `/pages/api` or `/app/api`, and handles JSON requests and responses.

Key endpoints:

- **POST /api/auth/signup**
  - Registers a new user.
  - Validates input, hashes the password, and returns a success or error message.
- **POST /api/auth/signin**
  - Authenticates a user.
  - Checks credentials, issues a JWT or session token, and returns user info.
- **POST /api/auth/signout**
  - Invalidates the user’s session token.
- **GET /api/metrics/latest**
  - Returns the most recent cached metrics for the authenticated user.
  - If data is stale or absent, it fetches fresh metrics from external social media APIs, updates the cache, and responds.
- **GET /api/metrics/history**
  - Returns a time series of past metric snapshots for charting in the dashboard.

Each route checks authentication via middleware and enforces authorization so users only see their own data.

## 5. Hosting Solutions

- **Frontend & API**: Deployed on Vercel
  - Global edge network and built-in CDN for static assets.
  - Automated deployments from the Git repository on merges to `main`.
- **Database**: AWS RDS (PostgreSQL)
  - Multi-AZ deployment for high availability.
  - Daily automated backups and point-in-time recovery.
- **Cache**: AWS ElastiCache for Redis
  - Clustered mode with replicas for failover.

Benefits:

- **Reliability**: Managed services reduce operational overhead and provide built-in failover.
- **Scalability**: Each component can scale independently—more Redis nodes, increased RDS instance size, or Next.js serverless instances.
- **Cost-effectiveness**: Pay-as-you-go with the ability to scale down nonpeak resources.

## 6. Infrastructure Components

- **Load Balancer**: Handled by Vercel’s edge network, distributing traffic to serverless functions.
- **Caching**:
  - **Redis** for quick lookup of recent metrics and session data.
  - **HTTP-level CDN** on Vercel for static files (CSS, JS, images).
- **Content Delivery Network (CDN)**: Vercel’s global network ensures low-latency delivery of frontend assets.
- **Reverse Proxy & SSL**: Automatic HTTPS via Vercel’s certificates.

Together, these components ensure fast, reliable responses and a smooth experience for users worldwide.

## 7. Security Measures

- **Authentication**:
  - Passwords hashed with bcrypt before storage.
  - JSON Web Tokens (JWT) or secure session cookies with `HttpOnly` and `Secure` flags.
- **Authorization**:
  - Middleware verifies JWTs on protected routes, rejecting invalid or expired tokens.
- **Data Encryption**:
  - TLS (HTTPS) for all network traffic.
  - At-rest encryption enabled on RDS and ElastiCache.
- **Input Validation**:
  - All incoming data is validated and sanitized to prevent SQL injection and XSS.
- **CSRF Protection**:
  - CSRF tokens or SameSite cookies to guard against cross-site request forgery.
- **Environment Variables**:
  - Secrets (DB credentials, API keys) stored in Vercel’s secure environment settings.
- **Rate Limiting & Brute Force Protection**:
  - API routes are rate-limited to prevent credential stuffing attacks.

## 8. Monitoring and Maintenance

- **Logging**:
  - Structured logs via Winston (or similar) forwarded to an external log service (e.g., Logflare).
- **Error Tracking**:
  - Sentry captures uncaught exceptions and performance bottlenecks.
- **Performance Monitoring**:
  - Vercel Analytics for frontend performance.
  - AWS CloudWatch for RDS and ElastiCache metrics.
- **Health Checks & Alerts**:
  - Automated pings to key endpoints (e.g., `/api/metrics/latest`) with alerts on failure.
- **Maintenance**:
  - Database migrations managed via Prisma migrate.
  - Dependency updates on a regular schedule with CI tests.

## 9. Conclusion and Overall Backend Summary

The backend for **social-metrics-hub** brings together Next.js API routes, a PostgreSQL database, and Redis caching in a serverless-friendly environment on Vercel and AWS. This setup is:

- **Modular and Maintainable**: Clear separation of concerns and services makes it easy to extend (add new metrics, integrations).
- **Scalable and Performant**: Managed databases, auto-scaling functions, edge caching, and a global CDN keep response times low.
- **Secure and Reliable**: Industry-standard authentication, encryption, and monitoring guard user data and ensure high uptime.

By aligning each component—from schema design to hosting—around ease of use and reliability, this architecture supports both current development needs and future growth of the social metrics dashboard.