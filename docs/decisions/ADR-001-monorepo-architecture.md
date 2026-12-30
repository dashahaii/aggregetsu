# ADR-001: Monorepo Architecture

## Status

Accepted

## Context

Aggregetsu is a personal finance aggregation and
analytics platform consisting of multiple application
components.

The planned system includes:

- Vue 3 frontend
- FastAPI backend
- Python data-processing worker
- Shared application libraries
- Data engineering pipelines
- Cloud infrastructure

These components use different languages and tools
but belong to the same product.

We need a repository architecture that supports:

- Centralized source control
- Consistent development workflows
- Shared code
- Automated builds and testing
- Independent application deployments
- Long-term maintainability

## Decision

Aggregetsu will use an Nx-managed monorepo.

The repository will organize code into:

- `apps/`: Deployable applications
- `packages/`: Shared libraries
- `pipelines/`: Data pipeline definitions
- `infra/`: Infrastructure configuration
- `tools/`: Development utilities
- `docs/`: Project documentation

Nx will coordinate builds, tests, and other
development tasks across the repository.

pnpm will manage JavaScript and TypeScript
dependencies.

uv will manage Python dependencies and
virtual environments.

## Alternatives Considered

### Multiple Repositories

Each application could have its own Git repository.

Advantages:
- Independent repository permissions
- Independent version histories
- Smaller individual repositories

Disadvantages:
- More complicated cross-project changes
- Additional coordination for shared code
- Fragmented development workflows

### Monorepo Without Nx

A monorepo could use individual package managers
and custom scripts without centralized orchestration.

Advantages:
- Simpler initial configuration
- Fewer development dependencies

Disadvantages:
- More manual build coordination
- No unified dependency-aware task orchestration
- Additional scripting as the project grows

## Consequences

### Positive

- Centralized source control
- Consistent project organization
- Shared dependency management conventions
- Unified development commands
- Support for automated CI/CD
- Easier cross-component changes

### Negative

- Additional Nx configuration
- Mixed Python and TypeScript tooling
- More complex workspace configuration
- Developers must understand monorepo conventions

## Implementation

The repository has been initialized with:

- Nx 24.2.1
- pnpm
- uv
- Standardized monorepo directories

Application-specific Nx projects will be configured
as development progresses.