// Kanban Board — Status & Priority definitions
// Used by both API (/api/kanban) and UI (/kanban)

export const STATUSES = {
  BACKLOG: "Backlog",
  IN_PROGRESS: "In Progress",
  DONE: "Done",
  BLOCKED: "Blocked",
};

export const STATUS_CONFIG = {
  Backlog: {
    icon: "📋",
    color: "#64748b",
    bgLight: "bg-slate-50",
    bgDark: "dark:bg-slate-900/30",
    headerGradient: "from-slate-500/20 to-slate-600/5",
    borderColor: "border-slate-400",
    hoverBg: "hover:bg-slate-100 dark:hover:bg-slate-800/40",
    dropGlow: "ring-slate-400/50",
    badgeBg: "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300",
  },
  "In Progress": {
    icon: "🔄",
    color: "#f59e0b",
    bgLight: "bg-amber-50",
    bgDark: "dark:bg-amber-900/20",
    headerGradient: "from-amber-500/20 to-amber-600/5",
    borderColor: "border-amber-400",
    hoverBg: "hover:bg-amber-100 dark:hover:bg-amber-800/40",
    dropGlow: "ring-amber-400/50",
    badgeBg: "bg-amber-100 dark:bg-amber-800 text-amber-600 dark:text-amber-300",
  },
  Done: {
    icon: "✅",
    color: "#10b981",
    bgLight: "bg-emerald-50",
    bgDark: "dark:bg-emerald-900/20",
    headerGradient: "from-emerald-500/20 to-emerald-600/5",
    borderColor: "border-emerald-400",
    hoverBg: "hover:bg-emerald-100 dark:hover:bg-emerald-800/40",
    dropGlow: "ring-emerald-400/50",
    badgeBg: "bg-emerald-100 dark:bg-emerald-800 text-emerald-600 dark:text-emerald-300",
  },
  Blocked: {
    icon: "🚫",
    color: "#ef4444",
    bgLight: "bg-rose-50",
    bgDark: "dark:bg-rose-900/20",
    headerGradient: "from-rose-500/20 to-rose-600/5",
    borderColor: "border-rose-400",
    hoverBg: "hover:bg-rose-100 dark:hover:bg-rose-800/40",
    dropGlow: "ring-rose-400/50",
    badgeBg: "bg-rose-100 dark:bg-rose-800 text-rose-600 dark:text-rose-300",
  },
};

export const PRIORITIES = {
  LOW: "Low",
  MEDIUM: "Medium",
  HIGH: "High",
};

export const PRIORITY_CONFIG = {
  Low: { color: "#22c55e", dotClass: "bg-green-500", label: "Low" },
  Medium: { color: "#f59e0b", dotClass: "bg-amber-500", label: "Medium" },
  High: { color: "#ef4444", dotClass: "bg-red-500", label: "High" },
};

export const COLUMN_ORDER = ["Backlog", "In Progress", "Done", "Blocked"];
