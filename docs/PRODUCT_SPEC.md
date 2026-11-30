# Product specification — TableOps

A restaurant operations tool for orders, menus, dining tables, reservations, kitchen tickets, and service status.

## Core modules
- Order workspace and its status lifecycle.
- Menu items, Dining tables, Reservations, Order lines, Kitchen tickets.
- Dashboard counts, recent records, activity history.
- Search, status filtering, pagination, detail view.
- Related record creation/deletion and status actions.

## Initial statuses
new, confirmed, preparing, ready, served, completed, cancelled

## Custom fields
orderNumber: Order number (text), tableName: Table (text), orderType: Order type (text), subtotal: Subtotal (number), paymentStatus: Payment status (text), kitchenStation: Kitchen station (text)
