import React, { useState, useRef, useEffect, useCallback, useId } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ArrowUp,
  ArrowRight,
  RotateCcw,
  ExternalLink,
  MessageSquare,
  Maximize2,
  Minimize2,
  Sparkles,
  Layers,
  FolderOpen,
  Rocket,
} from "lucide-react";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  isError?: boolean;
}

const SUGGESTED_PROMPTS = [
  { label: "What does Zeploy do?", icon: Sparkles },
  { label: "What services do you offer?", icon: Layers },
  { label: "Show me your projects", icon: FolderOpen },
  { label: "How do I start a project?", icon: Rocket },
];

// Clean, lightweight Markdown formatter for assistant responses
function FormattedContent({ text }: { text: string }) {
  const rendered = React.useMemo(() => {
    if (!text) return null;

    const lines = text.split("\n");
    const elements: React.ReactNode[] = [];
    let inList = false;
    let listItems: string[] = [];
    let listType: "ul" | "ol" = "ul";

    const flushList = () => {
      if (inList && listItems.length > 0) {
        if (listType === "ul") {
          elements.push(
            <ul key={`ul-${elements.length}`} className="list-disc pl-4 space-y-1 my-2 text-text">
              {listItems.map((item, idx) => (
                <li key={idx} className="leading-relaxed">
                  {parseInline(item)}
                </li>
              ))}
            </ul>
          );
        } else {
          elements.push(
            <ol key={`ol-${elements.length}`} className="list-decimal pl-4 space-y-1 my-2 text-text">
              {listItems.map((item, idx) => (
                <li key={idx} className="leading-relaxed">
                  {parseInline(item)}
                </li>
              ))}
            </ol>
          );
        }
        listItems = [];
        inList = false;
      }
    };

    const parseInline = (str: string): React.ReactNode => {
      const parts: React.ReactNode[] = [];
      let cursor = 0;
      const regex = /(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)]+\)|`[^`]+`)/g;
      let match: RegExpExecArray | null;

      while ((match = regex.exec(str)) !== null) {
        if (match.index > cursor) {
          parts.push(str.substring(cursor, match.index));
        }
        const token = match[0];
        if (token.startsWith("**") && token.endsWith("**")) {
          parts.push(
            <strong key={match.index} className="text-text-heading font-semibold">
              {token.slice(2, -2)}
            </strong>
          );
        } else if (token.startsWith("*") && token.endsWith("*")) {
          parts.push(
            <em key={match.index} className="text-text-muted italic">
              {token.slice(1, -1)}
            </em>
          );
        } else if (token.startsWith("`") && token.endsWith("`")) {
          parts.push(
            <code
              key={match.index}
              className="bg-highlight-bg text-accent-text px-1.5 py-0.5 rounded font-mono text-[11px] border border-highlight-border"
            >
              {token.slice(1, -1)}
            </code>
          );
        } else if (token.startsWith("[") && token.includes("](")) {
          const m = token.match(/\[([^\]]+)\]\(([^)]+)\)/);
          if (m) {
            const isExternal = m[2].startsWith("http");
            parts.push(
              <a
                key={match.index}
                href={m[2]}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                className="text-accent-text hover:text-text-heading underline underline-offset-2 transition-colors font-medium inline-flex items-center gap-0.5"
              >
                {m[1]}
                {isExternal && <ExternalLink className="w-2.5 h-2.5 inline ml-0.5 opacity-70" />}
              </a>
            );
          }
        }
        cursor = regex.lastIndex;
      }

      if (cursor < str.length) {
        parts.push(str.substring(cursor));
      }

      return parts.length > 0 ? parts : str;
    };

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const trimmed = line.trim();

      if (!trimmed) {
        flushList();
        continue;
      }

      // Headers (### or ##)
      if (trimmed.startsWith("### ")) {
        flushList();
        elements.push(
          <h4 key={`h-${i}`} className="font-display font-semibold text-text-heading text-sm mt-3 mb-1 tracking-[-0.02em]">
            {parseInline(trimmed.slice(4))}
          </h4>
        );
        continue;
      }
      if (trimmed.startsWith("## ")) {
        flushList();
        elements.push(
          <h3 key={`h-${i}`} className="font-display font-semibold text-text-heading text-base mt-3.5 mb-1.5 tracking-[-0.022em]">
            {parseInline(trimmed.slice(3))}
          </h3>
        );
        continue;
      }

      // Unordered list (* or -)
      const ulMatch = trimmed.match(/^[\*\-]\s+(.+)/);
      if (ulMatch) {
        if (!inList || listType !== "ul") {
          flushList();
          inList = true;
          listType = "ul";
        }
        listItems.push(ulMatch[1]);
        continue;
      }

      // Ordered list (1., 2., etc.)
      const olMatch = trimmed.match(/^\d+\.\s+(.+)/);
      if (olMatch) {
        if (!inList || listType !== "ol") {
          flushList();
          inList = true;
          listType = "ol";
        }
        listItems.push(olMatch[1]);
        continue;
      }

      flushList();
      elements.push(
        <p key={`p-${i}`} className="my-1.5 leading-relaxed text-text">
          {parseInline(trimmed)}
        </p>
      );
    }

    flushList();
    return elements;
  }, [text]);

  return <div className="space-y-0.5 text-sm">{rendered}</div>;
}

function ZeeAvatar({ size = "sm" }: { size?: "sm" | "md" | "lg" }) {
  const cls = size === "lg" ? "h-16 w-16 shadow-[0_12px_40px_-8px_rgba(47,102,240,0.7)]" : size === "md" ? "h-10 w-10" : "h-7 w-7";
  return (
    <img
      src={size === "lg" ? "/zee-bot.webp" : "/zee-bot-128.webp"}
      alt=""
      width={size === "lg" ? 64 : size === "md" ? 40 : 28}
      height={size === "lg" ? 64 : size === "md" ? 40 : 28}
      draggable={false}
      className={`shrink-0 select-none rounded-full object-cover pointer-events-none ring-1 ring-border-strong ${cls}`}
    />
  );
}

/** Opens the Zee chat from anywhere on the site, optionally sending a first question. */
export function openZee(message?: string) {
  window.dispatchEvent(new CustomEvent("zee:open", { detail: { message } }));
}

export default function Zee() {
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isWaiting, setIsWaiting] = useState(false);
  const [isStreaming, setIsStreaming] = useState(false);

  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  const chatContainerRef = useRef<HTMLDivElement | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const titleId = useId();

  // Smart auto-scroll: only scrolls if user was already near bottom
  const scrollToBottom = useCallback((force = false) => {
    const container = chatContainerRef.current;
    if (!container) return;

    if (force) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
      return;
    }

    const distanceFromBottom =
      container.scrollHeight - container.scrollTop - container.clientHeight;
    if (distanceFromBottom < 120) {
      messagesEndRef.current?.scrollIntoView({ behavior: "auto" });
    }
  }, []);

  useEffect(() => {
    if (isOpen) {
      if (messages.length > 0) scrollToBottom(true);
      const timer = setTimeout(() => {
        if (window.innerWidth >= 640) {
          inputRef.current?.focus();
        }
      }, 80);
      return () => clearTimeout(timer);
    }
  }, [isOpen, scrollToBottom]);

  useEffect(() => {
    if (isOpen && (messages.length > 0 || isStreaming || isWaiting)) {
      scrollToBottom(isWaiting);
    }
  }, [messages, isStreaming, isWaiting, isOpen, scrollToBottom]);

  // Escape key closes window (or collapses if expanded)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        if (isExpanded) {
          setIsExpanded(false);
        } else {
          setIsOpen(false);
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, isExpanded]);

  const handleSendMessage = async (textToSend?: string) => {
    const rawText = textToSend ?? inputValue;
    const text = rawText.trim();
    if (!text || isWaiting || isStreaming) return;

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      role: "user",
      content: text,
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    if (!textToSend) setInputValue("");
    setIsWaiting(true);
    setIsStreaming(false);

    const conversationHistory = nextMessages.slice(-10).map((m) => ({
      role: m.role,
      content: m.content,
    }));

    const assistantMsgId = `assistant-${Date.now()}`;

    try {
      const res = await fetch("/api/zee?stream=true", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "text/event-stream, application/json",
        },
        body: JSON.stringify({
          message: text,
          history: conversationHistory,
          stream: true,
        }),
      });

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }

      const contentType = res.headers.get("content-type") || "";

      if (contentType.includes("text/event-stream") && res.body) {
        const reader = res.body.getReader();
        const decoder = new TextDecoder("utf-8");
        let accumulated = "";
        let buffer = "";
        let hasStartedStreaming = false;

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const parts = buffer.split("\n\n");
          buffer = parts.pop() || "";

          for (const part of parts) {
            const trimmed = part.trim();
            if (!trimmed.startsWith("data:")) continue;
            const dataStr = trimmed.replace(/^data:\s*/, "");
            if (dataStr === "[DONE]") break;

            try {
              const parsed = JSON.parse(dataStr);
              if (parsed.delta) {
                if (!hasStartedStreaming) {
                  hasStartedStreaming = true;
                  setIsWaiting(false);
                  setIsStreaming(true);
                  setMessages((prev) => [
                    ...prev,
                    {
                      id: assistantMsgId,
                      role: "assistant",
                      content: parsed.delta,
                    },
                  ]);
                  accumulated = parsed.delta;
                } else {
                  accumulated += parsed.delta;
                  setMessages((prev) =>
                    prev.map((m) =>
                      m.id === assistantMsgId ? { ...m, content: accumulated } : m
                    )
                  );
                }
              } else if (parsed.error) {
                throw new Error(parsed.error);
              }
            } catch {
              // Ignore non-JSON lines
            }
          }
        }

        setIsWaiting(false);
        setIsStreaming(false);
      } else {
        const data = await res.json();
        const replyText =
          data?.reply ||
          "Zee couldn't respond right now. Please try again.";

        setIsWaiting(false);
        setMessages((prev) => [
          ...prev,
          {
            id: assistantMsgId,
            role: "assistant",
            content: replyText,
          },
        ]);
      }
    } catch (err) {
      console.error("[Zee Chat Error]:", err);
      setIsWaiting(false);
      setIsStreaming(false);

      const errorMsg: Message = {
        id: `error-${Date.now()}`,
        role: "assistant",
        content: "Zee couldn't respond right now. Please try again.",
        isError: true,
      };

      setMessages((prev) => [...prev, errorMsg]);
    }
  };

  // Let other parts of the site open the chat (see openZee).
  const sendRef = useRef(handleSendMessage);
  sendRef.current = handleSendMessage;
  useEffect(() => {
    const onOpen = (e: Event) => {
      const message = (e as CustomEvent<{ message?: string }>).detail?.message?.trim();
      setIsOpen(true);
      if (message) setTimeout(() => sendRef.current(message), 150);
    };
    window.addEventListener("zee:open", onOpen);
    return () => window.removeEventListener("zee:open", onOpen);
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleContactClick = () => {
    setIsOpen(false);
    setIsExpanded(false);
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    } else {
      window.location.href = "/#contact";
    }
  };

  const handleClearChat = () => {
    setMessages([]);
    setInputValue("");
    setIsWaiting(false);
    setIsStreaming(false);
  };

  const iconBtn =
    "flex h-8 w-8 items-center justify-center rounded-full text-text-subtle transition-colors hover:bg-surface-hover hover:text-text-heading cursor-pointer";
  const canSend = !!inputValue.trim() && !isWaiting && !isStreaming;


  return (
    <>
      {/* 1. FLOATING LAUNCHER (When Closed) */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            key="zee-launcher"
            onClick={() => setIsOpen(true)}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            aria-label="Open Zee AI Assistant"
            className="first-screen group fixed bottom-4 right-4 z-[60] flex h-14 w-14 cursor-pointer items-center justify-center rounded-full shadow-[0_12px_32px_-8px_rgba(47,102,240,0.75)] ring-2 ring-[#2F66F0]/60 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-bg sm:bottom-5 sm:right-5 sm:h-16 sm:w-16"
          >
            <span aria-hidden="true" className="absolute inset-0 rounded-full bg-[#2F66F0]/30 animate-ping [animation-duration:2.6s] motion-reduce:animate-none" />
            <img src="/zee-bot-128.webp" alt="" width="64" height="64" className="relative h-full w-full select-none rounded-full object-cover pointer-events-none" draggable={false} />
            <span className="pointer-events-none absolute right-[calc(100%+12px)] hidden whitespace-nowrap rounded-full border border-border-strong bg-bg px-3 py-1.5 text-[13px] text-text-heading opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100 sm:block">
              Ask Zee
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* 2. BACKDROP OVERLAY FOR EXPANDED MODE */}
      <AnimatePresence>
        {isOpen && isExpanded && (
          <motion.div
            key="zee-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsExpanded(false)}
            className="fixed inset-0 z-[65] bg-black/70 backdrop-blur-sm"
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      {/* 3. CHAT WINDOW */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="zee-panel"
            role="dialog"
            aria-labelledby={titleId}
            aria-modal="true"
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className={`fixed flex select-text flex-col overflow-hidden rounded-3xl border border-border-strong/70 bg-bg shadow-[0_40px_80px_-20px_rgba(0,0,0,0.85)] ${
              isExpanded
                ? "inset-2 z-[70] h-[calc(100dvh-16px)] w-[calc(100vw-16px)] sm:inset-auto sm:left-1/2 sm:top-1/2 sm:h-[min(760px,86dvh)] sm:w-[min(920px,82vw)] sm:-translate-x-1/2 sm:-translate-y-1/2"
                : "bottom-2 left-2 right-2 z-[60] h-[calc(100dvh-16px)] w-[calc(100vw-16px)] sm:bottom-5 sm:left-auto sm:right-5 sm:h-[min(620px,calc(100dvh-96px))] sm:w-[400px]"
            }`}
          >
            {/* soft glow behind the header */}
            <span aria-hidden="true" className="pointer-events-none absolute -top-32 left-1/2 h-64 w-[120%] -translate-x-1/2 rounded-full bg-[#2F66F0]/20 blur-3xl" />

            {/* HEADER */}
            <header className="relative flex shrink-0 items-center justify-between gap-3 border-b border-border px-4 py-3.5">
              <div className="flex min-w-0 items-center gap-3">
                <span className="relative">
                  <ZeeAvatar size="md" />
                  <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-bg bg-[#34D399]" />
                </span>
                <div className="min-w-0">
                  <h2 id={titleId} className="truncate font-display text-[16px] font-semibold leading-tight text-text-heading">
                    Zee
                  </h2>
                  <p className="truncate text-[12px] leading-tight text-text-subtle">Zeploy AI assistant · Replies instantly</p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-0.5">
                {messages.length > 0 && (
                  <button onClick={handleClearChat} title="New conversation" aria-label="Start a new conversation" className={iconBtn}>
                    <RotateCcw className="h-4 w-4" />
                  </button>
                )}
                <button
                  onClick={() => setIsExpanded(!isExpanded)}
                  title={isExpanded ? "Make smaller" : "Make bigger"}
                  aria-label={isExpanded ? "Collapse chat" : "Expand chat"}
                  className={iconBtn}
                >
                  {isExpanded ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
                </button>
                <button
                  onClick={() => {
                    setIsOpen(false);
                    setIsExpanded(false);
                  }}
                  title="Close (Esc)"
                  aria-label="Close chat"
                  className={iconBtn}
                >
                  <X className="h-[18px] w-[18px]" />
                </button>
              </div>
            </header>

            {/* CHAT AREA */}
            <div
              ref={chatContainerRef}
              className={`relative min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain px-4 py-5 [scrollbar-color:var(--color-border-strong)_transparent] [scrollbar-width:thin] ${
                isExpanded ? "mx-auto w-full max-w-3xl" : ""
              }`}
            >
              {/* WELCOME */}
              {messages.length === 0 && (
                <div className="flex flex-col items-center px-1 pt-1 text-center">
                  <ZeeAvatar size="lg" />
                  <h3 className="mt-4 font-display text-[22px] font-semibold tracking-[-0.02em] text-text-heading">Hi, I&apos;m Zee</h3>
                  <p className="mt-2 max-w-[300px] text-[14px] leading-relaxed text-text-muted">
                    Ask me anything about Zeploy: our services, past projects, timelines or how to get started.
                  </p>

                  <div className={`mt-6 w-full border-t border-border text-left ${isExpanded ? "max-w-xl" : ""}`}>
                    {SUGGESTED_PROMPTS.map(({ label, icon: Icon }) => (
                      <button
                        key={label}
                        onClick={() => handleSendMessage(label)}
                        className="group flex w-full cursor-pointer items-center gap-3 border-b border-border py-3.5 text-left"
                      >
                        <Icon className="h-[18px] w-[18px] text-text-subtle transition-colors group-hover:text-text-heading" strokeWidth={1.6} />
                        <span className="flex-1 text-[14px] text-text transition-colors group-hover:text-text-heading">{label}</span>
                        <ArrowRight className="h-4 w-4 text-text-subtle transition-[color,transform] group-hover:translate-x-0.5 group-hover:text-text-heading" />
                      </button>
                    ))}
                  </div>

                  <button
                    onClick={handleContactClick}
                    className="mt-6 inline-flex cursor-pointer items-center gap-1.5 text-[13px] text-text-subtle transition-colors hover:text-text-heading"
                  >
                    Prefer a person? Talk to the team <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}

              {/* MESSAGES */}
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.18 }}
                  className={`flex gap-2.5 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  {msg.role === "assistant" && (
                    <span className="mt-0.5">
                      <ZeeAvatar />
                    </span>
                  )}
                  <div
                    className={
                      msg.role === "user"
                        ? "max-w-[82%] rounded-2xl rounded-br-md bg-primary px-4 py-2.5 text-[14px] font-medium text-on-primary"
                        : "max-w-[88%] pt-0.5 text-[14px] leading-relaxed text-text"
                    }
                  >
                    {msg.role === "user" ? (
                      <p className="whitespace-pre-wrap">{msg.content}</p>
                    ) : (
                      <>
                        <FormattedContent text={msg.content} />
                        {msg.isError && (
                          <div className="mt-3 flex items-center gap-2 border-t border-border pt-3">
                            <button
                              onClick={() => {
                                const lastUser = [...messages].reverse().find((m) => m.role === "user");
                                if (lastUser) handleSendMessage(lastUser.content);
                              }}
                              className="cursor-pointer rounded-full border border-border-strong px-3 py-1.5 text-xs font-medium text-text transition-colors hover:bg-surface-hover"
                            >
                              Try again
                            </button>
                            <button
                              onClick={handleContactClick}
                              className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-primary px-3 py-1.5 text-xs font-semibold text-on-primary transition-colors hover:bg-primary-hover"
                            >
                              <MessageSquare className="h-3 w-3" />
                              Contact Zeploy
                            </button>
                          </div>
                        )}
                      </>
                    )}
                  </div>
                </motion.div>
              ))}

              {/* TYPING INDICATOR */}
              {isWaiting && (
                <motion.div initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} className="flex items-start gap-2.5">
                  <span className="mt-0.5">
                    <ZeeAvatar />
                  </span>
                  <div className="flex items-center gap-1.5 py-2.5">
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-text-subtle [animation-delay:-0.3s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-text-subtle [animation-delay:-0.15s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-text-subtle" />
                  </div>
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* INPUT */}
            <div className="relative shrink-0 border-t border-border px-3 pb-3 pt-3">
              <div
                className={`flex items-end gap-2 rounded-2xl border border-border-strong bg-surface/60 py-1.5 pl-4 pr-1.5 transition-colors focus-within:border-text-subtle ${
                  isExpanded ? "mx-auto max-w-3xl" : ""
                }`}
              >
                <textarea
                  ref={inputRef}
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Type your question..."
                  rows={1}
                  disabled={isWaiting || isStreaming}
                  aria-label="Ask Zee anything"
                  className="max-h-24 min-h-[40px] w-full resize-none bg-transparent py-2.5 font-sans text-[14px] leading-snug text-text-heading outline-none placeholder:text-text-subtle disabled:opacity-50"
                  style={{ height: "auto" }}
                />
                <button
                  onClick={() => handleSendMessage()}
                  disabled={!canSend}
                  aria-label="Send message"
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors ${
                    canSend ? "cursor-pointer bg-primary text-on-primary hover:bg-primary-hover" : "cursor-not-allowed bg-surface-hover text-text-subtle"
                  }`}
                >
                  <ArrowUp className="h-4 w-4" />
                </button>
              </div>
              <p className={`mt-2 text-center text-[11px] text-text-subtle ${isExpanded ? "mx-auto max-w-3xl" : ""}`}>
                Zee is an AI and can make mistakes. For quotes, talk to the team.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
