import { resolveAction } from "./workflow";
describe("workflow actions", () => {
  it("maps valid actions to a status", () => { expect(resolveAction(Object.keys({"confirm": "confirmed", "start_preparing": "preparing", "mark_ready": "ready", "serve": "served", "complete": "completed", "cancel": "cancelled"})[0])).toBe(Object.values({"confirm": "confirmed", "start_preparing": "preparing", "mark_ready": "ready", "serve": "served", "complete": "completed", "cancel": "cancelled"})[0]); });
  it("rejects unsupported actions", () => { expect(() => resolveAction("not-a-real-action")).toThrow("Unsupported workflow action"); });
});
