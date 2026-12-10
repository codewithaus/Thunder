
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import api from "../api.js";
import { useAuthStore } from "../store/useAuthStore.js";
import { useChatStore } from "../store/useChatStore.js";
import Profile from "./Profile.jsx";

export default function ChatSidebar({
    chatId,
    refreshChats,
    onChatsChanged,
    busy,
    onBusyChange,
    mobileOpen,
    onClose,
}) {
    const navigate = useNavigate();
    const setUser = useAuthStore((state) => state.setUser);
    const removeChat = useChatStore((state) => state.removeChat);

    const [chats, setChats] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [deletingId, setDeletingId] = useState(null);

    useEffect(() => {
        let active = true;

        async function loadChats() {
            setLoading(true);
            setError("");

            try {
                const response = await api.get("/chat/getRecentChat");

                if (active) {
                    setChats(response.data.chats);
                }
            } catch (error) {
                if (!active) return;

                if (error.response?.status === 401) {
                    setUser(null);
                } else {
                    setError("Could not load recent chats.");
                }
            } finally {
                if (active) setLoading(false);
            }
        }

        loadChats();

        return () => {
            active = false;
        };
    }, [refreshChats, setUser]);

    async function handleDeleteChat(id) {
        if (busy || !window.confirm("Delete this chat and all its messages?")) {
            return;
        }

        setDeletingId(id);
        onBusyChange(true);
        setError("");

        try {
            await api.delete(`/chat/${id}`);

            removeChat(id);
            setChats((current) =>
                current.filter((chat) => chat._id !== id)
            );

            onChatsChanged();

            if (chatId === id) {
                navigate("/");
            }
        } catch (error) {
            if (error.response?.status === 401) {
                setUser(null);
            } else {
                setError(
                    error.response?.data?.message ||
                    "Could not delete chat."
                );
            }
        } finally {
            setDeletingId(null);
            onBusyChange(false);
        }
    }

    return (
        <aside
            className={`fixed inset-y-0 left-0 z-50 flex h-dvh w-[min(84vw,18rem)] shrink-0 flex-col border-r border-[#e2e8e4] bg-[#f0f4f1] px-4 py-4 text-[#26332e] shadow-2xl transition-transform duration-200 ease-out md:static md:z-auto md:h-dvh md:w-72 md:translate-x-0 md:shadow-none ${
                mobileOpen ? "translate-x-0" : "-translate-x-full"
            }`}
        >

            {/* Sidebar Header */}
            <div className="mb-6 flex shrink-0 items-center justify-between px-1">
                <h2 className="text-xl font-semibold tracking-tight text-[#26332e]">
                    Chats
                </h2>

                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close sidebar"
                    className="flex h-9 w-9 items-center justify-center rounded-lg text-[#718078] transition-colors hover:bg-[#e5ece7] md:hidden"
                >
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        className="h-5 w-5"
                    >
                        <path d="m18 6-12 12M6 6l12 12" />
                    </svg>
                </button>
            </div>

            {/* New Chat */}
            <Link
                to="/"
                onClick={(event) => {
                    if (busy) {
                        event.preventDefault();
                        return;
                    }

                    onClose();
                }}
                className="mb-6 flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#00684a] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#00543c]"
            >
                <span aria-hidden="true" className="text-lg leading-none">
                    ＋
                </span>
                New chat
            </Link>

            {/* Recent Chats Heading */}
            <div className="mb-2 shrink-0 px-1">
                <h3 className="text-[11px] font-semibold uppercase tracking-wider text-[#829087]">
                    Recent chats
                </h3>
            </div>

            {/* Recent Chats List */}
            <nav
                aria-label="Recent chats"
                className="min-h-0 flex-1 space-y-1 overflow-y-auto overscroll-contain scrollbar-none [&::-webkit-scrollbar]:hidden"
            >
                {loading && (
                    <p className="px-3 py-3 text-sm text-[#829087]">
                        Loading chats...
                    </p>
                )}

                {error && (
                    <p role="alert" className="px-3 py-3 text-sm text-red-600">
                        {error}
                    </p>
                )}

                {!loading && !error && chats.length === 0 && (
                    <p className="px-3 py-3 text-sm text-[#829087]">
                        No chats yet.
                    </p>
                )}

                {chats.map((chat) => (
                    <div
                        key={chat._id}
                        className="group flex min-w-0 items-center gap-1"
                    >
                        <Link
                            to={`/chat/${chat._id}`}
                            onClick={(event) => {
                                if (busy) {
                                    event.preventDefault();
                                    return;
                                }

                                onClose();
                            }}
                            aria-current={
                                chatId === chat._id ? "page" : undefined
                            }
                            className={`min-w-0 flex-1 truncate rounded-xl px-3 py-3 text-sm transition-colors ${
                                chatId === chat._id
                                    ? "bg-[#dcebe2] font-semibold text-[#00684a]"
                                    : "text-[#526158] hover:bg-[#e5ece7] hover:text-[#26332e]"
                            }`}
                        >
                            {chat.topic}
                        </Link>

                        <button
                            type="button"
                            onClick={() => handleDeleteChat(chat._id)}
                            disabled={Boolean(deletingId) || busy}
                            aria-label={`Delete chat ${chat.topic}`}
                            title="Delete chat"
                            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#829087] transition-colors hover:bg-red-50 hover:text-red-500 disabled:opacity-50 md:opacity-0 md:group-hover:opacity-100 md:focus:opacity-100"
                        >
                            <svg
                                aria-hidden="true"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="h-4 w-4"
                            >
                                <path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 10v6M14 10v6" />
                            </svg>
                        </button>
                    </div>
                ))}
            </nav>

            {/* Profile Section */}
            <Profile
                chats={chats}
                onClose={onClose}
            />

        </aside>
    );
}
