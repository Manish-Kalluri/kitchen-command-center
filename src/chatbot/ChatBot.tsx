import { useEffect, useRef, useState } from "react";
import type { CartItem, Product } from "../types";
import type { BotAction } from "./engine";
import { processMessage } from "./engine";
import type { LangCode } from "./languages";
import { languageNames, strings } from "./languages";
import "./chatbot.css";

type Message = {
  id: number;
  role: "user" | "bot";
  text: string;
};

type Props = {
  inventory: Product[];
  cart: CartItem[];
  byId: Record<string, Product>;
  deliveryMinimum: number;
  onAction: (action: BotAction) => void;
};

let nextId = 1;

export default function ChatBot({ inventory, cart, byId, deliveryMinimum, onAction }: Props) {
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState<LangCode>("en");
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [showLangPicker, setShowLangPicker] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open && messages.length === 0) {
      setMessages([{ id: nextId++, role: "bot", text: strings[lang].welcome }]);
    }
  }, [open, lang, messages.length]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  const send = () => {
    const trimmed = input.trim();
    if (!trimmed) return;

    const userMsg: Message = { id: nextId++, role: "user", text: trimmed };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    setTimeout(() => {
      const { reply, newLang } = processMessage(trimmed, lang, inventory, cart, byId, deliveryMinimum);
      if (newLang) setLang(newLang);
      const botMsg: Message = { id: nextId++, role: "bot", text: reply.text };
      setMessages((prev) => [...prev, botMsg]);
      if (reply.action.type !== "none") onAction(reply.action);
    }, 350);
  };

  const renderMarkdown = (text: string) => {
    const parts = text.split(/(\*\*[^*]+\*\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return <strong key={i}>{part.slice(2, -2)}</strong>;
      }
      return <span key={i}>{part}</span>;
    });
  };

  return (
    <>
      {/* FAB */}
      <button
        type="button"
        className="chat-fab"
        onClick={() => setOpen((v) => !v)}
        aria-label="Open chat assistant"
      >
        {open ? (
          <svg viewBox="0 0 24 24" width="24" height="24">
            <line x1="18" y1="6" x2="6" y2="18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <line x1="6" y1="6" x2="18" y2="18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" width="24" height="24">
            <path
              d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </button>

      {/* Panel */}
      {open && (
        <div className="chat-panel">
          <div className="chat-header">
            <div className="chat-header-left">
              <span className="chat-avatar">JS</span>
              <div>
                <strong>Silvert Assistant</strong>
                <span className="chat-status">Online &middot; {languageNames[lang]}</span>
              </div>
            </div>
            <button
              type="button"
              className="chat-lang-btn"
              onClick={() => setShowLangPicker((v) => !v)}
              title="Change language"
            >
              {lang.toUpperCase()}
            </button>
          </div>

          {showLangPicker && (
            <div className="chat-lang-picker">
              {(Object.keys(languageNames) as LangCode[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  className={`lp-btn ${code === lang ? "active" : ""}`}
                  onClick={() => {
                    setLang(code);
                    setShowLangPicker(false);
                    setMessages((prev) => [
                      ...prev,
                      {
                        id: nextId++,
                        role: "bot",
                        text: strings[code].langSwitched(languageNames[code]),
                      },
                    ]);
                  }}
                >
                  {languageNames[code]}
                </button>
              ))}
            </div>
          )}

          <div className="chat-messages">
            {messages.map((msg) => (
              <div key={msg.id} className={`chat-bubble ${msg.role}`}>
                {msg.text.split("\n").map((line, i) => (
                  <p key={i}>{renderMarkdown(line)}</p>
                ))}
              </div>
            ))}
            <div ref={bottomRef} />
          </div>

          <form
            className="chat-input-row"
            onSubmit={(e) => {
              e.preventDefault();
              send();
            }}
          >
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={strings[lang].placeholder}
            />
            <button type="submit" className="chat-send">
              <svg viewBox="0 0 24 24" width="18" height="18">
                <path d="M22 2L11 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />
                <path d="M22 2L15 22L11 13L2 9L22 2Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" fill="none" />
              </svg>
            </button>
          </form>
        </div>
      )}
    </>
  );
}
