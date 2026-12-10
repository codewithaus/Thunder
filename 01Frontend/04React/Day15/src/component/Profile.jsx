
import { useState } from "react";
import { createPortal } from "react-dom";
import { useAuthStore } from "../store/useAuthStore";

export default function Profile({ chats = [], onClose }) {
    const user = useAuthStore((state) => state.user);
    const [isOpen, setIsOpen] = useState(false);

    const name = user?.name || "---";
    const email = user?.email || "---";
    const age = user?.age ?? "---";
    const totalTokenUsed = user?.usage?.totalTokenUsed ?? "---";
    const userPlan = user?.plan || "Free";

    const hasConversations = chats.length > 0;

    function openProfile() {
        onClose?.();
        setIsOpen(true);
    }

    function closeProfile() {
        setIsOpen(false);
    }

    // Show placeholders in the body until the user has a conversation.
    const profileValues = {
        totalTokenUsed: hasConversations ? totalTokenUsed : "---",
        userPlan: hasConversations ? userPlan : "---",
        name: hasConversations ? name : "---",
        age: hasConversations ? age : "---",
        email: hasConversations ? email : "---",
    };

    return (
        <>
            {/* Sidebar Profile Trigger */}
            <div className="mt-auto shrink-0 border-t border-[#dce5df] pt-4">
                <button
                    type="button"
                    onClick={openProfile}
                    className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition hover:bg-[#e5ece7]"
                >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#dcebe2] text-sm font-semibold text-[#00684a]">
                        {name !== "---" ? name.slice(0, 1).toUpperCase() : "?"}
                    </div>

                    <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-[#26332e]">
                            {name}
                        </p>
                        <p className="truncate text-xs text-[#829087]">
                            {email}
                        </p>
                    </div>

                    <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-4 w-4 shrink-0 text-[#829087]"
                    >
                        <path d="m9 18 6-6-6-6" />
                    </svg>
                </button>
            </div>

            {/* Full-screen Profile View */}
            {isOpen && createPortal(
                <div className="fixed inset-0 z-100 overflow-y-auto bg-[#f7f9f8]">

                    <div className="min-h-dvh w-full">

                        {/* Profile Header */}
                        <header className="bg-[#e5ece7] px-5 py-5 sm:px-8 sm:py-7">
                            <div className="mx-auto max-w-6xl">

                                <button
                                    type="button"
                                    onClick={closeProfile}
                                    className="mb-8 flex items-center gap-2 text-sm font-medium text-[#52645a] transition hover:text-[#00684a]"
                                >
                                    <svg
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        className="h-5 w-5"
                                    >
                                        <path d="m15 18-6-6 6-6" />
                                    </svg>
                                    Back to chat
                                </button>

                                <div className="flex items-center gap-4">
                                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#cbdcd0] text-2xl font-semibold text-[#00684a]">
                                        {name !== "---" ? name.slice(0, 1).toUpperCase() : "?"}
                                    </div>

                                    <div className="min-w-0">
                                        <h1 className="truncate text-xl font-semibold text-[#26332e] sm:text-2xl">
                                            {name}
                                        </h1>

                                        <p className="mt-1 truncate text-sm text-[#65766b]">
                                            {email}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </header>

                        {/* Profile Body */}
                        <main className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-8 sm:py-8">

                            <h2 className="mb-5 text-lg font-semibold text-[#26332e]">
                                Account information
                            </h2>

                            <div className="relative">

                                {/* Information Cards */}
                                <div
                                    className={`grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 ${
                                        !hasConversations
                                            ? "blur-sm select-none"
                                            : ""
                                    }`}
                                >
                                    <ProfileCard
                                        label="Total tokens used"
                                        value={profileValues.totalTokenUsed}
                                    />

                                    <ProfileCard
                                        label="User plan"
                                        value={profileValues.userPlan}
                                    />

                                    <ProfileCard
                                        label="Name"
                                        value={profileValues.name}
                                    />

                                    <ProfileCard
                                        label="Age"
                                        value={profileValues.age}
                                    />

                                    <ProfileCard
                                        label="Email address"
                                        value={profileValues.email}
                                    />
                                </div>

                                {/* Empty Conversation Overlay */}
                                {!hasConversations && (
                                    name.trim().toLowerCase() === "shravan gupta"?
                                    <div className="absolute inset-0 z-10 flex items-center justify-center px-3">
                                        <div className="w-full max-w-sm rounded-2xl border border-[#e2e8e4] bg-white/95 px-6 py-8 text-center shadow-sm">

                                            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#e8f0eb] text-[#00684a]">
                                                <svg
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    strokeWidth="1.8"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    className="h-6 w-6"
                                                >
                                                    <path d="M21 11.5a8.5 8.5 0 0 1-12.2 7.6L3 21l1.9-5.8A8.5 8.5 0 1 1 21 11.5Z" />
                                                </svg>
                                            </div>

                                            <h3 className="text-base font-semibold text-[#26332e]">
                                                Start a conversation first
                                            </h3>

                                            <p className="mt-2 text-sm leading-6 text-[#829087]">
                                                💖💗🥰💞Kripalini 🗣️: Your Profile info will appear here once you start your first conversation.Not with me BTW😅!
                                            </p>
                                        </div>
                                    </div>
                                    :
                                    <div className="absolute inset-0 z-10 flex items-center justify-center px-3">
                                        <div className="w-full max-w-sm rounded-2xl border border-[#e2e8e4] bg-white/95 px-6 py-8 text-center shadow-sm">

                                            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#e8f0eb] text-[#00684a]">
                                                <svg
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    strokeWidth="1.8"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    className="h-6 w-6"
                                                >
                                                    <path d="M21 11.5a8.5 8.5 0 0 1-12.2 7.6L3 21l1.9-5.8A8.5 8.5 0 1 1 21 11.5Z" />
                                                </svg>
                                            </div>

                                            <h3 className="text-base font-semibold text-[#26332e]">
                                                Start a conversation first
                                            </h3>

                                            <p className="mt-2 text-sm leading-6 text-[#829087]">
                                                Your Profile info will appear here once you start your first conversation.
                                            </p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </main>
                    </div>
                </div>,
                document.body
            )}
        </>
    );
}


/* Reusable Profile Information Card */
function ProfileCard({ label, value }) {
    return (
        <div className="flex min-h-24 flex-col justify-between gap-3 rounded-xl border border-[#e2e8e4] bg-white p-5 shadow-sm">
            <p className="text-sm text-[#829087]">
                {label}
            </p>

            <p className="wrap-break-word text-base font-semibold text-[#26332e]">
                {value}
            </p>
        </div>
    );
}
