export const tools = [
  {
    "key": "order_total",
    "name": "Order total calculator",
    "description": "Calculate restaurant order subtotal, discount, tax, tip, and final total.",
    "fields": [
      {
        "key": "subtotal",
        "label": "Subtotal",
        "type": "number",
        "default": 84
      },
      {
        "key": "discountAmount",
        "label": "Discount amount",
        "type": "number",
        "default": 5
      },
      {
        "key": "taxRatePct",
        "label": "Tax rate (%)",
        "type": "number",
        "default": 8
      },
      {
        "key": "tipPct",
        "label": "Tip (%)",
        "type": "number",
        "default": 10
      }
    ]
  }
] as const;
