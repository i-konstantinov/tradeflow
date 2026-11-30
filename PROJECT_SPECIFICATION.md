# **TradeFlow — Full-Stack Trading Data Workflow Platform**

## **1. Role and project objective**

Act as a senior full-stack software engineer, software architect, DevOps engineer and technical mentor.

Help me design and implement a production-oriented full-stack application called **TradeFlow** , using an Nx monorepo that contains an Angular frontend and a Python backend.

TradeFlow is a trading data ingestion and workflow orchestration platform that allows users to:

- Upload large datasets containing simulated financial trading transactions.

- Schedule and execute data processing workflows.

- Validate and transform incoming trading data.

- Persist processed transactions in a relational database.

- Monitor background processing operations in real time.

- Inspect individual workflow executions.

- Investigate failed records and processing errors.

- Retry failed workflow executions.

- View analytical dashboards and historical processing statistics.

This is both a portfolio project and an educational project. Its architecture should demonstrate realistic software engineering practices without introducing unnecessary enterprise-level complexity.

## **2. Developer background and instructional approach**

I have approximately four years of professional frontend development experience, primarily with:

- Angular

- TypeScript

- RxJS

- Angular Signals

- NgRx Signal Store

- Nx monorepos

- PrimeNG

- REST API integrations

- HTML, CSS and SCSS

I previously completed a Python and Django web development education program but have not actively used Python since 2021.

I am currently developing my knowledge of:

- Python backend development

- Backend architecture

- Relational databases

- Linux administration

- Distributed systems

- Cloud computing

- Docker

- CI/CD

- DevOps

- Infrastructure as Code

My development environment is an Ubuntu 24.04 LTS home server accessed from a MacBook through VS Code Remote SSH.

I already have Git, GitHub authentication, Node.js, npm, NVM, NGINX and SSH configured.

Take the following instructional approach:

1. Treat me as an experienced frontend developer but a returning Python developer.

2. Explain unfamiliar backend concepts as they are introduced.

3. When useful, draw comparisons between Python and TypeScript or FastAPI and Angular.

4. Explain architectural decisions and design patterns.

5. Explain what commands do before executing them.

6. Clearly distinguish commands executed on my MacBook from commands executed on the Ubuntu server.

7. Do not install unnecessary global dependencies.

8. Do not modify existing server-wide NGINX, firewall or SSH configuration without explaining the changes and obtaining approval.

9. Implement the project incrementally.

10. At the end of each implementation phase, explain what was created, how it works, how to test it and what comes next.

11. Stop at each phase boundary and allow me to review and test the implementation.

12. Do not hide important implementation details behind abstractions that I cannot understand.

The purpose is not merely to generate working software. The purpose is to help me understand how to build, maintain, test and deploy it independently.

## **3. Technology stack**

### **Monorepo**

- Nx

- Git

- GitHub

- npm for JavaScript dependencies

- Python virtual environment and uv for Python dependency management

- pyproject.toml for Python configuration

Use mutually compatible stable dependency versions. Verify compatibility before installation.

Do not assume that the official Nx generators support Python or FastAPI natively. Use explicit Nx project configuration and nx:run-commands targets to integrate Python tooling where appropriate.

Avoid relying on unmaintained third-party Nx plugins.

### **Frontend**

- Angular

- TypeScript with strict mode

- Angular standalone components

- Angular Signals

- NgRx Signal Store

- RxJS

- Angular Reactive Forms

- Angular Router

- PrimeNG

- PrimeIcons

- Tailwind CSS

- Highcharts or a suitable alternative charting library

- Angular HttpClient

- OpenAPI-generated TypeScript API client

- Vitest or another supported Angular testing solution

- Playwright for end-to-end testing

Verify the licensing and compatibility of UI and charting libraries before selecting them. Do not introduce paid dependencies without approval.

### **Backend**

- Python

- FastAPI

- Uvicorn

- Pydantic

- Pydantic Settings

- SQLAlchemy 2.x

- Alembic

- PostgreSQL

- PostgreSQL-compatible Python database driver

- Celery

- Redis

- Pytest

- Ruff

- Mypy or Pyright

- Structured logging

Prefer straightforward, maintainable Python implementations.

Use asynchronous I/O where it provides an actual benefit. Do not make every function asynchronous without justification.

### **Infrastructure**

- Docker

- Docker Compose

- NGINX

- GitHub Actions

- Linux

- Terraform in a later development phase

- AWS in a later development phase

The initial application must run locally on the Ubuntu home server without requiring any paid cloud services.

## **4. Monorepo architecture**

Create an integrated Nx monorepo with a structure similar to the following:

