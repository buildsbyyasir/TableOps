# TableOps domain tool

Order total calculator: Calculate restaurant order subtotal, discount, tax, tip, and final total.

Endpoint: `POST /api/tools/execute` with `{"tool": "order_total", "input": {"subtotal": 84, "discountAmount": 5, "taxRatePct": 8, "tipPct": 10}}`. Authenticated workspace token required.
