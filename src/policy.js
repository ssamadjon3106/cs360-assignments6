export const HOURS_PER_DAY = 24;
export const MILLISECONDS_PER_HOUR = 3_600_000;
export const MEDIUM_PRIORITY_AGE_HOURS = HOURS_PER_DAY;
export const HIGH_PRIORITY_AGE_HOURS = 72;

export const STATUS_RANK = {
  open: 1,
  "in-progress": 2,
  blocked: 3,
  review: 4,
  done: 5,
};

export const STATUS_LABEL = {
  open: "Open",
  "in-progress": "In progress",
  blocked: "Blocked",
  review: "Review",
  done: "Done",
};

export const PRIORITY_LABEL = {
  low: "LOW",
  medium: "MEDIUM",
  high: "HIGH",
};

export const PRIORITY_RANK = {
  [PRIORITY_LABEL.low]: 1,
  [PRIORITY_LABEL.medium]: 2,
  [PRIORITY_LABEL.high]: 3,
};
