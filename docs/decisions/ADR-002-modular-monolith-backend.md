# ADR-002: Modular Monolith Backend Architecture

## Status

Accepted

## Context

Aggregetsu requires a backend capable of supporting:

- User authentication and authorization
- Financial institution integrations
- Financial account management
- Transaction management
- Financial analytics
- Data ingestion and synchronization

The application must remain maintainable as its
functionality expands.

Two primary architectural approaches were considered:

1. Microservices architecture
2. Modular monolithic architecture

Microservices provide independent deployment and
scaling capabilities but introduce additional
operational complexity.

Aggregetsu is initially being developed by a
single developer.

## Decision

Aggregetsu will use a modular monolithic backend
implemented with Python and FastAPI.

The backend will be deployed as a single API
application while maintaining clear internal
boundaries between business domains.

Planned modules include:

- Users
- Authentication
- Financial institutions
- Accounts
- Transactions
- Analytics
- Ingestion

Each module should encapsulate its own:

- API routes
- Business logic
- Data models
- Validation schemas
- Database access
- Tests

A separate Python worker will eventually handle
background data-processing workloads.

The worker will share reusable Python packages
with the API but will remain independently deployable.

## Alternatives Considered

### Microservices Architecture

Each business domain could operate as an
independently deployed service.

Advantages:
- Independent scaling
- Independent deployment
- Stronger service isolation
- Flexibility in technology selection

Disadvantages:
- Increased infrastructure complexity
- Network communication overhead
- More complicated testing
- Distributed transaction challenges
- Additional monitoring requirements
- Higher operational burden

### Unstructured Monolith

All backend functionality could exist within
a single application without explicit modules.

Advantages:
- Minimal initial setup
- Straightforward deployment

Disadvantages:
- Poor separation of responsibilities
- Increased coupling
- Reduced maintainability
- More difficult future service extraction

## Consequences

### Positive

- Simpler development and deployment
- Clear business-domain boundaries
- Easier debugging and testing
- Lower initial infrastructure complexity
- Shared database transactions
- Ability to extract services later

### Negative

- API modules share a deployment lifecycle
- Independent scaling of API modules is limited
- Module boundaries require discipline
- Poorly managed dependencies could create coupling

## Future Considerations

Individual components may be extracted into
microservices if justified by:

- Independent scaling requirements
- Different deployment lifecycles
- Fault isolation requirements
- Team ownership boundaries
- Specialized infrastructure needs

Microservices will not be introduced solely
for architectural complexity or experimentation.

## Implementation

The planned backend location is:

`apps/api/`

The planned worker location is:

`apps/worker/`

Reusable Python functionality will reside in:

`packages/`

The initial implementation will prioritize
the FastAPI application.

The worker will be introduced when background
data ingestion requirements justify it.