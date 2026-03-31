import { useCallback, useEffect, useMemo, useState } from "react";
import {
  DndContext,
  DragOverlay,
  closestCorners,
  PointerSensor,
  TouchSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { useDraggable } from "@dnd-kit/core";
import { useDroppable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import { NextSeo } from "next-seo";
import {
  STATUS_CONFIG,
  PRIORITY_CONFIG,
  COLUMN_ORDER,
} from "@/utils/kanbanConstants";

// ═══════════════════════════════════════════════════════════════
//  DRAGGABLE TASK CARD
// ═══════════════════════════════════════════════════════════════
function TaskCard({ task, columnColor, onEdit, onDelete, isDragOverlay }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    isDragging,
  } = useDraggable({ id: task.id, data: { task } });

  const style = transform
    ? {
        transform: CSS.Translate.toString(transform),
        zIndex: isDragging ? 50 : "auto",
      }
    : undefined;

  const priorityCfg = PRIORITY_CONFIG[task.priority] || PRIORITY_CONFIG.Medium;

  const formatDate = (dateStr) =>
    new Date(dateStr).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });

  const cardClasses = isDragOverlay
    ? "bg-white/95 dark:bg-gray-800/95 border border-gray-200 dark:border-gray-600 rounded-xl p-4 shadow-2xl backdrop-blur-md rotate-2 scale-105"
    : `group bg-white/80 dark:bg-gray-800/60 backdrop-blur-sm border border-gray-200/60 dark:border-gray-700/50 rounded-xl p-4 
       border-l-4 ${columnColor} 
       transition-all duration-200 
       ${isDragging ? "opacity-30 scale-95" : "hover:shadow-lg hover:-translate-y-0.5"}
       cursor-grab active:cursor-grabbing`;

  return (
    <div ref={isDragOverlay ? undefined : setNodeRef} style={style} className={cardClasses}>
      {/* Drag handle + Priority + Actions */}
      <div className="flex items-start gap-2">
        {/* Drag grip */}
        <button
          {...(isDragOverlay ? {} : listeners)}
          {...(isDragOverlay ? {} : attributes)}
          className="mt-0.5 flex-shrink-0 text-gray-300 dark:text-gray-600 hover:text-gray-500 dark:hover:text-gray-400 cursor-grab active:cursor-grabbing"
          aria-label="Drag handle"
        >
          <svg width="12" height="16" viewBox="0 0 12 16" fill="currentColor">
            <circle cx="3" cy="2" r="1.5" />
            <circle cx="9" cy="2" r="1.5" />
            <circle cx="3" cy="8" r="1.5" />
            <circle cx="9" cy="8" r="1.5" />
            <circle cx="3" cy="14" r="1.5" />
            <circle cx="9" cy="14" r="1.5" />
          </svg>
        </button>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            {/* Priority dot */}
            <span
              className={`w-2 h-2 rounded-full flex-shrink-0 ${priorityCfg.dotClass}`}
              title={priorityCfg.label}
            />
            <h4 className="text-sm font-semibold text-gray-800 dark:text-gray-100 truncate">
              {task.title}
            </h4>
          </div>

          {task.description && (
            <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2 mb-2">
              {task.description}
            </p>
          )}

          <div className="flex items-center justify-between">
            <span className="text-[10px] text-gray-400 dark:text-gray-500">
              {formatDate(task.createdAt)}
            </span>
            <span
              className={`text-[10px] font-medium px-1.5 py-0.5 rounded-full ${
                task.priority === "High"
                  ? "bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400"
                  : task.priority === "Medium"
                  ? "bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400"
                  : "bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400"
              }`}
            >
              {task.priority}
            </span>
          </div>
        </div>

        {/* Action buttons (visible on hover) */}
        {!isDragOverlay && (
          <div className="flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onEdit(task);
              }}
              className="p-1 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-400 hover:text-purple-500 transition-colors"
              title="Edit"
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDelete(task.id);
              }}
              className="p-1 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-400 hover:text-red-500 transition-colors"
              title="Delete"
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
//  DROPPABLE COLUMN
// ═══════════════════════════════════════════════════════════════
function KanbanColumn({ status, tasks, onEdit, onDelete, onAddTask }) {
  const { setNodeRef, isOver } = useDroppable({ id: status });
  const config = STATUS_CONFIG[status];

  return (
    <div
      ref={setNodeRef}
      className={`flex flex-col min-w-[300px] w-[300px] flex-shrink-0 rounded-2xl transition-all duration-300 
        ${config.bgLight} ${config.bgDark}
        ${isOver ? `ring-2 ${config.dropGlow} scale-[1.01] shadow-lg` : ""}
        border border-gray-200/40 dark:border-gray-700/30`}
    >
      {/* Column Header */}
      <div className={`flex items-center justify-between px-4 py-3 rounded-t-2xl bg-gradient-to-r ${config.headerGradient}`}>
        <div className="flex items-center gap-2">
          <span className="text-lg">{config.icon}</span>
          <h3 className="text-sm font-bold text-gray-700 dark:text-gray-200">
            {status}
          </h3>
          <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${config.badgeBg}`}>
            {tasks.length}
          </span>
        </div>
        <button
          onClick={() => onAddTask(status)}
          className="p-1 rounded-lg hover:bg-white/50 dark:hover:bg-gray-700/50 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 transition-colors"
          title={`Add task to ${status}`}
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
        </button>
      </div>

      {/* Scrollable Task List */}
      <div
        className="flex-1 overflow-y-auto px-3 py-3 space-y-3 kanban-scrollbar"
        style={{ maxHeight: "calc(100vh - 280px)" }}
      >
        {tasks.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-10 text-center">
            <div className="w-16 h-16 rounded-2xl border-2 border-dashed border-gray-300 dark:border-gray-600 flex items-center justify-center mb-3">
              <span className="text-2xl opacity-40">{config.icon}</span>
            </div>
            <p className="text-xs text-gray-400 dark:text-gray-500 font-medium">
              No tasks here
            </p>
            <p className="text-[10px] text-gray-300 dark:text-gray-600 mt-0.5">
              Drag one over!
            </p>
          </div>
        ) : (
          tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              columnColor={config.borderColor}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))
        )}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
//  SKELETON LOADER
// ═══════════════════════════════════════════════════════════════
function SkeletonColumn() {
  return (
    <div className="min-w-[300px] w-[300px] flex-shrink-0 rounded-2xl bg-gray-100 dark:bg-gray-800/40 border border-gray-200/40 dark:border-gray-700/30">
      <div className="px-4 py-3 flex items-center gap-2">
        <div className="w-6 h-6 rounded-full bg-gray-200 dark:bg-gray-700 animate-pulse" />
        <div className="w-20 h-4 rounded bg-gray-200 dark:bg-gray-700 animate-pulse" />
        <div className="w-6 h-4 rounded-full bg-gray-200 dark:bg-gray-700 animate-pulse" />
      </div>
      <div className="px-3 py-3 space-y-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="rounded-xl bg-white/60 dark:bg-gray-800/40 border border-gray-200/40 dark:border-gray-700/30 p-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 rounded-full bg-gray-200 dark:bg-gray-700 animate-pulse" />
              <div className="h-3.5 rounded bg-gray-200 dark:bg-gray-700 animate-pulse" style={{ width: `${50 + i * 15}%` }} />
            </div>
            <div className="h-2.5 rounded bg-gray-100 dark:bg-gray-700/50 animate-pulse w-4/5 mb-1" />
            <div className="h-2.5 rounded bg-gray-100 dark:bg-gray-700/50 animate-pulse w-3/5" />
          </div>
        ))}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
//  TOAST NOTIFICATION
// ═══════════════════════════════════════════════════════════════
function Toast({ message, type, onClose }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div
      className={`fixed bottom-6 right-6 z-[100] flex items-center gap-2 px-4 py-3 rounded-xl shadow-xl backdrop-blur-md text-sm font-medium animate-slideUp
        ${type === "error"
          ? "bg-red-500/90 text-white"
          : type === "success"
          ? "bg-emerald-500/90 text-white"
          : "bg-gray-800/90 text-white dark:bg-white/90 dark:text-gray-800"
        }`}
    >
      <span>{type === "error" ? "❌" : type === "success" ? "✅" : "ℹ️"}</span>
      <span>{message}</span>
      <button onClick={onClose} className="ml-2 opacity-60 hover:opacity-100">
        ✕
      </button>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
//  MAIN KANBAN PAGE
// ═══════════════════════════════════════════════════════════════
export default function Kanban() {
  // ─── Auth state ────────────────────────────────────────────
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [pin, setPin] = useState("");
  const [pinError, setPinError] = useState("");
  const [pinLoading, setPinLoading] = useState(false);

  // ─── Data state ────────────────────────────────────────────
  const [tasks, setTasks] = useState([]);
  const [fetching, setFetching] = useState(false);

  // ─── Drag state ────────────────────────────────────────────
  const [activeTask, setActiveTask] = useState(null);

  // ─── Modal state ───────────────────────────────────────────
  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState("add");
  const [editId, setEditId] = useState(null);
  const [formTitle, setFormTitle] = useState("");
  const [formDescription, setFormDescription] = useState("");
  const [formStatus, setFormStatus] = useState("Backlog");
  const [formPriority, setFormPriority] = useState("Medium");
  const [saving, setSaving] = useState(false);

  // ─── Toast state ───────────────────────────────────────────
  const [toast, setToast] = useState(null);

  // ─── Search & Filter (Phase 4) ─────────────────────────────
  const [searchQuery, setSearchQuery] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("All");

  // ─── DnD sensors ───────────────────────────────────────────
  const pointerSensor = useSensor(PointerSensor, {
    activationConstraint: { distance: 5 },
  });
  const touchSensor = useSensor(TouchSensor, {
    activationConstraint: { delay: 200, tolerance: 5 },
  });
  const sensors = useSensors(pointerSensor, touchSensor);

  // ─── Session PIN ───────────────────────────────────────────
  const storedPin =
    typeof window !== "undefined" ? sessionStorage.getItem("kanban_pin") : null;

  useEffect(() => {
    if (storedPin) setIsAuthenticated(true);
  }, [storedPin]);

  useEffect(() => {
    if (isAuthenticated) fetchTasks();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAuthenticated]);

  const getPin = useCallback(
    () => sessionStorage.getItem("kanban_pin") || "",
    []
  );

  const showToast = useCallback((message, type = "info") => {
    setToast({ message, type });
  }, []);

  // ─── API calls ─────────────────────────────────────────────
  const fetchTasks = useCallback(async () => {
    setFetching(true);
    try {
      const res = await fetch("/api/kanban", {
        headers: { "x-secret-pin": getPin() },
      });
      if (res.ok) {
        const data = await res.json();
        setTasks(data.tasks);
      } else if (res.status === 401) {
        setIsAuthenticated(false);
        sessionStorage.removeItem("kanban_pin");
      }
    } catch {
      showToast("Failed to fetch tasks", "error");
    } finally {
      setFetching(false);
    }
  }, [getPin, showToast]);

  const handlePinSubmit = async (e) => {
    e.preventDefault();
    setPinError("");
    setPinLoading(true);
    try {
      const res = await fetch("/api/verify-pin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin }),
      });
      if (res.ok) {
        sessionStorage.setItem("kanban_pin", pin);
        setIsAuthenticated(true);
        setPin("");
      } else {
        setPinError("Invalid PIN. Try again.");
      }
    } catch {
      setPinError("Something went wrong.");
    } finally {
      setPinLoading(false);
    }
  };

  const handleSaveTask = async (e) => {
    e.preventDefault();
    if (!formTitle.trim()) return;
    setSaving(true);
    try {
      const isEdit = modalMode === "edit";
      const res = await fetch("/api/kanban", {
        method: isEdit ? "PATCH" : "POST",
        headers: {
          "Content-Type": "application/json",
          "x-secret-pin": getPin(),
        },
        body: JSON.stringify(
          isEdit
            ? { id: editId, title: formTitle, description: formDescription, priority: formPriority }
            : { title: formTitle, description: formDescription, status: formStatus, priority: formPriority }
        ),
      });
      if (res.ok) {
        setShowModal(false);
        resetForm();
        fetchTasks();
        showToast(isEdit ? "Task updated" : "Task created", "success");
      } else if (res.status === 401) {
        setIsAuthenticated(false);
        sessionStorage.removeItem("kanban_pin");
      } else {
        const err = await res.json();
        showToast(err.error || "Failed to save", "error");
      }
    } catch {
      showToast("Failed to save task", "error");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (taskId) => {
    // Optimistic removal
    const prevTasks = [...tasks];
    setTasks((t) => t.filter((task) => task.id !== taskId));

    try {
      const res = await fetch("/api/kanban", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          "x-secret-pin": getPin(),
        },
        body: JSON.stringify({ id: taskId }),
      });
      if (res.ok) {
        showToast("Task archived", "success");
      } else {
        setTasks(prevTasks);
        showToast("Failed to delete task", "error");
      }
    } catch {
      setTasks(prevTasks);
      showToast("Failed to delete task", "error");
    }
  };

  // ─── Drag & Drop handlers ─────────────────────────────────
  const handleDragStart = (event) => {
    const task = event.active.data.current?.task;
    setActiveTask(task || null);
  };

  const handleDragEnd = async (event) => {
    setActiveTask(null);
    const { active, over } = event;

    if (!over) return;

    const taskId = active.id;
    const newStatus = over.id;
    const task = tasks.find((t) => t.id === taskId);

    if (!task || task.status === newStatus || !COLUMN_ORDER.includes(newStatus)) return;

    // Optimistic update
    const prevTasks = [...tasks];
    setTasks((current) =>
      current.map((t) => (t.id === taskId ? { ...t, status: newStatus } : t))
    );

    try {
      const res = await fetch("/api/kanban", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "x-secret-pin": getPin(),
        },
        body: JSON.stringify({ id: taskId, status: newStatus }),
      });

      if (!res.ok) {
        setTasks(prevTasks);
        showToast("Failed to update status", "error");
      } else {
        showToast(`Moved to ${newStatus}`, "success");
      }
    } catch {
      setTasks(prevTasks);
      showToast("Failed to update status", "error");
    }
  };

  const handleDragCancel = () => setActiveTask(null);

  // ─── Modal helpers ─────────────────────────────────────────
  const resetForm = () => {
    setFormTitle("");
    setFormDescription("");
    setFormStatus("Backlog");
    setFormPriority("Medium");
    setEditId(null);
  };

  const openAddModal = (status = "Backlog") => {
    setModalMode("add");
    resetForm();
    setFormStatus(status);
    setShowModal(true);
  };

  const openEditModal = (task) => {
    setModalMode("edit");
    setFormTitle(task.title);
    setFormDescription(task.description);
    setFormStatus(task.status);
    setFormPriority(task.priority);
    setEditId(task.id);
    setShowModal(true);
  };

  // ─── Filtered tasks (Phase 4) ──────────────────────────────
  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesSearch = searchQuery
        ? task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          task.description.toLowerCase().includes(searchQuery.toLowerCase())
        : true;
      const matchesPriority =
        priorityFilter === "All" || task.priority === priorityFilter;
      return matchesSearch && matchesPriority;
    });
  }, [tasks, searchQuery, priorityFilter]);

  const tasksByColumn = useMemo(() => {
    const grouped = {};
    COLUMN_ORDER.forEach((status) => {
      grouped[status] = filteredTasks.filter((t) => t.status === status);
    });
    return grouped;
  }, [filteredTasks]);

  // ═══════════════════════════════════════════════════════════
  //  RENDER
  // ═══════════════════════════════════════════════════════════
  return (
    <>
      <NextSeo
        title="Kanban Board ✦ Harsh Agarwal"
        description="My personal task management board."
        noindex={true}
      />

      <style jsx global>{`
        .kanban-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .kanban-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .kanban-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(148, 163, 184, 0.3);
          border-radius: 4px;
        }
        .kanban-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(148, 163, 184, 0.5);
        }
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-slideUp {
          animation: slideUp 0.3s ease-out;
        }
      `}</style>

      <div className="px-4 sm:px-8 md:px-12 lg:px-16 mx-auto max-w-[90rem]">
        <main className="min-h-screen">
          <div className="pt-24 flex flex-col items-center mx-auto">
            <h1 className="mt-6 mb-8 bg-gradient-to-br to-blue-500 via-red-400/90 from-yellow-500 bg-clip-text text-transparent selection:text-gray-700 dark:selection:text-white/90 text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-semibold">
              📌 Kanban Board
            </h1>
          </div>

          {/* ───── PIN GATE ───── */}
          {!isAuthenticated && (
            <div className="relative">
              {/* Blurred board preview */}
              <div className="select-none pointer-events-none filter blur-md opacity-40">
                <div className="flex gap-4 overflow-hidden">
                  {COLUMN_ORDER.map((status) => (
                    <div
                      key={status}
                      className="min-w-[300px] h-[400px] rounded-2xl bg-gray-100 dark:bg-gray-800/40"
                    />
                  ))}
                </div>
              </div>

              {/* PIN modal overlay */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-white dark:bg-[#1a1a2e] border border-gray-200 dark:border-gray-700 rounded-2xl shadow-2xl p-8 w-full max-w-sm mx-4">
                  <div className="text-center mb-6">
                    <div className="text-4xl mb-3">🔐</div>
                    <h2 className="text-xl font-bold dark:text-white text-gray-800">
                      Enter Secret PIN
                    </h2>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                      This board is protected
                    </p>
                  </div>
                  <form onSubmit={handlePinSubmit} className="space-y-4">
                    <input
                      type="password"
                      value={pin}
                      onChange={(e) => setPin(e.target.value)}
                      placeholder="Enter your secret PIN"
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all text-sm"
                      autoFocus
                    />
                    {pinError && (
                      <p className="text-red-500 text-sm text-center">{pinError}</p>
                    )}
                    <button
                      type="submit"
                      disabled={pinLoading || !pin}
                      className="w-full py-3 bg-purple-600 hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold rounded-xl transition-all duration-300 text-sm"
                    >
                      {pinLoading ? (
                        <span className="flex items-center justify-center gap-2">
                          <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                          </svg>
                          Verifying...
                        </span>
                      ) : (
                        "Unlock 🔓"
                      )}
                    </button>
                  </form>
                </div>
              </div>
            </div>
          )}

          {/* ───── AUTHENTICATED BOARD ───── */}
          {isAuthenticated && (
            <div className="animate-fadeIn">
              {/* Board Header — Actions + Search + Filter */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
                <div className="flex items-center gap-3">
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {tasks.length} task{tasks.length !== 1 ? "s" : ""}
                  </p>
                  <button
                    onClick={() => openAddModal("Backlog")}
                    className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white font-medium rounded-xl transition-all duration-300 transform hover:-translate-y-0.5 active:scale-95 shadow-lg text-sm"
                  >
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    New Task
                  </button>
                </div>

                {/* Search + Priority Filter */}
                <div className="flex items-center gap-3 w-full sm:w-auto">
                  {/* Search */}
                  <div className="relative flex-1 sm:flex-none">
                    <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search tasks..."
                      className="w-full sm:w-52 pl-9 pr-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white/80 dark:bg-gray-800/60 backdrop-blur-sm text-sm dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all"
                    />
                  </div>

                  {/* Priority Filter Pills */}
                  <div className="flex items-center gap-1 bg-gray-100 dark:bg-gray-800/60 rounded-xl p-1">
                    {["All", "High", "Medium", "Low"].map((p) => (
                      <button
                        key={p}
                        onClick={() => setPriorityFilter(p)}
                        className={`px-3 py-1 rounded-lg text-xs font-medium transition-all duration-200 ${
                          priorityFilter === p
                            ? "bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-100 shadow-sm"
                            : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
                        }`}
                      >
                        {p === "High" && "🔴 "}
                        {p === "Medium" && "🟡 "}
                        {p === "Low" && "🟢 "}
                        {p}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* ───── KANBAN BOARD ───── */}
              {fetching ? (
                <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory">
                  {COLUMN_ORDER.map((s) => (
                    <SkeletonColumn key={s} />
                  ))}
                </div>
              ) : (
                <DndContext
                  sensors={sensors}
                  collisionDetection={closestCorners}
                  onDragStart={handleDragStart}
                  onDragEnd={handleDragEnd}
                  onDragCancel={handleDragCancel}
                >
                  <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory kanban-scrollbar">
                    {COLUMN_ORDER.map((status) => (
                      <KanbanColumn
                        key={status}
                        status={status}
                        tasks={tasksByColumn[status]}
                        onEdit={openEditModal}
                        onDelete={handleDelete}
                        onAddTask={openAddModal}
                      />
                    ))}
                  </div>

                  {/* Drag Overlay — ghost preview */}
                  <DragOverlay>
                    {activeTask ? (
                      <TaskCard
                        task={activeTask}
                        columnColor="border-purple-400"
                        onEdit={() => {}}
                        onDelete={() => {}}
                        isDragOverlay
                      />
                    ) : null}
                  </DragOverlay>
                </DndContext>
              )}
            </div>
          )}
        </main>
      </div>

      {/* ───── ADD / EDIT MODAL ───── */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setShowModal(false)}
          />
          <div className="relative bg-white dark:bg-[#1a1a2e] border border-gray-200 dark:border-gray-700 rounded-2xl shadow-2xl p-8 w-full max-w-md mx-4 animate-scaleIn">
            <h2 className="text-lg font-bold dark:text-white text-gray-800 mb-1">
              {modalMode === "add" ? "✨ New Task" : "✏️ Edit Task"}
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-5">
              {modalMode === "add"
                ? "Add a new task to your board."
                : "Update task details."}
            </p>
            <form onSubmit={handleSaveTask} className="space-y-4">
              {/* Title */}
              <div>
                <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1 uppercase tracking-wider">
                  Title *
                </label>
                <input
                  type="text"
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  placeholder="Task title..."
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all text-sm"
                  autoFocus
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1 uppercase tracking-wider">
                  Description
                </label>
                <textarea
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  placeholder="Brief description (optional)..."
                  rows={3}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all text-sm resize-none"
                />
              </div>

              {/* Status + Priority row */}
              <div className="flex gap-3">
                {/* Status */}
                <div className="flex-1">
                  <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1 uppercase tracking-wider">
                    Status
                  </label>
                  <select
                    value={formStatus}
                    onChange={(e) => setFormStatus(e.target.value)}
                    disabled={modalMode === "edit"}
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all text-sm disabled:opacity-50"
                  >
                    {COLUMN_ORDER.map((s) => (
                      <option key={s} value={s}>
                        {STATUS_CONFIG[s].icon} {s}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Priority */}
                <div className="flex-1">
                  <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1 uppercase tracking-wider">
                    Priority
                  </label>
                  <select
                    value={formPriority}
                    onChange={(e) => setFormPriority(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all text-sm"
                  >
                    <option value="Low">🟢 Low</option>
                    <option value="Medium">🟡 Medium</option>
                    <option value="High">🔴 High</option>
                  </select>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3 justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-5 py-2.5 text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-xl transition-all duration-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving || !formTitle.trim()}
                  className="px-5 py-2.5 text-sm font-medium text-white bg-purple-600 hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed rounded-xl transition-all duration-300"
                >
                  {saving ? (
                    <span className="flex items-center gap-2">
                      <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Saving...
                    </span>
                  ) : modalMode === "add" ? (
                    "Create Task 🚀"
                  ) : (
                    "Update ✅"
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ───── TOAST ───── */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </>
  );
}