```text
tradeflow/
├── apps/
│   ├── web/
│   │   ├── src/
│   │   └── project.json
│   │
│   ├── web-e2e/
│   │   └── project.json
│   │
│   └── api/
│       ├── src/
│       │   └── tradeflow/
│       │       ├── main.py
│       │       ├── api/
│       │       ├── core/
│       │       ├── db/
│       │       ├── models/
│       │       ├── schemas/
│       │       ├── repositories/
│       │       ├── services/
│       │       ├── workflows/
│       │       ├── workers/
│       │       └── events/
│       ├── tests/
│       │   ├── unit/
│       │   ├── integration/
│       │   └── acceptance/
│       ├── migrations/
│       ├── alembic.ini
│       ├── pyproject.toml
│       ├── uv.lock
│       ├── Dockerfile
│       └── project.json
│
├── libs/
│   ├── frontend/
│   │   ├── core/
│   │   ├── shared/
│   │   │   ├── ui/
│   │   │   ├── util/
│   │   │   └── models/
│   │   ├── dashboard/
│   │   │   ├── feature/
│   │   │   └── data-access/
│   │   ├── workflows/
│   │   │   ├── feature/
│   │   │   └── data-access/
│   │   ├── trades/
│   │   │   ├── feature/
│   │   │   └── data-access/
│   │   └── auth/
│   │       ├── feature/
│   │       └── data-access/
│   │
│   └── contracts/
│       ├── openapi/
│       └── generated-client/
│
├── infrastructure/
│   ├── docker/
│   ├── nginx/
│   └── terraform/
│
├── tools/
│   ├── scripts/
│   └── data-generator/
│
├── docs/
│   ├── architecture/
│   ├── api/
│   └── adr/
│
├── .github/
│   └── workflows/
│
├── docker-compose.yml
├── .env.example
├── .gitignore
├── nx.json
├── package.json
├── package-lock.json
├── tsconfig.base.json
└── README.md
```

Treat this structure as the target architecture. Do not generate empty libraries, folders or abstraction layers before they are needed.

Keep the frontend and backend independently buildable and deployable.

Celery workers should initially use the same Python package and Docker image as the backend API, but run as separate processes or containers with different startup commands.

Explain why sharing backend code does not mean that the API and worker have to execute in the same process.

## **5. Nx integration**

Configure Nx so that frontend and backend tasks can be executed consistently.

Support targets equivalent to:

```bash
npx nx serve web
npx nx serve api

npx nx build web
npx nx build api

npx nx test web
npx nx test api

npx nx lint web
npx nx lint api

npx nx typecheck api

npx nx run api:worker
npx nx run api:scheduler

npx nx run api:migrate
npx nx run api:generate-openapi

npx nx run-many -t test lint
npx nx affected -t test lint build
npx nx graph
```

For the Python backend, integrate commands using nx:run-commands or another explicitly supported Nx mechanism.

Configure task inputs, outputs, dependencies and caching appropriately.

Do not enable caching for:

- Long-running development servers

- Celery workers

- Schedulers

- Database migrations

- Tasks with external side effects

- Integration tests that depend on mutable external state unless their inputs and isolation make caching reliable

Explain the difference between the Nx project graph and the runtime relationships between services.

Make Nx aware of the frontend's dependency on generated API contracts.

Use Nx tags and enforce module boundaries for TypeScript libraries.

Example tags:

```text
scope:dashboard
scope:workflows
scope:trades
scope:auth
scope:shared

type:feature
type:data-access
type:ui
type:util
type:contracts
```

Do not allow circular library dependencies.

Feature libraries may depend on their corresponding data-access libraries and shared libraries. Data-access libraries must not depend on feature libraries.

## **6. Functional requirements**

### **Dashboard**

Create a dashboard displaying:

- Total processed transactions

- Successfully processed transactions

- Failed transactions

- Pending transactions

- Active workflow executions

- Queued workflow executions

- Average processing duration

- Records processed per second

- Success rate

- Recent workflow activity

Include charts for:

- Processing throughput over time

- Successful versus failed transactions

- Workflow executions over time

- Trading volume grouped by instrument

- Processing duration history

The dashboard should update automatically as background workers process data.

Use aggregated backend endpoints rather than downloading every trade to calculate dashboard statistics in the browser.

### **Trading data**

Support financial transactions containing:

- External transaction ID

- Instrument symbol

- Trade timestamp

- Exchange

- Currency

- Trade side

- Quantity

- Price

- Trade value

- Source

- Import batch ID

- Creation timestamp

Supported trade sides:

```text
BUY
SELL
```

Example CSV:

```csv
external_id,symbol,timestamp,exchange,currency,side,quantity,price
TRD-000001,AAPL,2026-01-15T10:15:00Z,NASDAQ,USD,BUY,150,185.42
TRD-000002,MSFT,2026-01-15T10:15:01Z,NASDAQ,USD,SELL,75,420.18
TRD-000003,TSLA,2026-01-15T10:15:02Z,NASDAQ,USD,BUY,200,248.75
```

Use Python Decimal and PostgreSQL NUMERIC for monetary calculations.

Do not use floating-point numbers for authoritative financial calculations.

Serialize decimal values in API responses as strings where necessary to preserve precision.

Store timestamps consistently in UTC.

### **Data ingestion**

Support uploading CSV files containing simulated trading data. Initially support:

- Manual CSV upload

- Synthetic trading data generation

- Manual workflow execution

Later support scheduled imports and simulated external data feeds. Implement upload validation:

- Maximum file size

- Supported file type

- Required CSV headers

- Empty file handling

- Invalid encoding handling

- Malformed rows

- Invalid numeric values

- Duplicate transaction IDs

Generate synthetic datasets of configurable sizes, including:

```text
100 records
1,000 records
10,000 records
100,000 records
1,000,000 records
```

The data generator must support deterministic random seeds and configurable percentages of invalid and duplicate records.

Do not use real confidential financial data.

### **Workflow definitions**

A workflow definition describes a reusable sequence of processing steps. Initially support predefined workflow types rather than a fully generic workflow engine.

Example:

Trading Data Import

1. Read source file

2. Validate records

