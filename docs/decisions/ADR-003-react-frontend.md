# ADR-003: React Frontend Architecture

## Status

Accepted

## Context

Aggregetsu requires a maintainable frontend for its
personal finance dashboard.

The original architecture proposed Vue 3.

Before frontend implementation began, the decision
was made to adopt React instead.

The frontend must integrate with the existing Nx
monorepo and communicate with a Python/FastAPI backend.

## Decision

Aggregetsu will use the following frontend stack:

- React 19
- TypeScript
- Vite
- React Router 7
- Zustand
- Vitest
- React Testing Library
- ESLint

The application will be located at:

`apps/web/`

React Router will operate with server-side rendering
disabled (`ssr: false`).

The frontend will use feature-based directory
organization.

The Python/FastAPI backend will remain responsible
for business logic, financial data processing,
and API endpoints.

## Rationale

React was selected to provide:

- A widely adopted frontend ecosystem.
- Strong TypeScript integration.
- Compatibility with Nx.
- Flexible component architecture.
- Access to established frontend libraries.

Vite was selected for development and production builds.

Zustand was selected for lightweight client-side state
management.

Vitest was selected for frontend unit testing.

## Consequences

### Positive

- Standardized React development environment.
- Nx-managed frontend builds and testing.
- Clear separation between frontend and backend.
- Extensible feature-based application structure.

### Trade-offs

- React requires explicit choices for state management
  and application architecture.
- Additional frontend dependencies must be maintained.
- React Router framework-mode conventions must be
  understood and followed.

## Implementation

The React frontend was initialized during Phase 3.

Verified functionality includes:

- Nx project registration
- Production build
- Development server
- TypeScript validation
- ESLint validation
- Vitest execution
- Zustand state management tests

## Related Decisions

- ADR-001: Monorepo Architecture
- ADR-002: Modular Monolith Backend