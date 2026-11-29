# Assessment 14 - Production Deployment Guide

## Architecture Overview
- **Frontend (Next.js):** Deployed to Vercel (or AWS Amplify) with automatic HTTPS.
- **Backend (Node.js):** Deployed to Render or AWS ECS (Dockerized) behind an Nginx reverse proxy.
- **Python Service (FastAPI):** Deployed to Render (Dockerized) as a private service.
- **Database (PostgreSQL):** Hosted on Neon (Serverless Postgres) with connection pooling and restricted IP access.
- **Caching/Queues:** Managed Redis (e.g., Upstash or AWS ElastiCache).

## Reverse Proxy & HTTPS
- **Nginx** is used as a reverse proxy for the Node.js API to handle SSL termination.
- **Let's Encrypt (Certbot)** is used to automatically provision and renew SSL certificates (HTTPS).
- HTTP requests are permanently redirected to HTTPS.

## Secrets Management
- **No secrets in code.** Secrets are stored in the platform's Environment Variables (Vercel/Render) or AWS Secrets Manager.
- The .env.example file is committed to the repo, but actual .env files are ignored via .gitignore.
- Database credentials are strictly scoped to the application user.

## Backups and Restore Verification
- **Automated Backups:** Neon automatically takes daily backups with point-in-time recovery.
- **Restore Verification:** A monthly cron job spins up a staging database and restores the latest backup to verify data integrity before dropping it.

## Health Checks and Monitoring
- **Health Endpoints:** /health on the backend and /health on the FastAPI service return 200 OK for load balancers.
- **Logs:** Structured JSON logs are sent to Datadog or AWS CloudWatch.
- **Monitoring:** UptimeRobot pings the /health endpoints every 5 minutes. If a 5xx error or timeout occurs, an alert is sent to the on-call engineer.

## Deployment Steps (CI/CD)
1. Push code to the main branch on GitHub.
2. GitHub Actions runs the test suite (Vitest, Jest, Pytest).
3. If all tests pass, GitHub Actions builds the Docker images and pushes them to the GitHub Container Registry.
4. Render/Vercel automatically pulls the new images and performs a rolling update with zero downtime.
