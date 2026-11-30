export const transitions: Record<string, string> = {
  "confirm": "confirmed",
  "start_preparing": "preparing",
  "mark_ready": "ready",
  "serve": "served",
  "complete": "completed",
  "cancel": "cancelled"
};
export function resolveAction(action: string): string {
  const next = transitions[action];
  if (!next) throw new Error(`Unsupported workflow action: ${action}`);
  return next;
}
