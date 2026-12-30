# Aggregetsu

## Overview

Aggregetsu is a personal finance aggregation and
analytics platform designed to help users consolidate,
process, and analyze their financial information.

## Project Goals

- Aggregate financial data from multiple sources.
- Normalize and validate financial transactions.
- Provide financial dashboards and analytics.
- Support extensible data ingestion pipelines.
- Establish reliable, maintainable data workflows.

## Financial Data Sources

### Primary Provider
- Plaid (planned)

### Integration Goals
- Connect supported financial institutions.
- Retrieve authorized account and transaction data.
- Normalize external financial data into internal models.
- Support incremental data synchronization.
- Maintain extensibility for additional data providers.

### Security Principles
- Never store financial institution credentials.
- Protect provider access tokens and sensitive financial data.
- Apply least-privilege access controls.
- Avoid exposing sensitive information in application logs.

## Planned Architecture

Aggregetsu uses an Nx monorepo containing:

- Vue 3 frontend application.
- Python FastAPI backend API.
- Python background processing worker.
- Shared application and data-processing packages.
- PostgreSQL database.
- Version-controlled cloud infrastructure.

The backend API follows a modular monolith architecture.

## Technology Stack

### Frontend
- Vue 3
- TypeScript
- Vite
- Pinia
- Vue Router
- Vitest

### Backend
- Python 3.13
- FastAPI
- Pydantic
- SQLAlchemy
- Alembic
- pytest

### Data Engineering
- Python
- SQL
- Pandas
- PostgreSQL

Future technologies may include:
- Apache Airflow
- dbt
- Apache Spark
- Apache Kafka

### Development and Infrastructure
- Nx
- pnpm
- uv
- Docker
- Docker Compose
- GitHub Actions
- Terraform
- AWS

## Development Principles

1. Build incrementally, one phase at a time.
2. Prefer maintainable architecture over unnecessary complexity.
3. Keep application components modular.
4. Treat data quality and validation as core requirements.
5. Automate testing and deployment where appropriate.
6. Document important architectural decisions.
7. Keep project documentation synchronized with implementation.

## Repository

GitHub: https://github.com/dashahaii/aggregetsu

License: MIT