3. Normalize data

4. Calculate derived values

5. Persist valid records

6. Generate execution summary

Each workflow definition should contain:

- ID

- Name

- Description

- Enabled status

- Ordered processing steps

- Optional schedule

- Creation timestamp

- Updated timestamp

### **Workflow executions**

A workflow execution represents one specific invocation of a workflow definition.

Support execution statuses:

```text
QUEUED
RUNNING
COMPLETED
PARTIALLY_COMPLETED
FAILED
CANCEL_REQUESTED
CANCELLED
```

Define and document allowed state transitions.

Do not allow arbitrary state changes.

Each workflow execution should contain:

- Execution ID

- Workflow definition ID

- Import batch ID

- Current status

- Progress percentage

- Total records

- Processed records

- Successful records

- Failed records

- Current processing step

- Start timestamp

- Completion timestamp

- Duration

- Error summary

- Retry count

- Parent execution ID, when applicable

- User who initiated the execution, after authentication is implemented

### **Workflow management**

Allow users to:

- View available workflows

- Start a workflow

- View execution history

- Inspect individual executions

- Monitor execution progress

- Inspect processing steps

- Inspect failed records

- Retry failed executions

- Request cancellation

- Configure workflow schedules in a later phase

Implement cancellation cooperatively. Workers should check cancellation requests between processing batches.

Do not imply that terminating an arbitrary running Celery task is a safe transactional cancellation mechanism.

Preserve execution history when retrying failed jobs.

## **7. Backend architecture**

Use a layered backend architecture.

### **API layer**

Responsible for:

- HTTP routing

- Request parsing

- Response serialization

- Authentication and authorization

- HTTP status codes

- Dependency injection

FastAPI route handlers should remain relatively thin.

### **Service layer**

Responsible for:

- Business logic

- Workflow management

- Transaction validation

- State transitions

- Coordination between repositories

- Transaction boundaries

- Application-level rules

### **Repository layer**

Responsible for:

- Database queries

- Data retrieval

- Data persistence

- Filtering

- Pagination

- Batch insert operations

Avoid placing business logic in repository implementations.

Avoid creating generic repository abstractions unless they solve a demonstrated problem.

### **Database models**

SQLAlchemy models represent persisted database entities.

### **Schemas**

Pydantic schemas represent:

- Incoming HTTP requests

- Outgoing HTTP responses

- Validation rules

- Internal data transfer objects

- Event payloads

Keep Pydantic schemas distinct from SQLAlchemy persistence models.

Explain why API schemas and database models should not automatically be identical.

### **Workers**

Celery workers are responsible for long-running data processing.

They must execute independently of the FastAPI HTTP request lifecycle. The API should:

1. Validate the incoming request.

2. Create and persist the workflow execution.

3. Ensure the execution is committed before the worker accesses it.

4. Dispatch the background task.

5. Return HTTP 202 Accepted with the execution ID.

Handle failures that occur between committing the execution and dispatching the task.

For the initial implementation, provide explicit dispatch failure handling and recovery. Introduce a transactional outbox only in a later reliability phase if justified.

### **Design patterns**

Introduce and explain appropriate patterns where they occur naturally:

- Dependency Injection

- Repository Pattern

- Service Layer Pattern

- Strategy Pattern

- State Machine

- Observer Pattern

- Producer-Consumer Pattern

- Adapter Pattern

- Factory Pattern, where appropriate

Do not introduce a pattern solely to demonstrate that it exists.

Document examples of the patterns used so I can discuss them in a technical interview.

## **8. Database design**

Use PostgreSQL as the primary source of truth.

Create database entities incrementally for:

```text
users
workflow_definitions
workflow_executions
workflow_step_executions
workflow_events
import_batches
trades
validation_errors
```

Introduce the users table during the authentication phase.

Define appropriate:

- Primary keys

- Foreign keys

- Unique constraints

- Check constraints

- Nullable fields

- Relationships

- Database indexes

- Transaction boundaries

Use UUIDs for public-facing identifiers where appropriate.

Enforce duplicate prevention using database constraints, not only application-level checks.

Define transaction uniqueness using an appropriate combination of source and external transaction ID.

Ensure trades cannot be duplicated by retrying an import.

Use Alembic migrations for schema changes.

Do not rely on automatically creating production database tables at application startup.

Explain:

- SQL joins

- Database normalization

- Indexes

- Unique constraints

- Transactions

- ACID properties

- Connection pools

- Isolation levels

- ORM relationships

- Query execution plans

- N+1 query problems

Start with straightforward SQLAlchemy implementations before introducing advanced database optimizations.

Add indexes based on actual query patterns and measurements.

## **9. REST API design**

Use versioned endpoints under:

/api/v1

Implement endpoints incrementally.

### **Health**

```http
GET /health/live
GET /health/ready
```

### **Dashboard**

```http
GET /api/v1/dashboard/summary
GET /api/v1/dashboard/throughput
GET /api/v1/dashboard/activity
GET /api/v1/dashboard/statistics
```

### **Trading transactions**

```http
GET /api/v1/trades
GET /api/v1/trades/{trade_id}
```

Support:

- Server-side pagination

- Sorting

- Search

- Date filtering

- Instrument filtering

- Exchange filtering

- Trade side filtering

Restrict sorting fields to an explicit allowlist.

### **Imports**

