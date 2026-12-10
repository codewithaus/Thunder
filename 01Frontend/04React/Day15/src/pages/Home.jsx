
import { useEffect, useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router";
import api from "../api.js";
import ChatSidebar from "../component/ChatSideBar.jsx";
import ChatRoom from "../component/ChatRoom.jsx";
import { useAuthStore } from "../store/useAuthStore.js";
import { useChatStore } from "../store/useChatStore.js";

function Home() {
  const { chatId } = useParams();
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);
  const setUser = useAuthStore((state) => state.setUser);
  const clearChats = useChatStore((state) => state.clearChats);

  const [status, setStatus] = useState(user ? "ready" : "loading");
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState("");
  const [refreshChats, setRefreshChats] = useState(0);
  const [chatBusy, setChatBusy] = useState(false);
  const [currentUsage, setCurrentUsage] = useState(null);
  const [tokenLimit, setTokenLimit] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    async function loadHome() {
      try {
        const response  = await api.get("/user/profile");
        const { name, age, email, usage } = response.data;

        setUser({ name, age, email, usage });
        setStatus("ready");
      } catch (error) {
        if (error.response?.status === 401) {
          setStatus("logged-out");
        } else {
          setStatus("error");
        }
      }
    }

    loadHome();
  }, []);

  async function handleLogout() {
    setIsLoggingOut(true);
    setLogoutError("");

    try {
      await api.post("/user/logout");
    } catch (error) {
      if (error.response?.status !== 401) {
        setLogoutError("Could not log out. Please try again.");
        setIsLoggingOut(false);
        return;
      }
    }

    setStatus("logging-out");
    clearChats();
    setUser(null);
    navigate("/login", { replace: true });
  }

  if (status === "loading") {
    return (
      <p className="flex min-h-dvh items-center justify-center bg-[#f7f9f8] p-6 text-sm text-[#718078]">
        Checking your session...
      </p>
    );
  }

  if (status === "logging-out") {
    return (
      <p className="flex min-h-dvh items-center justify-center bg-[#f7f9f8] p-6 text-sm text-[#718078]">
        Logging out...
      </p>
    );
  }

  if (status === "error") {
    return (
      <p className="flex min-h-dvh items-center justify-center bg-[#f7f9f8] p-6 text-sm text-red-600">
        Could not check your session. Please refresh.
      </p>
    );
  }

  if (status === "logged-out" || !user) {
    return <Navigate to="/signup" replace />;
  }

  function refreshSidebar() {
    setRefreshChats((count) => count + 1);
  }

  return (
    <main className="flex h-dvh min-h-0 w-full overflow-hidden bg-[#f7f9f8] text-[#26332e]">

      {/* Mobile sidebar backdrop */}
      {isSidebarOpen && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={() => setIsSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/30 backdrop-blur-[1px] md:hidden"
        />
      )}

      <ChatSidebar
        chatId={chatId}
        refreshChats={refreshChats}
        onChatsChanged={refreshSidebar}
        busy={chatBusy}
        onBusyChange={setChatBusy}
        mobileOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      {/* Main application area */}
      <div className="flex min-h-0 min-w-0 flex-1 flex-col">

        {/* Header */}
        <header className="z-10 flex min-h-14 shrink-0 items-center justify-between gap-3 border-b border-[#e2e8e4] bg-white px-3 py-2.5 sm:min-h-16 sm:px-5 sm:py-3">

          {/* Left section */}
          <div className="flex min-w-0 items-center gap-3">

            {/* Mobile menu */}
            <button
              type="button"
              onClick={() => setIsSidebarOpen(true)}
              aria-label="Open chat history"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#526158] transition-colors hover:bg-[#f0f4f1] md:hidden"
            >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              className="h-5 w-5"
            >
            <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            </button>

            {/* Current Usage */}
            <p className="truncate text-xs font-medium text-[#526158] sm:text-sm">
              {currentUsage !== null && tokenLimit !== null
                ? `Current usage: ${currentUsage.toLocaleString()} / ${tokenLimit.toLocaleString()} tokens`
                : "Current usage: --"
              }
            </p>
          </div>

            {/* Right section */}
            <button
              type="button"
              onClick={handleLogout}
              disabled={isLoggingOut || chatBusy}
              className="shrink-0 rounded-lg border border-[#dce5df] bg-white px-3 py-2 text-xs font-medium text-[#42534a] transition-colors hover:border-[#00684a] hover:bg-[#f0f7f3] hover:text-[#00684a] disabled:cursor-not-allowed disabled:opacity-50 sm:px-3.5 sm:text-sm"
            >
              {isLoggingOut ? "Logging out..." : "Log out"}
            </button>

        </header>

        {/* Conversation */}
        <ChatRoom
          key={chatId || "new"}
          chatId={chatId}
          onChatsChanged={refreshSidebar}
          onBusyChange={setChatBusy}
          currentUsage={currentUsage}
          tokenLimit={tokenLimit}
          onUsageChange={({ tokenUsed, tokenLimit }) => {
            setCurrentUsage(tokenUsed);
            setTokenLimit(tokenLimit);
          }}
        />
      </div>
    </main>
  );
}

export default Home;
