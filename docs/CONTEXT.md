# Aggregetsu Development Context

## Purpose

This document provides persistent development context
for Microsoft 365 Copilot.

It should be updated whenever meaningful project
progress occurs.

## Project Identity

Name: Aggregetsu

Description:
Personal finance aggregation and analytics platform.

Repository:
https://github.com/dashahaii/aggregetsu

License: MIT

## Current Development State

Current Phase:
Phase 2 - Project Documentation

Current Task:
Establish persistent development documentation.

Implementation Status:
Repository foundation initialized.
Application development has not started.

## Architecture Summary

Monorepo:
Nx

Frontend:
Vue 3 + TypeScript

Backend:
Python + FastAPI

Backend Architecture:
Modular monolith

Data Processing:
Separate Python worker (planned)

Database:
PostgreSQL (planned)

Primary Financial Data Provider:
Plaid (planned)

Cloud:
AWS (planned)

## Development Environment

Operating System:
macOS on Apple Silicon

Node.js:
26.15.1

pnpm:
12.31.0

Nx:
24.2.1

Python:
3.13.18 (uv-managed)

uv:
0.14.0

Docker:
29.10.2

Docker Compose:
5.8.1

## Completed Work

- Created GitHub repository.
- Configured Git locally.
- Installed and configured development tools.
- Initialized pnpm workspace.
- Initialized Nx workspace.
- Established monorepo directory structure.
- Created initial project documentation.
- Documented architecture decisions.

## Current Repository Structure

- apps/
- packages/
- pipelines/
- infra/
- tools/
- docs/
- .github/

## Important Decisions

ADR-001:
Use an Nx-managed monorepo.

ADR-002:
Use a modular FastAPI monolith with a separate
Python worker for background processing.

## Development Rules

1. Work incrementally, one phase at a time.
2. Explain technical decisions before implementation.
3. Do not assume undocumented functionality exists.
4. Use repository documentation as the source of truth.
5. Verify functionality before marking tasks complete.
6. Update project context at the end of each session.
7. Keep architectural decisions documented.
8. Do not generate a prebuilt starter ZIP.

## Next Steps

1. Complete project documentation.
2. Commit documentation changes.
3. Initialize the Vue frontend.
4. Configure frontend tooling and Nx integration.

## Session Handoff Instructions

When resuming development:

1. Read this document.
2. Review docs/ROADMAP.md.
3. Review relevant architecture documents.
4. Review applicable ADRs.
5. Review docs/development/DEVELOPMENT_LOG.md.
6. Identify the current development phase.
7. Continue with the next incomplete task.

Do not assume the project has progressed beyond
the implementation status documented here.