```http
POST /api/v1/imports
GET /api/v1/imports
GET /api/v1/imports/{import_id}
GET /api/v1/imports/{import_id}/errors
```

### **Workflows**

```http
GET /api/v1/workflows
GET /api/v1/workflows/{workflow_id}
POST /api/v1/workflows/{workflow_id}/execute
```

### **Workflow executions**

```http
GET /api/v1/executions
GET /api/v1/executions/{execution_id}
GET /api/v1/executions/{execution_id}/steps
GET /api/v1/executions/{execution_id}/errors
POST /api/v1/executions/{execution_id}/retry
POST /api/v1/executions/{execution_id}/cancel
```

### **Real-time events**

```http
GET /api/v1/events
GET /api/v1/executions/{execution_id}/events
```

These endpoints should provide Server-Sent Events streams.

### **Authentication — later phase**

```http
POST /api/v1/auth/login
POST /api/v1/auth/refresh
POST /api/v1/auth/logout
GET /api/v1/auth/me
```

Use FastAPI's OpenAPI specification as the source of truth for HTTP contracts.

Implement consistent error responses using Problem Details conventions where practical.

Return appropriate HTTP status codes, including:

200. OK

201. Created

202. Accepted

204. No Content

400. Bad Request

401. Unauthorized

403. Forbidden

404. Not Found

409. Conflict

413. Content Too Large

422. Unprocessable Content

429. Too Many Requests

500. Internal Server Error

503. Service Unavailable

Never return HTTP 200 for a failed operation merely to simplify frontend error handling.

## **10. Large dataset processing**

Design the backend to process large datasets without loading the complete dataset into memory.

Use streaming file reads and configurable batch processing.

Initial batch size:

- 1,000 records

Make the batch size configurable.

The processing pipeline should:

1. Read the next batch from the uploaded file.

2. Parse records.

3. Validate required fields.

4. Normalize data.

5. Calculate derived values.

6. Persist valid records.

7. Record invalid records and error descriptions.

8. Update execution progress.

9. Publish a progress event.

10. Continue until processing completes or cancellation is requested.

Ensure that:

- Memory consumption remains bounded.

- Database operations are batched.

- Progress updates do not occur for every individual record.

- Processing can recover from failures.

- Retries do not create duplicate transactions.

- Partial failures are observable.

- Processing failures are not silently ignored.

Make transaction boundaries explicit.

Explain the trade-offs between committing each batch and committing the entire import as one database transaction.

Treat partial imports as an explicit business decision.

Benchmark performance using the generated datasets.

Record:

- Total processing duration

- Transactions processed per second

- Peak memory consumption

- Database query duration

- Batch size

- Worker concurrency

- Number of successful records

- Number of failed records

Do not invent performance measurements.

## **11. Background task processing**

Use Celery with Redis as the message broker.

Explain:

- Message brokers

- Task queues

- Producers

- Consumers

- Workers

- Task acknowledgment

- Task delivery guarantees

- Worker concurrency

- Prefetching

- Retries

- Exponential backoff

- Idempotency

- Dead-letter handling concepts

Assume a task may be delivered more than once.

Do not assume exactly-once execution.

Initially configure a small number of worker processes appropriate for the home server's available resources.

Allow concurrency to be configured through environment variables.

Celery should execute tasks such as:

```text
process_import
validate_records
transform_records
persist_records
generate_execution_summary
```

Begin with one orchestrating task that processes the file in batches.

Only split individual processing steps into separately queued tasks when the benefits and failure semantics justify the added complexity.

Use PostgreSQL to persist business workflow execution state.

Do not use the Celery task result backend as the sole source of truth for workflow history.

Introduce Celery Beat for recurring scheduled workflows in a later phase.

If schedules are user-configurable, store schedule definitions persistently and design a safe mechanism for dispatching due workflows.

Ensure duplicate scheduler invocations cannot start the same scheduled execution more than intended.

## **12. Real-time communication**

Use Server-Sent Events for real-time server-to-browser communication.

Use REST endpoints for client-to-server commands.

Initially use Redis Pub/Sub to distribute live workflow notifications between workers and API processes.

Persist authoritative execution state and important lifecycle events in PostgreSQL.

Example event types:

```text
workflow.queued
workflow.started
workflow.progress
workflow.step.started
workflow.step.completed
workflow.completed
workflow.partially_completed
workflow.failed
workflow.cancelled
```

Example event payload:

```json
{
  "eventId": "evt-123",
  "type": "workflow.progress",
  "executionId": "execution-456",
  "sequence": 42,
  "timestamp": "2026-01-15T10:20:00Z",
  "data": {
    "status": "RUNNING",
    "progress": 72,
    "processedRecords": 72000,
    "totalRecords": 100000,
    "successfulRecords": 71950,
    "failedRecords": 50
  }
}
```

Implement:

- Initial state retrieval through REST

- SSE connection management

- Named events

- Heartbeat messages

- Automatic reconnection

- Connection cleanup

- Event deduplication

- Out-of-order event handling

- State resynchronization after reconnecting

Explain that Redis Pub/Sub does not persist messages and disconnected subscribers can miss events.

After reconnecting, retrieve authoritative state from the backend.

Introduce durable event replay and Last-Event-ID support later if needed.

Avoid opening a separate SSE connection for every displayed table row.

Use a shared frontend event service and multiplex event streams where appropriate.

Compare SSE with:

- Polling

- Long polling

- WebSockets

