
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router";
import api from "../api.js";
import { useAuthStore } from "../store/useAuthStore.js";
import { useChatStore } from "../store/useChatStore.js";

const MODEL = "openrouter/free";

function revealReply(text, onChange) {
  const characters = Array.from(text);
  const charactersPerStep = Math.max(1, Math.ceil(characters.length / 240));

  return new Promise((resolve) => {
    if (characters.length === 0) {
      resolve();
      return;
    }

    let shown = 0;

    const timer = setInterval(() => {
      shown = Math.min(shown + charactersPerStep, characters.length);
      onChange(characters.slice(0, shown).join(""));

      if (shown === characters.length) {
        clearInterval(timer);
        resolve();
      }
    }, 25);
  });
}

export default function ChatRoom({
  chatId,
  onChatsChanged,
  onBusyChange,
  currentUsage,
  tokenLimit,
  onUsageChange
}) {
  const navigate = useNavigate();
  const conversationRef = useRef(null);
  const setUser = useAuthStore((state) => state.setUser);
  const messages = useChatStore((state) => state.messagesByChatId[chatId]);
  const setChatMessages = useChatStore((state) => state.setChatMessages);

  const [draft, setDraft] = useState("");
  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState("");
  const [pendingQuestion, setPendingQuestion] = useState(null);
  const [visibleReply, setVisibleReply] = useState(null);

  function scrollToBottom() {
    requestAnimationFrame(() => {
      const conversation = conversationRef.current;

      if (conversation) {
        conversation.scrollTop = conversation.scrollHeight;
      }
    });
  }

  useEffect(() => {
    if (!chatId || messages !== undefined) return;

    let active = true;

    async function loadMessages() {
      setLoading(true);
      setError("");

      try {
        const response = await api.get(`/msg/${chatId}`);

        if (active) {
          setChatMessages(chatId, response.data.msg);
          scrollToBottom();
        }
      } catch (error) {
        if (!active) return;

        if (error.response?.status === 401) {
          setUser(null);
        } else {
          setError("Could not load this chat. Please refresh.");
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadMessages();

    return () => {
      active = false;
    };
  }, [chatId, messages, setChatMessages, setUser]);

  async function handleSend(event) {
    event.preventDefault();

    const content = draft.trim();

    if (!content || sending || deletingId || (chatId && messages === undefined)) return;

    setSending(true);
    onBusyChange(true);
    setError("");
    setPendingQuestion(content);
    setVisibleReply(null);
    setDraft("");
    scrollToBottom();

    try {
      const url = chatId ? `/msg/${chatId}` : "/msg";
      const body = chatId ? { content } : { content, model: MODEL };

      const response = await api.post(url, body);
      const savedChatId = response.data.chatId;

      onUsageChange({
        tokenUsed: response.data.tokenUsed,
        tokenLimit: response.data.usage.tokenLimit
      });

      setVisibleReply("");

      await revealReply(response.data.assistantMessage.content, (text) => {
        setVisibleReply(text);
        scrollToBottom();
      });

      setChatMessages(savedChatId, [
        ...(messages || []),
        response.data.userMessage,
        response.data.assistantMessage,
      ]);

      setPendingQuestion(null);
      setVisibleReply(null);
      onChatsChanged();

      if (!chatId) navigate(`/chat/${savedChatId}`);
    } catch (error) {
      setPendingQuestion(null);
      setVisibleReply(null);
      setDraft(content);

      if (error.response?.status === 401) {
        setUser(null);
      }
      else if (error.response?.status === 429) {
        onUsageChange({
          tokenUsed: error.response.data.tokenUsed,
          tokenLimit: error.response.data.tokenLimit
        });

        setError(error.response.data.message);
      }
      else {
        setError(error.response?.data?.message || "Message could not be sent. Try again.");
      }
    } finally {
      setSending(false);
      onBusyChange(false);
    }
  }

  return (
    <>
      {/* Conversation */}
      <section
        ref={conversationRef}
        className="mx-auto flex min-h-0 w-full max-w-3xl flex-1 flex-col gap-6 overflow-x-hidden overflow-y-auto overscroll-contain scroll-smooth px-4 py-5 scrollbar-none [&::-webkit-scrollbar]:hidden sm:gap-7 sm:px-6 sm:py-8 md:py-10"
        aria-label="Conversation"
      >
        {!chatId && !pendingQuestion && (
          <div className="flex flex-1 items-center justify-center px-2">
            <h2 className="max-w-xl text-center text-2xl font-semibold tracking-tight text-[#34443a] sm:text-3xl md:text-4xl">
              What can I help with?
            </h2>
          </div>
        )}

        {loading && (
          <p className="text-sm text-[#829087]">
            Loading messages...
          </p>
        )}

        {chatId && messages?.map((message) => (
          <div
            key={message._id}
            className={`group min-w-0 max-w-full whitespace-pre-wrap wrap-break-word ${
              message.role === "user"
                ? "ml-auto max-w-[94%] rounded-2xl bg-[#e8f0eb] px-4 py-3 text-[#34443a] sm:max-w-[85%] sm:px-5 sm:py-3.5"
                : "w-full py-2"
            }`}
          >
            <div className="mb-2 flex items-center justify-between gap-4">
              <p className="text-xs font-semibold text-[#829087]">
                {message.role === "user" ? "You" : "Assistant"}
              </p>
            </div>

            <p className="max-w-full whitespace-pre-wrap wrap-break-word text-sm leading-7 text-[#34443a] sm:text-[15px]">
              {message.content}
            </p>

            {message.role === "assistant" && message.usage?.totalTokens > 0 && (
              <p className="mt-3 text-xs text-[#9aa69f]">
                {message.usage.totalTokens} tokens used
              </p>
            )}
          </div>
        ))}

        {pendingQuestion && (
          <div className="ml-auto max-w-[94%] whitespace-pre-wrap wrap-break-word rounded-2xl bg-[#e8f0eb] px-4 py-3 sm:max-w-[85%] sm:px-5 sm:py-3.5">
            <p className="mb-2 text-xs font-semibold text-[#829087]">
              You
            </p>

            <p className="whitespace-pre-wrap wrap-break-word text-sm leading-7 text-[#34443a] sm:text-[15px]">
              {pendingQuestion}
            </p>
          </div>
        )}

        {pendingQuestion && visibleReply === null && (
          <p role="status" className="text-sm text-[#829087]">
            Thinking...
          </p>
        )}

        {visibleReply !== null && (
          <div className="w-full min-w-0 whitespace-pre-wrap wrap-break-word py-2">
            <p className="mb-2 text-xs font-semibold text-[#829087]">
              Assistant
            </p>

            <p className="whitespace-pre-wrap wrap-break-word text-sm leading-7 text-[#34443a] sm:text-[15px]">
              {visibleReply}
              <span className="animate-pulse text-[#00684a]">▍</span>
            </p>
          </div>
        )}

        {error && (
          <p role="alert" className="text-sm text-red-600">
            {error}
          </p>
        )}
      </section>

      {/* Message Composer */}
      <form
        onSubmit={handleSend}
        className="mx-auto mb-0 flex w-full max-w-3xl shrink-0 items-end gap-2 border-t border-[#e2e8e4] bg-[#f7f9f8] px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 sm:border-t-0 sm:bg-transparent sm:px-6 sm:pb-5 sm:pt-2"
      >
        <label htmlFor="message" className="sr-only">
          Your message
        </label>

        <div className="flex min-w-0 flex-1 items-end gap-2 rounded-2xl border border-[#dce5df] bg-white p-2 shadow-[0_3px_14px_rgba(35,55,43,0.06)] transition-colors focus-within:border-[#8bb9a1] sm:rounded-3xl sm:p-2.5">

          <textarea
            id="message"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="Message the assistant..."
            rows={1}
            disabled={sending || Boolean(deletingId) || (chatId && messages === undefined)}
            className="max-h-[30dvh] min-h-10 min-w-0 flex-1 resize-none bg-transparent px-2 py-2.5 text-sm leading-6 text-[#34443a] placeholder:text-[#9aa69f] outline-none disabled:opacity-50 sm:px-3 sm:text-[15px]"
          />

          <button
            type="submit"
            disabled={!draft.trim() || sending || Boolean(deletingId) || (chatId && messages === undefined)}
            aria-label="Send message"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#00684a] text-xl font-semibold text-white transition-colors hover:bg-[#00543c] disabled:cursor-not-allowed disabled:bg-[#dce5df] disabled:text-[#9aa69f] sm:h-11 sm:w-11 sm:rounded-2xl"
          >
            ↑
          </button>
        </div>
      </form>
    </>
  );
}