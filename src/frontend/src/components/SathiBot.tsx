import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Bot, MessageCircle, Minus, Send, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { getBotResponse } from "../lib/api";
import { uid } from "../lib/utils-app";
import type { BotMessage } from "../types";

const WELCOME: BotMessage = {
  id: "welcome",
  role: "bot",
  text: "Hi! I'm Sathi Bot 🤖 How can I help you today? You can ask me about finding rides, connecting with strangers, costs, or anything about Sathi Ride!",
  createdAt: Date.now(),
};

export default function SathiBot() {
  const [open, setOpen] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const [messages, setMessages] = useState<BotMessage[]>([WELCOME]);
  const [text, setText] = useState("");
  const [thinking, setThinking] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open && !minimized) {
      bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [open, minimized]);

  async function handleSend(e: React.FormEvent) {
    e.preventDefault();
    if (!text.trim() || thinking) return;
    const userMsg: BotMessage = {
      id: uid(),
      role: "user",
      text: text.trim(),
      createdAt: Date.now(),
    };
    setMessages((m) => [...m, userMsg]);
    setText("");
    setThinking(true);
    await new Promise((r) => setTimeout(r, 800 + Math.random() * 600));
    const response = getBotResponse(userMsg.text);
    setMessages((m) => [
      ...m,
      { id: uid(), role: "bot", text: response, createdAt: Date.now() },
    ]);
    setThinking(false);
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && !minimized && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="w-80 bg-card border border-border rounded-2xl shadow-elevated overflow-hidden flex flex-col"
            style={{ height: 420 }}
            data-ocid="sathi_bot.dialog"
          >
            {/* Header — pink→purple bot gradient */}
            <div className="gradient-bot px-4 py-3 flex items-center gap-2">
              <Bot className="w-5 h-5 text-white" />
              <div className="flex-1 min-w-0">
                <p className="text-white font-semibold text-sm">Sathi Bot</p>
                <p className="text-white/70 text-xs">Always here to help</p>
              </div>
              <button
                type="button"
                onClick={() => setMinimized(true)}
                className="text-white/80 hover:text-white transition-fast p-1"
                aria-label="Minimize chatbot"
                data-ocid="sathi_bot.minimize_button"
              >
                <Minus className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="text-white/80 hover:text-white transition-fast p-1"
                aria-label="Close chatbot"
                data-ocid="sathi_bot.close_button"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-background">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  {msg.role === "bot" && (
                    <div className="w-6 h-6 rounded-full gradient-bot flex items-center justify-center mr-2 mt-1 shrink-0">
                      <Bot className="w-3 h-3 text-white" />
                    </div>
                  )}
                  <div
                    className={`max-w-[78%] px-3 py-2 rounded-2xl text-xs leading-relaxed ${
                      msg.role === "user"
                        ? "gradient-accent text-primary-foreground rounded-br-sm"
                        : "bg-muted text-foreground rounded-bl-sm"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
              {thinking && (
                <div className="flex justify-start">
                  <div className="w-6 h-6 rounded-full gradient-bot flex items-center justify-center mr-2 mt-1 shrink-0">
                    <Bot className="w-3 h-3 text-white" />
                  </div>
                  <div className="bg-muted px-3 py-2 rounded-2xl rounded-bl-sm text-xs text-muted-foreground flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground animate-pulse-soft" />
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-muted-foreground animate-pulse-soft"
                      style={{ animationDelay: "0.2s" }}
                    />
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-muted-foreground animate-pulse-soft"
                      style={{ animationDelay: "0.4s" }}
                    />
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <form
              onSubmit={handleSend}
              className="p-3 border-t border-border flex gap-2 bg-card"
            >
              <Input
                placeholder="Ask Sathi Bot..."
                value={text}
                onChange={(e) => setText(e.target.value)}
                className="flex-1 h-9 text-xs"
                disabled={thinking}
                data-ocid="sathi_bot.input"
              />
              <Button
                type="submit"
                size="icon"
                disabled={!text.trim() || thinking}
                className="gradient-bot text-white border-0 h-9 w-9 shrink-0"
                data-ocid="sathi_bot.send_button"
              >
                <Send className="w-3.5 h-3.5" />
              </Button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Minimized bar */}
      <AnimatePresence>
        {open && minimized && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => setMinimized(false)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl gradient-bot text-white text-xs font-medium shadow-elevated transition-bounce hover:scale-105"
            data-ocid="sathi_bot.restore_button"
          >
            <Bot className="w-4 h-4" />
            Sathi Bot
          </motion.button>
        )}
      </AnimatePresence>

      {/* FAB — pink→purple bot gradient */}
      <motion.button
        type="button"
        onClick={() => {
          setOpen((o) => !o);
          setMinimized(false);
        }}
        whileTap={{ scale: 0.9 }}
        whileHover={{ scale: 1.1 }}
        className="w-14 h-14 rounded-full gradient-bot shadow-elevated flex items-center justify-center text-white transition-fast"
        aria-label="Open Sathi Bot"
        data-ocid="sathi_bot.open_modal_button"
      >
        <AnimatePresence mode="wait">
          {open ? (
            <motion.span
              key="close"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
            >
              <X className="w-6 h-6" />
            </motion.span>
          ) : (
            <motion.span
              key="open"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
            >
              <MessageCircle className="w-6 h-6" />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
}
