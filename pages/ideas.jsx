import { useCallback, useEffect, useState } from "react";

import { NextSeo } from "next-seo";

export default function Ideas() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [pin, setPin] = useState("");
  const [pinError, setPinError] = useState("");
  const [loading, setLoading] = useState(false);
  const [ideas, setIdeas] = useState([]);
  const [fetching, setFetching] = useState(false);

  // Add/Edit modal state
  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState("add"); // "add" or "edit"
  const [editId, setEditId] = useState(null);
  const [ideaText, setIdeaText] = useState("");
  const [saving, setSaving] = useState(false);

  // Status toggling
  const [togglingId, setTogglingId] = useState(null);

  // Pagination
  const PAGE_SIZE = 10;
  const [page, setPage] = useState(1);
  const totalPages = Math.max(1, Math.ceil(ideas.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageStart = (currentPage - 1) * PAGE_SIZE;
  const pagedIdeas = ideas.slice(pageStart, pageStart + PAGE_SIZE);

  const storedPin = typeof window !== "undefined" ? sessionStorage.getItem("ideas_pin") : null;

  useEffect(() => {
    if (storedPin) {
      setIsAuthenticated(true);
    }
  }, [storedPin]);

  useEffect(() => {
    if (isAuthenticated) {
      fetchIdeas();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAuthenticated]);

  const getPin = useCallback(() => {
    return sessionStorage.getItem("ideas_pin") || "";
  }, []);

  const fetchIdeas = useCallback(async () => {
    setFetching(true);
    try {
      const res = await fetch("/api/ideas", {
        headers: { "x-secret-pin": getPin() },
      });
      if (res.ok) {
        const data = await res.json();
        setIdeas(data.ideas);
      } else if (res.status === 401) {
        setIsAuthenticated(false);
        sessionStorage.removeItem("ideas_pin");
      }
    } catch {
      console.error("Failed to fetch ideas");
    } finally {
      setFetching(false);
    }
  }, [getPin]);

  const handlePinSubmit = async (e) => {
    e.preventDefault();
    setPinError("");
    setLoading(true);

    try {
      const res = await fetch("/api/verify-pin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin }),
      });

      if (res.ok) {
        sessionStorage.setItem("ideas_pin", pin);
        setIsAuthenticated(true);
        setPin("");
      } else {
        setPinError("Invalid PIN. Try again.");
      }
    } catch {
      setPinError("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const handleSaveIdea = async (e) => {
    e.preventDefault();
    if (!ideaText.trim()) return;

    setSaving(true);
    try {
      const isEdit = modalMode === "edit";
      const res = await fetch("/api/ideas", {
        method: isEdit ? "PATCH" : "POST",
        headers: {
          "Content-Type": "application/json",
          "x-secret-pin": getPin(),
        },
        body: JSON.stringify(isEdit ? { id: editId, idea: ideaText } : { idea: ideaText }),
      });

      if (res.ok) {
        setShowModal(false);
        setIdeaText("");
        setEditId(null);
        fetchIdeas();
      } else if (res.status === 401) {
        setIsAuthenticated(false);
        sessionStorage.removeItem("ideas_pin");
      }
    } catch {
      console.error("Failed to save idea");
    } finally {
      setSaving(false);
    }
  };

  const handleToggleStatus = async (id, currentStatus) => {
    setTogglingId(id);
    try {
      const res = await fetch("/api/ideas", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "x-secret-pin": getPin(),
        },
        body: JSON.stringify({ id, status: currentStatus }),
      });

      if (res.ok) {
        const data = await res.json();
        setIdeas((prev) =>
          prev.map((item) =>
            item.id === id ? { ...item, status: data.status } : item
          )
        );
      }
    } catch {
      console.error("Failed to toggle status");
    } finally {
      setTogglingId(null);
    }
  };

  const openAddModal = () => {
    setModalMode("add");
    setIdeaText("");
    setEditId(null);
    setShowModal(true);
  };

  const openEditModal = (idea) => {
    setModalMode("edit");
    setIdeaText(idea.idea);
    setEditId(idea.id);
    setShowModal(true);
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <>
      <NextSeo
        title="Ideas ✦ Harsh Agarwal"
        description="My secret ideas vault."
        noindex={true}
      />

      <div className="px-10 sm:px-20 md:px-32 lg:mb-12 lg:px-60 mx-auto max-w-[75rem]">
        <main className="min-h-screen max-w-screen">
          <div className="pt-24 flex flex-col items-center mx-auto">
            <h1 className="mt-6 mb-12 bg-gradient-to-br to-blue-500 via-red-400/90 from-yellow-500 bg-clip-text text-transparent selection:text-gray-700 dark:selection:text-white/90 items-center mx-auto text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-semibold">
              💡 Ideas Vault
            </h1>
          </div>

          {/* ───── Blurred content background + PIN gate ───── */}
          {!isAuthenticated && (
            <div className="relative">
              {/* Fake blurred table behind */}
              <div className="select-none pointer-events-none filter blur-md opacity-40">
                <div className="w-full rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
                  <table className="w-full text-left">
                    <thead className="bg-gray-100 dark:bg-gray-800">
                      <tr>
                        <th className="px-6 py-3 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                          #
                        </th>
                        <th className="px-6 py-3 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                          Idea
                        </th>
                        <th className="px-6 py-3 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                          Date
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {[1, 2, 3, 4, 5].map((i) => (
                        <tr key={i} className="border-t border-gray-200 dark:border-gray-700">
                          <td className="px-6 py-4 text-sm">{i}</td>
                          <td className="px-6 py-4 text-sm">
                            This is a secret idea that you cannot see without the PIN...
                          </td>
                          <td className="px-6 py-4 text-sm">Jan 1, 2025</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* PIN Popup overlay */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-white dark:bg-[#1a1a2e] border border-gray-200 dark:border-gray-700 rounded-2xl shadow-2xl p-8 w-full max-w-sm mx-4">
                  <div className="text-center mb-6">
                    <div className="text-4xl mb-3">🔐</div>
                    <h2 className="text-xl font-bold dark:text-white text-gray-800">
                      Enter Secret PIN
                    </h2>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                      This page is protected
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
                      disabled={loading || !pin}
                      className="w-full py-3 bg-purple-600 hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold rounded-xl transition-all duration-300 text-sm"
                    >
                      {loading ? (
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

          {/* ───── Authenticated Content ───── */}
          {isAuthenticated && (
            <div className="animate-fadeIn">
              {/* Actions bar */}
              <div className="flex items-center justify-between mb-6">
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {ideas.length} idea{ideas.length !== 1 ? "s" : ""} stored
                </p>
                <button
                  onClick={openAddModal}
                  className="flex items-center gap-2 px-5 py-2.5 bg-purple-600 hover:bg-purple-700 text-white font-medium rounded-xl transition-all duration-300 transform hover:-translate-y-0.5 active:scale-95 shadow-lg text-sm"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  New Idea
                </button>
              </div>

              {/* Ideas Table */}
              {fetching ? (
                <div className="flex justify-center py-20">
                  <svg className="animate-spin h-8 w-8 text-purple-500" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                </div>
              ) : ideas.length === 0 ? (
                <div className="text-center py-20">
                  <div className="text-5xl mb-4">💭</div>
                  <p className="text-gray-500 dark:text-gray-400 text-lg">
                    No ideas yet. Start by adding your first one!
                  </p>
                </div>
              ) : (
                <div className="w-full rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden shadow-sm">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left">
                      <thead className="bg-gray-50 dark:bg-gray-800/60">
                        <tr>
                          <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 w-12">
                            #
                          </th>
                          <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                            Idea
                          </th>
                          <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 hidden sm:table-cell">
                            Created
                          </th>
                          <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 w-28 text-center">
                            Status
                          </th>
                          <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 w-20 text-right">
                            Actions
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                        {pagedIdeas.map((idea, i) => {
                          const index = pageStart + i;
                          return (
                          <tr
                            key={idea.id}
                            className="hover:bg-gray-50 dark:hover:bg-gray-800/40 transition-colors duration-150"
                          >
                            <td className="px-6 py-4 text-sm text-gray-400 dark:text-gray-500 font-mono">
                              {index + 1}
                            </td>
                            <td className="px-6 py-4 text-sm dark:text-gray-200 text-gray-800 font-medium">
                              {idea.idea}
                            </td>
                            <td className="px-6 py-4 text-xs text-gray-400 dark:text-gray-500 hidden sm:table-cell whitespace-nowrap">
                              {formatDate(idea.createdAt)}
                            </td>
                            <td className="px-6 py-4 text-center">
                              <button
                                onClick={() => handleToggleStatus(idea.id, idea.status)}
                                disabled={togglingId === idea.id}
                                className="relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900 disabled:opacity-50"
                                style={{
                                  backgroundColor: idea.status === "Active" ? "#8b5cf6" : "#6b7280",
                                }}
                                title={idea.status === "Active" ? "Active — click to deactivate" : "Inactive — click to activate"}
                              >
                                <span
                                  className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-md transition-transform duration-300 ${
                                    idea.status === "Active" ? "translate-x-6" : "translate-x-1"
                                  }`}
                                />
                              </button>
                              <span className={`block text-[10px] mt-1 font-medium ${
                                idea.status === "Active"
                                  ? "text-purple-500"
                                  : "text-gray-400 dark:text-gray-500"
                              }`}>
                                {idea.status}
                              </span>
                            </td>
                            <td className="px-6 py-4 text-right">
                              <button
                                onClick={() => openEditModal(idea)}
                                className="p-1.5 rounded-lg hover:bg-purple-100 dark:hover:bg-purple-900/30 text-purple-500 transition-colors"
                                title="Edit"
                              >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                </svg>
                              </button>
                            </td>
                          </tr>
                        );
                        })}
                      </tbody>
                    </table>
                  </div>
                  {totalPages > 1 && (
                    <div className="flex items-center justify-between px-6 py-3 border-t border-gray-200 dark:border-gray-700 text-sm">
                      <span className="text-gray-500 dark:text-gray-400">
                        {pageStart + 1}–{Math.min(pageStart + PAGE_SIZE, ideas.length)} of {ideas.length}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setPage(currentPage - 1)}
                          disabled={currentPage === 1}
                          className="px-3 py-1.5 rounded-lg border border-gray-300 dark:border-gray-600 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-purple-100 dark:hover:bg-purple-900/30 dark:text-gray-200"
                        >
                          Prev
                        </button>
                        <span className="dark:text-gray-200">
                          Page {currentPage} / {totalPages}
                        </span>
                        <button
                          onClick={() => setPage(currentPage + 1)}
                          disabled={currentPage === totalPages}
                          className="px-3 py-1.5 rounded-lg border border-gray-300 dark:border-gray-600 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-purple-100 dark:hover:bg-purple-900/30 dark:text-gray-200"
                        >
                          Next
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </main>
      </div>

      {/* ───── Add / Edit Modal ───── */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setShowModal(false)}
          />
          <div className="relative bg-white dark:bg-[#1a1a2e] border border-gray-200 dark:border-gray-700 rounded-2xl shadow-2xl p-8 w-full max-w-md mx-4 animate-scaleIn">
            <h2 className="text-lg font-bold dark:text-white text-gray-800 mb-1">
              {modalMode === "add" ? "✨ New Idea" : "✏️ Edit Idea"}
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-5">
              {modalMode === "add"
                ? "What's on your mind?"
                : "Update your idea below."}
            </p>
            <form onSubmit={handleSaveIdea} className="space-y-4">
              <textarea
                value={ideaText}
                onChange={(e) => setIdeaText(e.target.value)}
                placeholder="Type your idea here..."
                rows={3}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all text-sm resize-none"
                autoFocus
              />
              <div className="flex gap-3 justify-end">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-5 py-2.5 text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-xl transition-all duration-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving || !ideaText.trim()}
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
                    "Save Idea 🚀"
                  ) : (
                    "Update ✅"
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}


    </>
  );
}