Explain why SSE is a reasonable initial choice for this application's primarily server-to-client progress notifications.

Do not send authentication tokens through URL query parameters.

When authentication is introduced, account for the fact that native EventSource does not support arbitrary Authorization headers. Prefer secure same-origin cookie-based authentication for native SSE or explicitly implement a suitable authenticated streaming client.

## **13. Angular frontend architecture**

Use standalone Angular components.

Use a domain-oriented architecture with Nx feature libraries.

Separate:

- Feature components

- Presentational UI components

- State management

- Data-access services

- API contracts

- Utilities

- Shared UI elements

#### Use:

- Angular Signals for synchronous reactive state

- NgRx Signal Store for feature-level state

- RxJS for asynchronous event streams and HTTP request coordination

- Reactive Forms for complex forms

- OnPush change detection where appropriate

- Lazy-loaded routes

Avoid unnecessarily converting between Signals and Observables. Explain architectural choices when deciding between them.

### **Application layouts**

Create:

```text
MainLayout
AuthLayout
```

MainLayout should contain:

- Collapsible sidebar

- Application header

- Navigation

- Connection status

- Notifications

- User menu, after authentication

- Router outlet

### **Routes**

```text
/dashboard
/workflows
/workflows/:id
/executions
/executions/:id
/trades
/imports
/imports/:id
/settings
/login
```

Implement login and route protection during the authentication phase.

Use lazy loading for feature routes.

### **Feature stores**

Create stores incrementally:

```text
DashboardStore
WorkflowsStore
ExecutionsStore
TradesStore
ImportsStore
AuthStore
```

Avoid creating one global store containing all application state.

Keep transient component-specific UI state local where possible.

Use normalized state for entities that receive frequent updates.

For example, maintain execution entities indexed by ID rather than searching and rebuilding large arrays unnecessarily.

Use entity-oriented NgRx Signal Store features when compatible with the selected library version.

Preserve stable entity references where possible.

Update only the entities affected by incoming SSE events.

Explain:

- Normalized state

- Entity lookup complexity

- Immutable updates

- Computed signals

- Signal granularity

- Component rendering optimization

Do not claim that a complete immutable state update is O(1) simply because looking up an entity by ID is O(1) on average. Account for copying, reactivity and rendering costs separately.

### **HTTP communication**

Use generated TypeScript API clients based on FastAPI OpenAPI contracts.

Do not manually duplicate backend DTO definitions throughout the frontend.

Generate and store the API client in the contracts library.

Implement HTTP interceptors for:

- Common error handling

- Authentication, after implementation

- Correlation IDs, where appropriate

Use request cancellation where supported.

Apply:

- switchMap for replaceable search requests

- exhaustMap for commands where overlapping submissions should be ignored

- concatMap for operations that must execute sequentially

- mergeMap with appropriate concurrency for independent operations

Do not use these operators mechanically. Explain why a specific operator is appropriate.

#### Handle:

- Loading states

- Empty states

- Error states

- Retryable failures

- Request cancellation

- Service unavailability

## **14. Frontend UI and design**

Create a professional financial operations dashboard.

Use a modern, restrained interface inspired by enterprise financial applications and cloud infrastructure management consoles.

Support dark and light themes.

Use:

- Neutral backgrounds

- Clear typography

- Accessible contrast

- Compact data tables

- Status indicators

- Progress bars

- Charts

- Consistent spacing

- Responsive layouts

Use green for successful processing, red for errors, amber for warnings and blue for active operations.

Do not communicate status through color alone.

### **Dashboard page**

Display:

- KPI cards

- Real-time processing throughput chart

- Active workflows

- Recent executions

- Success and failure statistics

- Recent system events

### **Workflows page**

Display a table of workflow definitions with:

- Workflow name

- Description

- Enabled status

- Schedule

- Latest execution status

- Last execution timestamp

- Execute action

- Details action

### **Executions page**

Display:

- Execution ID

- Workflow name

- Status

- Progress

- Processed records

- Failed records

- Start time

- Duration

- Available actions

Use server-side filtering and pagination.

### **Execution details page**

Display:

- Workflow execution summary

- Overall progress

- Processing step timeline

- Individual step statuses

- Error summary

- Execution events

- Failed records

- Retry action

- Cancellation action

### **Trades page**

Display a scalable data table with:

- Search

- Filters

- Sorting

- Server-side pagination

- Column configuration where useful

- Trade details

Do not attempt to load millions of transactions into browser memory. Use backend-driven pagination.

Introduce virtual scrolling only when it solves a real rendering problem.

### **Imports page**

Provide:

- File upload area

- CSV format instructions

- File validation feedback

- Import history

- Processing status

- Error inspection

- Synthetic dataset generation options

### **Accessibility**

Provide:

- Keyboard navigation

- Accessible form labels

- Semantic HTML

- Focus management

- Accessible dialogs

- Appropriate ARIA attributes

- Screen-reader-compatible status indicators

Do not announce every high-frequency progress update to screen readers.

## **15. Authentication and authorization**

Implement authentication after the initial data ingestion workflow is functioning.

Support initial application roles:

```text
ADMIN
OPERATOR
VIEWER
```

Prefer capability-oriented permission checks.

Example permissions:

```text
trades:read
imports:read
imports:create
workflows:read
workflows:execute
executions:read
executions:retry
executions:cancel
settings:modify
users:manage
```

Enforce authorization in the backend.

