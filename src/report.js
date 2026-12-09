import { formatAge, hoursSince } from "./format.js";
import { isOverdueFor } from "./week.js";
import {
  HIGH_PRIORITY_AGE_HOURS,
  MEDIUM_PRIORITY_AGE_HOURS,
  PRIORITY_LABEL,
  PRIORITY_RANK,
  STATUS_LABEL,
  STATUS_RANK,
} from "./policy.js";

function countRequests(requests, nowText) {
  const statusCounts = Object.fromEntries(
    Object.keys(STATUS_RANK).map((status) => [status, 0]),
  );
  let overdue = 0;

  for (const request of requests) {
    if (Object.hasOwn(statusCounts, request.status)) {
      statusCounts[request.status] += 1;
    }
    if (isOverdueFor(request.createdAt, nowText, request.status)) {
      overdue += 1;
    }
  }

  return { total: requests.length, statusCounts, overdue };
}

function isHighPriority(impact, ageHours) {
  return (
    impact === "high" || ageHours >= HIGH_PRIORITY_AGE_HOURS
  );
}

function isMediumPriority(impact, ageHours) {
  return (
    impact === "medium" || ageHours >= MEDIUM_PRIORITY_AGE_HOURS
  );
}

function getPriority(impact, ageHours) {
  let label = PRIORITY_LABEL.low;
  if (isHighPriority(impact, ageHours)) {
    label = PRIORITY_LABEL.high;
  } else if (isMediumPriority(impact, ageHours)) {
    label = PRIORITY_LABEL.medium;
  }
  return { label, rank: PRIORITY_RANK[label] };
}

function buildReportRows(requests, nowText) {
  return requests.map((request) => {
    const ageHours = hoursSince(request.createdAt, nowText);
    if (Number.isNaN(ageHours)) {
      throw new Error(`Invalid date in request ${request.id}`);
    }

    const priority = getPriority(request.impact, ageHours);
    return {
      id: request.id,
      priority: priority.label,
      priorityRank: priority.rank,
      ageHours,
      status: request.status,
      title: request.title,
    };
  });
}

function sortReportRows(rows) {
  return rows.sort((left, right) =>
    right.priorityRank - left.priorityRank ||
    right.ageHours - left.ageHours ||
    STATUS_RANK[left.status] - STATUS_RANK[right.status],
  );
}

function formatMaintenanceReport({ total, statusCounts, overdue }, rows) {
  const summaryLines = [
    `Total: ${total}`,
    ...Object.keys(STATUS_RANK).map(
      (status) => `${STATUS_LABEL[status]}: ${statusCounts[status]}`,
    ),
    `Overdue: ${overdue}`,
  ];
  const requestLines = rows.map((row) =>
    [
      row.id,
      row.priority,
      STATUS_LABEL[row.status] ?? STATUS_LABEL.open,
      formatAge(row.ageHours),
      row.title,
    ].join(" | "),
  );

  return ["MAINTENANCE REPORT", ...summaryLines, "--", ...requestLines]
    .join("\n")
    .trimEnd();
}

export function buildMaintenanceReport(requests, nowText) {
  if (!Array.isArray(requests)) {
    throw new TypeError("requests must be an array");
  }

  const counts = countRequests(requests, nowText);
  const rows = sortReportRows(buildReportRows(requests, nowText));
  return formatMaintenanceReport(counts, rows);
}
