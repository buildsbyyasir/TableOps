export const project = {
  "name": "TableOps",
  "tagline": "Coordinate restaurant service from table to kitchen.",
  "description": "A restaurant operations tool for orders, menus, dining tables, reservations, kitchen tickets, and service status.",
  "entity": "Order",
  "plural": "Orders",
  "statuses": [
    "new",
    "confirmed",
    "preparing",
    "ready",
    "served",
    "completed",
    "cancelled"
  ],
  "defaultStatus": "new",
  "actions": [
    {
      "key": "confirm",
      "label": "Confirm",
      "status": "confirmed"
    },
    {
      "key": "start_preparing",
      "label": "Start Preparing",
      "status": "preparing"
    },
    {
      "key": "mark_ready",
      "label": "Mark Ready",
      "status": "ready"
    },
    {
      "key": "serve",
      "label": "Serve",
      "status": "served"
    },
    {
      "key": "complete",
      "label": "Complete",
      "status": "completed"
    },
    {
      "key": "cancel",
      "label": "Cancel",
      "status": "cancelled"
    }
  ],
  "fields": [
    {
      "key": "orderNumber",
      "label": "Order number",
      "type": "text"
    },
    {
      "key": "tableName",
      "label": "Table",
      "type": "text"
    },
    {
      "key": "orderType",
      "label": "Order type",
      "type": "text"
    },
    {
      "key": "subtotal",
      "label": "Subtotal",
      "type": "number"
    },
    {
      "key": "paymentStatus",
      "label": "Payment status",
      "type": "text"
    },
    {
      "key": "kitchenStation",
      "label": "Kitchen station",
      "type": "text"
    }
  ],
  "children": [
    "Menu items",
    "Dining tables",
    "Reservations",
    "Order lines",
    "Kitchen tickets"
  ],
  "delegate": "order"
} as const;
