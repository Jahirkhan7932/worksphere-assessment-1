# Assessment 15 - Architecture & Incident Response

## 1. System Architecture Diagram

Client Browser (Next.js) -> Nginx Reverse Proxy -> Node.js API -> PostgreSQL DB
                                                 -> FastAPI Service
                                                 -> Redis Queue

### Data Flow
1. Users interact with the Next.js frontend.
2. Requests hit the Nginx reverse proxy, which routes to the Node.js API.
3. The Node.js API queries PostgreSQL for persistent data.
4. Heavy analytics are routed to the FastAPI Python service.
5. Background notifications are pushed to the Redis queue, where workers process them asynchronously.

## 2. Incident Response Drills

### Incident 1: Redis Outage & Duplicate Jobs
Scenario: Redis crashes while a job queue is processing, causing tasks to get stuck or duplicate.
Root Cause: The worker lost connection to Redis.
Recovery Evidence & Fix: We implemented an in-memory fallback queue for Windows environments (Assessment 07) and added idempotency keys to prevent duplicate processing. Jobs that fail are retried with exponential backoff.
Analysis: The system automatically recovers and resumes processing when the connection is restored.

### Incident 2: Cross-Tenant Access Attempt
Scenario: A user from Organization A attempts to access a task belonging to Organization B.
Root Cause: A missing tenant check in the query.
Recovery Evidence & Fix: We implemented strict organizationId foreign keys in Prisma (Assessment 03) and enforced record-level checks in the authorizeRole middleware (Assessment 04). The server rejects the request with 403 Forbidden.

### Incident 3: External Email Failure
Scenario: The third-party email provider goes down, causing notifications to fail.
Root Cause: Network timeout to the external API.
Recovery Evidence & Fix: Webhook signatures are verified (Assessment 08), and failed email jobs are sent to a Dead Letter Queue (Assessment 07). The system does not crash; it safely logs the failure and retries later.

## 3. Concurrency and Silent Overwrites
Challenge: Two users update the same task at nearly the same time. 
Solution: We use Prisma transactions to ensure data integrity. The activity history logs every change with a timestamp, and the background queue ensures that only one notification is sent per unique event, preventing race conditions.
