import { runDomainTool } from "./tools.logic";

describe("TableOps business logic", () => {
  it("returns a valid result for the demo input", () => {
    const result = runDomainTool("order_total", {subtotal:100,discountAmount:10,taxRatePct:10,tipPct:10});
    expect(result).toBeDefined();
  });

  it("rejects invalid input", () => {
    expect(runDomainTool("order_total",{subtotal:100,discountAmount:101,taxRatePct:10,tipPct:10})).toThrow();
  });

  it("rejects unknown tool keys", () => {
    expect(() => runDomainTool("unknown_tool", {})).toThrow("Unknown tool.");
  });
});
