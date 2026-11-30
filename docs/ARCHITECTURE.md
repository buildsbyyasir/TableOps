# Architecture — TableOps

Browser UI → NestJS API → JWT guard → tenant-scoped service → Prisma → MySQL. Each organization owns its records, related records, and activity events. The project config defines valid statuses, actions, fields, and related module types.

## Workflow
new → confirmed → preparing → ready → served → completed → cancelled

## Related modules
Menu items, Dining tables, Reservations, Order lines, Kitchen tickets


## Python analytics service

A private FastAPI sidecar in `python-service/` implements the domain calculator and product-specific analytics. The authenticated NestJS API calls it using `PYTHON_SERVICE_URL`; the browser never calls the Python service directly.
