import { HOURS_PER_DAY } from "./policy.js";
import { hoursSince } from "./format.js";

export function isOverdueFor(createdAt, nowText, status) {
  if (status === "done") {
    return false;
  }

  return hoursSince(createdAt, nowText) >= HOURS_PER_DAY;
}