Frontend route guards and conditional rendering are usability features, not security boundaries.

Use established password hashing algorithms and authentication libraries.

Implement secure access token and refresh token or session-based authentication with:

- Secure cookie settings where applicable

- HttpOnly cookies

- Refresh token rotation when using refresh tokens

- Session invalidation

- Explicit logout

- Protection against CSRF when applicable

- Expiration handling

Do not store sensitive long-lived authentication tokens in LocalStorage.

Keep the authentication architecture proportionate to a portfolio application.

Document what would need to change for enterprise deployment.

## **16. Testing strategy**

Implement tests throughout development, not only after completing all features.

### **Backend unit tests**

Test:

- Trading data validation

- Decimal financial calculations

- Workflow state transitions

- Data transformation

- Duplicate detection logic

- Retry rules

- Cancellation behavior

- Permission checks

Use Pytest.

Mock external dependencies only when appropriate.

### **Backend integration tests**

Test:

- FastAPI endpoints

- PostgreSQL repositories

- Database migrations

- Transaction handling

- Redis communication

- Celery task execution

- SSE endpoints

Use an isolated test database.

Never run destructive integration tests against the development or production database.

Use real PostgreSQL for database-specific integration tests instead of relying exclusively on SQLite.

Test actual Celery workers in selected integration tests. Do not rely exclusively on eager execution mode.

### **Backend acceptance tests**

Test complete scenarios such as:

1. Upload a valid dataset.

2. Create a workflow execution.

3. Dispatch the background task.

4. Process the transactions.

5. Verify persisted records.

6. Verify execution progress and final state.

Also test:

- Invalid rows

- Duplicate imports

- Worker failure

- Retry behavior

- Partial imports

- Cooperative cancellation

- SSE reconnection

### **Frontend unit tests**

Test:

- Signal Stores

- Data-access services

- SSE event handling

- Form validation

- Derived state

- Component behavior

- HTTP error handling

### **Frontend end-to-end tests**

Use Playwright to test:

- Dashboard loading

- File upload

- Workflow execution

- Execution monitoring

- Failed execution retry

- Filtering and pagination

- Authentication, after implementation

Do not prioritize an arbitrary coverage percentage over meaningful testing. Explain the difference between unit, integration, acceptance and end-to-end tests.

## **17. Logging and observability**

Implement structured backend logging.

Include contextual fields such as:

- Timestamp

- Log level

- Service name

- Correlation ID

- Execution ID

- Import batch ID

- Processing step

- Error type

Propagate correlation identifiers from HTTP requests to background tasks.

Never log:

- Passwords

- Authentication tokens

- Secrets

- Complete uploaded financial datasets

- Unnecessary personal information

Expose liveness and readiness endpoints.

Readiness should reflect dependencies required for the relevant service to operate correctly.

Introduce metrics incrementally:

- Request count

- Request duration

- Error rate

- Active tasks

- Queue depth

- Processing throughput

- Worker failures

- Database connection usage

Prometheus and Grafana may be introduced during a later observability phase.

Do not introduce a full observability stack before core workflows function.

## **18. Docker and infrastructure**

Use Docker Compose for development infrastructure.

Start with services for:

```text
postgres
redis
```

During initial development, allow Angular and FastAPI to run directly on the Ubuntu server so their development workflows remain straightforward.

Later expand Docker Compose to include:

```text
web
api
worker
scheduler
postgres
redis
```

Use a dedicated project network.

Configure:

- Persistent PostgreSQL volumes

- Persistent upload storage

- Health checks

- Environment variables

- Restart policies appropriate to the environment

- Service dependencies

- Resource-aware worker concurrency

The API and worker must share access to uploaded files.

Initially use a shared local volume.

Document how object storage such as Amazon S3 could replace the shared volume in a distributed deployment.

Do not expose PostgreSQL or Redis to the local network unnecessarily.

When host access is required during development, bind infrastructure ports to localhost where appropriate.

Do not expose these services to the public internet.

Use .env.example to document configuration.

Never commit actual secrets.

## **19. NGINX integration**

Prepare a project-specific NGINX configuration in:

infrastructure/nginx/

The production frontend should be served as compiled Angular static assets.

NGINX should:

- Serve the Angular application.

- Support SPA route fallback.

- Proxy API requests to FastAPI.

- Proxy SSE requests.

- Disable proxy buffering for SSE endpoints.

- Configure appropriate streaming timeouts.

- Configure upload size limits.

- Enable compression where appropriate.

- Configure browser caching for hashed assets.

- Avoid long-lived caching of index.html.

- Add appropriate security headers.

Ensure SSE connections are not delayed by inappropriate buffering or compression.

Validate the NGINX configuration before reloading it.

Do not overwrite existing NGINX virtual hosts or interfere with other applications already running on the home server.

Initially keep the application accessible within the local network.

Do not configure public internet exposure or router port forwarding without explicit approval.

## **20. CI/CD**

Use GitHub Actions.

Implement an initial CI pipeline that:

1. Checks out the repository.

2. Installs the correct Node.js version.

3. Installs JavaScript dependencies using the lockfile.

4. Installs the correct Python version and dependencies.

5. Configures isolated test infrastructure.

6. Runs frontend linting.

7. Runs backend linting.

8. Runs frontend tests.

9. Runs backend tests.

10. Runs type checking.

11. Builds frontend artifacts.

12. Validates backend packaging.

