// src/components/MaxChat.tsx

import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import type { MaxMessage } from "../types";

interface MaxChatProps {
  isOpen: boolean;
  onClose: () => void;
}

const CHAT_AVAILABLE = true;

// Configure MAX API endpoint
const API_URL =
  import.meta.env.VITE_MAX_API_URL ||
  "https://pranjal-chat-api.vercel.app/api/chat";

function BubbleText({ text }: { text: string }) {
  const parts = text.trim().split(/\n{2,}/); // paragraphs on double+ newline
  return (
    <div className="space-y-1.5 whitespace-pre-line">
      {parts.map((p, i) => (
        <p key={i}>{p.trim()}</p>
      ))}
    </div>
  );
}

export default function MaxChat({ isOpen, onClose }: MaxChatProps) {
  const [messages, setMessages] = useState<MaxMessage[]>([
    {
      from: "max",
      text: "MAX covers Pranjal's portfolio projects, skills and experience.",
    },
  ]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);

  const inputRef = useRef<HTMLInputElement>(null);
  const logRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const opener = document.activeElement;
    inputRef.current?.focus({ preventScroll: true });
    return () => {
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true });
    };
  }, [isOpen]);

  useEffect(() => {
    const log = logRef.current;
    if (log) log.scrollTop = log.scrollHeight;
  }, [isOpen, messages, sending, apiError]);

  if (!isOpen) return null;

  const handleSend = async () => {
    const trimmed = input.trim();
    if (!CHAT_AVAILABLE || !trimmed || sending) return;

    const userMessage: MaxMessage = { from: "user", text: trimmed };

    inputRef.current?.focus({ preventScroll: true });
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setApiError(null);
    setSending(true);

    let failure = "MAX couldn’t answer just now. Please try again shortly.";
    try {
      const history = messages.slice(-40).map((m) => ({
        role: m.from === "user" ? "user" : "assistant",
        content: m.text,
      }));

      const res = await fetch(API_URL, {
        method: "POST",
        signal: AbortSignal.timeout(15000),
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: trimmed,
          history,
        }),
      });

      if (!res.ok) {
        if (res.status === 429)
          failure = "Please wait a moment before sending another question.";
        if (res.status === 400 || res.status === 413)
          failure =
            "Try a shorter question without links or special characters.";
        throw new Error();
      }
      const data = await res.json();
      if (
        data?.error ||
        typeof data?.answer !== "string" ||
        !data.answer.trim()
      ) {
        throw new Error();
      }
      setMessages((prev) => [...prev, { from: "max", text: data.answer }]);
    } catch {
      // Restore the unsent draft without polluting follow-up context.
      setMessages(messages);
      setInput(trimmed);
      setApiError(failure);
    } finally {
      setSending(false);
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (
      e.key === "Enter" &&
      !e.shiftKey &&
      !e.nativeEvent.isComposing &&
      !e.repeat
    ) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div
      role="dialog"
      aria-label="MAX portfolio assistant"
      onKeyDown={(event) => {
        if (event.key === "Escape") onClose();
      }}
      className="
        fixed bottom-24 right-5 z-[60]
        w-[360px] max-w-[calc(100vw-40px)] sm:w-[400px] lg:w-[430px]
        max-h-[min(72dvh,calc(100dvh-7rem))]
        rounded-2xl border border-sky-500/40
        bg-[#020817] backdrop-blur
        shadow-[0_26px_70px_rgba(15,23,42,0.98)]
        flex flex-col
      "
    >
      {/* Header */}
      <div className="px-4 py-3 flex items-center justify-between gap-2 border-b border-slate-800/80">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-sky-500/20 border border-sky-400/60 flex items-center justify-center text-[14px]">
            🤖
          </div>
          <div className="leading-tight">
            <div className="text-[12px] font-semibold text-slate-100">
              MAX — Portfolio Copilot
            </div>
            <div className="text-[10px] text-slate-400">
              {CHAT_AVAILABLE ? "Portfolio questions" : "Chat offline"}
            </div>
          </div>
        </div>
        <button
          aria-label="Close MAX"
          onClick={onClose}
          className="p-2 text-slate-300 hover:text-sky-400 text-[14px] leading-none"
        >
          ✕
        </button>
      </div>

      {!CHAT_AVAILABLE ? (
        <p role="status" className="px-4 py-4 text-sm text-slate-200">
          MAX is currently unavailable. You can reach me by{" "}
          <a
            href="#contact"
            onClick={onClose}
            className="text-sky-300 underline"
          >
            email or LinkedIn
          </a>
          .
        </p>
      ) : (
        <>
          {/* Messages */}
          <div
            ref={logRef}
            role="log"
            aria-label="Conversation"
            className="
              px-4 py-3 space-y-1.5
              overflow-y-auto overscroll-contain
              flex-1
              custom-scroll
            "
          >
            {messages.map((m, i) => (
              <div
                key={i}
                className={`text-[13px] leading-snug ${
                  m.from === "user" ? "text-right" : "text-left text-sky-100"
                }`}
              >
                <div
                  className={`
                    inline-block px-3 py-1.5 rounded-xl
                    ${
                      m.from === "user"
                        ? "bg-sky-500/15 text-sky-100 border border-sky-500/40"
                        : "bg-slate-900/80 text-slate-100 border border-slate-700/70"
                    }
                    max-w-[90%] [overflow-wrap:anywhere]
                  `}
                >
                  <BubbleText text={m.text} />
                </div>
              </div>
            ))}

            {sending && (
              <div role="status" className="text-xs text-sky-300 mt-1">
                MAX is thinking…
              </div>
            )}

            {apiError && (
              <div role="alert" className="text-xs text-amber-300 mt-2">
                {apiError}
              </div>
            )}
          </div>

          {/* Input */}
          <div className="px-3 py-3 border-t border-slate-800/80 flex items-center gap-2">
            <input
              ref={inputRef}
              type="text"
              maxLength={800}
              aria-label="Ask MAX"
              readOnly={sending}
              value={input}
              onChange={(e) => {
                setInput(e.target.value);
                setApiError(null);
              }}
              onKeyDown={handleKeyDown}
              placeholder="Ask about my projects…"
              className="
                min-w-0 flex-1 bg-slate-950/20 rounded-lg px-3 py-2
                outline-none
                text-base sm:text-sm text-slate-100
                placeholder:text-slate-400
                border border-slate-800/60 focus:border-sky-500/70
              "
            />
            <button
              onClick={handleSend}
              disabled={sending || !input.trim()}
              className={`
                px-3 py-2 rounded-lg
                text-sm font-medium
                ${
                  sending || !input.trim()
                    ? "bg-slate-700/70 text-slate-500 cursor-not-allowed"
                    : "bg-sky-500/90 text-slate-950 hover:bg-sky-400 transition"
                }
              `}
            >
              Send
            </button>
          </div>
        </>
      )}
    </div>
  );
}
