import { formatAge, hoursSince } from "./format.js";
import { isOverdueFor } from "./week.js";

const statusRank = {
  open: 1,
  "in-progress": 2,
  blocked: 3,
  review: 4,
  done: 5,
};

function statusLabel(st) {
  if (st === "in-progress") {
    return "In progress";
  }
  if (st === "blocked") {
    return "Blocked";
  }
  if (st === "review") {
    return "Review";
  }
  if (st === "done") {
    return "Done";
  }
  return "Open";
}

function countRequests(requests, nowText) {
  let n = 0;
  let open = 0;
  let inProgress = 0;
  let blocked = 0;
  let review = 0;
  let done = 0;
  let overdue = 0;

  for (const item of requests) {
    n += 1;
    if (item.status === "open") {
      open += 1;
    } else if (item.status === "in-progress") {
      inProgress += 1;
    } else if (item.status === "blocked") {
      blocked += 1;
    } else if (item.status === "review") {
      review += 1;
    } else if (item.status === "done") {
      done += 1;
    }
    if (isOverdueFor(item.createdAt, nowText, item.status)) {
      overdue += 1;
    }
  }

  return { n, open, inProgress, blocked, review, done, overdue };
}

function buildReportRows(requests, nowText) {
  const d = [];

  for (const item of requests) {
    const age = hoursSince(item.createdAt, nowText);
    if (Number.isNaN(age)) {
      throw new Error(`Invalid date in request ${item.id}`);
    }

    let x;
    if (item.impact === "high") {
      x = "HIGH";
    } else if (age >= 72) {
      x = "HIGH";
    } else if (item.impact === "medium" || age >= 24) {
      x = "MEDIUM";
    } else {
      x = "LOW";
    }

    d.push({
      id: item.id,
      priority: x,
      priorityRank: x === "HIGH" ? 3 : x === "MEDIUM" ? 2 : 1,
      age,
      status: item.status,
      title: item.title,
    });
  }

  return d;
}

function sortReportRows(d) {
  return d.sort((left, right) => {
    if (left.priorityRank !== right.priorityRank) {
      return right.priorityRank - left.priorityRank;
    }
    if (left.age !== right.age) {
      return right.age - left.age;
    }
    return statusRank[left.status] - statusRank[right.status];
  });
}

function formatReport({ n, open, inProgress, blocked, review, done, overdue }, d) {
  const reportLines = [
    "MAINTENANCE REPORT",
    `Total: ${n}`,
    `Open: ${open}`,
    `In progress: ${inProgress}`,
    `Blocked: ${blocked}`,
    `Review: ${review}`,
    `Done: ${done}`,
    `Overdue: ${overdue}`,
    "--",
    ...d.map((item) =>
      [
        item.id,
        item.priority,
        statusLabel(item.status),
        formatAge(item.age),
        item.title,
      ].join(" | "),
    ),
  ];

  return reportLines.join("\n").trimEnd();
}

export function buildMaintenanceReport(requests, nowText) {
  if (!Array.isArray(requests)) {
    throw new TypeError("requests must be an array");
  }

  const counts = countRequests(requests, nowText);
  const rows = sortReportRows(buildReportRows(requests, nowText));
  return formatReport(counts, rows);
}