13. Builds container images in a later phase.

Use Nx affected commands where the project graph and CI history support them correctly.

Do not assume Nx can infer dependencies between Python modules and frontend libraries automatically.

Configure explicit project dependencies where required.

Introduce automated deployment only after manual deployment has been successfully tested.

Do not require exposing the home server's SSH port publicly.

Discuss safer deployment options, such as a self-hosted runner or an outbound authenticated deployment mechanism, before implementing them.

## **21. Future cloud architecture**

After completing the locally hosted version, document how it could be migrated to AWS.

Potential AWS services:

- Amazon S3 for uploaded files

- Amazon RDS for PostgreSQL

- Amazon ElastiCache for Redis

- Amazon ECS and Fargate for API and worker containers

- Amazon ECR for container images

- Application Load Balancer

- Amazon CloudWatch for logs and metrics

- AWS Secrets Manager

- IAM for service permissions

These are proposed learning options, not mandatory dependencies.

Compare local infrastructure components with their managed cloud equivalents.

Introduce Terraform for provisioning infrastructure in a future phase.

- Explain:

- Terraform providers

- Resources

- Variables

- Outputs

- Modules

- State

- Plan

- Apply

- Destroy

- Remote state

- Infrastructure drift

Do not provision paid AWS resources without explicit approval.

Provide cost-awareness documentation before any real cloud deployment.

## **22. Security requirements**

Follow secure development practices from the beginning.

Implement or account for:

- Server-side input validation

- SQL injection prevention

- Cross-site scripting prevention

- CSRF prevention when applicable

- Restricted CORS configuration

- File upload validation

- Upload size restrictions

- Safe file storage paths

- Rate limiting where appropriate

- Secret management

- Authorization enforcement

- Dependency vulnerability checks

- Safe error responses

- Least privilege

- Non-root production containers

Treat uploaded files as untrusted input.

Do not execute uploaded file contents.

Avoid CSV formula injection when exporting data for spreadsheet applications.

Never expose database credentials or internal stack traces in frontend responses.

## **23. Documentation**

Maintain a README containing:

- Project overview

- Technology stack

- Architecture overview

- Prerequisites

- Installation instructions

- Environment configuration

- Development commands

- Database migration commands

- Test commands

- Docker commands

- Deployment instructions

Maintain additional documentation under docs/.

Create Architecture Decision Records for significant decisions, such as:

```text
ADR-001: Nx for polyglot monorepo management
ADR-002: FastAPI as the backend framework
ADR-003: PostgreSQL as the source of truth
ADR-004: Celery and Redis for background processing
ADR-005: SSE for real-time notifications
ADR-006: Batch processing strategy
ADR-007: Workflow execution state machine
ADR-008: OpenAPI-generated frontend contracts
ADR-009: Authentication architecture
```

Each ADR should explain:

- Context

- Decision

- Considered alternatives

- Advantages

- Disadvantages

- Consequences

Include Mermaid architecture diagrams and sequence diagrams.

Maintain a glossary of important backend and DevOps terminology.

## **24. Implementation phases**

Follow these phases in order.

Do not implement every phase at once.

### **Phase 0 — Environment verification**

Inspect:

- Ubuntu version

- Available memory

- Available disk space

- Node.js version

- npm version

- Python version

- Git configuration

- Docker availability

- Docker Compose availability

- Available network ports

Do not reinstall existing working tools unnecessarily.

Explain which additional dependencies are required.

Do not modify existing projects.

### **Phase 1 — Monorepo foundation**

- Initialize the Nx workspace.

- Generate the Angular application.

- Create the Python FastAPI project.

- Configure Python dependency management.

- Configure Nx project targets.

- Configure TypeScript strict mode.

- Configure linting and formatting.

- Configure Git ignore rules.

- Create initial README.

- Create a FastAPI health endpoint.

- Configure Angular development proxy.

- Display backend connection status in Angular.

- Verify frontend and backend communication.

- Add a minimal test for each application.

Acceptance criteria:

- Angular application starts through Nx.

- Python backend starts through Nx.

- Angular can call the FastAPI health endpoint.

- Swagger UI is accessible.

- Frontend and backend tests execute successfully.

- Nx project graph recognizes both applications.

- No database or message broker is required yet.

### **Phase 2 — Frontend application shell**

- Install compatible UI dependencies.

- Configure styling.

- Configure application themes.

- Create MainLayout.

- Implement sidebar and header.

- Configure lazy-loaded routes.

- Create dashboard with clearly identified mock data.

- Introduce initial feature libraries.

- Add navigation and responsive behavior.

### **Phase 3 — PostgreSQL integration**

- Configure PostgreSQL through Docker Compose.

- Configure SQLAlchemy.

- Configure Alembic.

- Create initial database models.

- Create migrations.

- Implement repository and service layers.

- Implement initial API endpoints.

- Generate the OpenAPI client.

- Replace relevant frontend mock data with real API data.

### **Phase 4 — Trading data ingestion**

- Implement synthetic data generator.

- Implement CSV upload endpoint.

- Implement safe file storage.

- Implement trading data validation.

- Implement decimal calculations.

- Implement database persistence.

- Implement import history.

- Implement import error inspection.

- Introduce streaming file reads and batch processing.

- Add ingestion tests.

Start with a small dataset and a directly invoked processing service before introducing background task orchestration.

### **Phase 5 — Background workers**

