# Aggregetsu System Architecture

## Status

Status: Proposed

This document describes Aggregetsu's target architecture.
Application components have not yet been implemented.

## Architectural Overview

Aggregetsu is a personal finance aggregation and analytics
platform organized as an Nx monorepo.

The system consists of:

1. A Vue 3 frontend.
2. A modular FastAPI backend.
3. A Python data-processing worker.
4. Shared Python and TypeScript packages.
5. A PostgreSQL database.
6. External financial data integrations.

Plaid is the planned primary financial data provider.

## System Components

### Frontend Architecture

Aggregetsu uses React 19 and TypeScript.

The frontend is managed through Nx and uses Vite
for development and production builds.

React Router 7 handles application routing with
server-side rendering disabled.

Zustand manages lightweight client-side state.

Vitest and React Testing Library provide frontend
testing capabilities.

The frontend communicates with the planned
Python/FastAPI backend through HTTP APIs.

Frontend application: apps/web/

### Backend API

Location: `apps/api/`

Technology:
- Python
- FastAPI
- Pydantic
- SQLAlchemy
- Alembic

Architecture: Modular monolith

Responsibilities:
- API endpoints
- Authentication and authorization
- Business logic
- Financial account management
- Transaction retrieval
- Analytics endpoints
- Initiating data ingestion jobs

The backend is organized into business-domain modules.

### Data Processing Worker

Location: `apps/worker/`

Technology:
- Python
- uv
- Pandas

Responsibilities:
- Financial data ingestion
- Data validation
- Transaction normalization
- Background processing
- Pipeline execution
- Error handling and retries

The worker is designed to run independently from the API.

The job queue and scheduling technologies have not yet
been selected.

### Shared Packages

Location: `packages/`

Planned packages:

- `ui/`: Reusable frontend components.
- `ingestion/`: Financial data ingestion logic.
- `transformations/`: Data cleaning and normalization.
- `analytics/`: Financial calculations and reporting.

Shared packages should contain reusable functionality
rather than application-specific orchestration.

### Database

Technology: PostgreSQL

Responsibilities:
- User records
- Financial institutions
- Financial accounts
- Transactions
- Data synchronization metadata
- Application configuration

SQLAlchemy provides database access.

Alembic manages schema migrations.

### External Data Providers

Primary planned provider: Plaid

Responsibilities:
- Financial institution connections
- Authorized account information retrieval
- Transaction data retrieval
- Incremental synchronization

Provider integrations should be abstracted behind
internal interfaces.

This allows additional providers to be introduced
without changing core application logic.

## Data Flow

### Financial Account Connection

1. A user initiates an account connection in the frontend.
2. The frontend requests a connection session from the API.
3. The API initiates the provider-specific connection flow.
4. The user authorizes access through the provider.
5. The backend securely stores the resulting provider credentials or tokens.
6. The system schedules initial account synchronization.

### Financial Data Ingestion

1. An ingestion job is initiated.
2. The worker retrieves authorized financial data.
3. Raw data is validated.
4. Records are normalized into internal data models.
5. Data quality checks are performed.
6. Valid records are persisted in PostgreSQL.
7. Synchronization metadata is updated.
8. Processing results are recorded for monitoring.

### Financial Analytics

1. Financial data is retrieved from PostgreSQL.
2. Analytical calculations are performed.
3. Results are exposed through the API.
4. The frontend presents dashboards and visualizations.

## Security

Security principles:

- Never store users' financial institution passwords.
- Encrypt sensitive provider tokens.
- Use secure authentication and authorization.
- Apply least-privilege access controls.
- Protect sensitive financial information in logs.
- Use HTTPS for external communication.
- Keep secrets outside version control.

Detailed security implementation decisions will be
documented separately.

## Deployment Architecture

Planned infrastructure:

- Docker containers
- AWS cloud services
- Terraform infrastructure definitions
- GitHub Actions CI/CD

The specific AWS services and deployment topology
have not yet been finalized.

## Architectural Principles

1. Maintain a modular monolithic backend.
2. Keep data processing logically separate from API requests.
3. Use shared packages for reusable functionality.
4. Prefer explicit interfaces between components.
5. Design ingestion pipelines for idempotency.
6. Treat data quality as a core requirement.
7. Keep infrastructure reproducible.
8. Avoid unnecessary distributed-system complexity.

## Future Considerations

Potential future capabilities:

- Apache Airflow orchestration
- dbt transformations
- Dedicated analytical storage
- Distributed data processing
- Event-driven ingestion
- Additional financial data providers

These technologies will be introduced only when
requirements justify their complexity.