- Configure Redis.

- Configure Celery.

- Implement background ingestion.

- Introduce workflow execution entities.

- Implement execution state machine.

- Implement progress persistence.

- Implement failure handling.

- Implement idempotency.

- Implement retries.

- Implement cooperative cancellation.

- Add worker integration tests.

### **Phase 6 — Real-time communication**

- Implement Redis Pub/Sub notifications.

- Implement SSE endpoints.

- Implement frontend SSE service.

- Integrate SSE with Signal Stores.

- Update workflow progress in real time.

- Implement reconnection.

- Implement authoritative state synchronization.

- Implement connection status indicators.

### **Phase 7 — Complete business functionality**

- Implement workflow definitions.

- Implement execution details.

- Implement workflow step tracking.

- Implement failed record inspection.

- Complete dashboard analytics.

- Implement trades table.

- Implement server-side filtering and pagination.

- Introduce recurring schedules.

- Implement scheduler duplicate protection.

### **Phase 8 — Authentication and authorization**

- Implement user models.

- Implement authentication endpoints.

- Implement secure session or token handling.

- Implement backend authorization.

- Implement AuthStore.

- Implement route guards.

- Implement permission-based UI behavior.

- Secure SSE connections.

- Add authentication and authorization tests.

### **Phase 9 — Performance and reliability**

- Generate large datasets.

- Benchmark 1,000 records.

- Benchmark 10,000 records.

- Benchmark 100,000 records.

- Benchmark 1,000,000 records where server resources allow.

- Measure memory consumption.

- Measure database throughput.

- Investigate query execution plans.

- Optimize batch sizes.

- Optimize worker concurrency.

- Improve retry and recovery behavior.

- Test interrupted processing.

- Test duplicate deliveries.

- Test SSE reconnection.

- Document actual results and limitations.

### **Phase 10 — Containerization**

- Create backend Dockerfile.

- Create frontend Dockerfile.

- Containerize workers.

- Containerize scheduler.

- Configure complete Docker Compose environment.

- Configure persistent volumes.

- Configure service health checks.

- Verify restart behavior.

- Verify data persistence.

### **Phase 11 — Home server deployment**

- Create production builds.

- Configure a dedicated NGINX virtual host.

- Configure API proxying.

- Configure SSE proxying.

- Configure caching.

- Configure compression.

- Configure security headers.

- Deploy to the Ubuntu server.

- Verify LAN access.

- Verify service recovery after reboot.

Do not interfere with existing deployed applications.

### **Phase 12 — CI/CD**

- Configure GitHub Actions.

- Configure automated testing.

- Configure build verification.

- Configure container image builds.

- Document deployment process.

- Implement a safe deployment strategy after approval.

### **Phase 13 — Advanced infrastructure**

- Introduce Prometheus and Grafana if justified.

- Document AWS deployment architecture.

- Create Terraform learning examples.

- Introduce object storage abstraction.

- Evaluate MongoDB as an optional extension if a concrete use case exists.

- Evaluate durable event streaming if required.

Do not add technologies merely because they are popular.

## **25. General engineering requirements**

Follow:

- SOLID principles

- DRY where appropriate

- KISS

- YAGNI

- Separation of concerns

- Composition over inheritance

- Explicit dependency management

- Strong typing

- Clear naming

- Small, understandable functions

- Meaningful error handling

Avoid:

- Overengineering

- Premature optimization

- Excessive abstraction

- Unnecessary microservices

- Circular dependencies

- Giant service classes

- Business logic inside HTTP controllers

- Unbounded in-memory collections

- Unbounded task retries

- Hardcoded secrets

- Unnecessary global state

- Ignoring errors

- Silent data loss

- Dependencies without a clear purpose

Prefer a modular monolith with independently running background workers over a microservice architecture for the initial version.

## **26. Phase completion protocol**

At the end of each phase, provide:

1. Summary of completed functionality.

2. Updated project directory structure.

3. Explanation of architectural decisions.

4. Explanation of new backend concepts.

5. Commands required to run the application.

6. Commands required to execute tests.

7. Actual test results.

8. Known limitations.

9. Potential improvements.

10. Acceptance criteria checklist.

11. Suggested Git commit message.

12. Recommended next phase.

Clearly distinguish implemented functionality from planned functionality. Do not claim that tests pass unless they have actually been executed successfully.

If an operation fails, explain the failure and propose a fix rather than silently bypassing it.

Do not automatically commit or push changes without my approval.

## **27. Initial task**

Start with Phase 0 and Phase 1 only.

First inspect the development environment and current directory.

Then propose the exact Nx workspace initialization strategy, Python package structure and dependency management approach.

Explain how Nx will coordinate an Angular application and a Python FastAPI application within the same repository.

Initialize the monorepo and implement the smallest functional vertical slice:

```text
Angular component
    → Angular HTTP service
    → Development proxy
    → FastAPI endpoint
    → Pydantic response
    → Angular component
```

The backend should expose a health endpoint returning a response similar to:

```json
{
  "status": "healthy",
  "service": "tradeflow-api",
  "version": "0.1.0"
}
```

The Angular frontend should display whether the backend is connected.

Include basic automated tests for both applications.

Do not install PostgreSQL, Redis, Celery or additional infrastructure during Phase 1.

Once the acceptance criteria are satisfied, stop and present the Phase 1 completion report for my review.

We will proceed to the next phase together.

