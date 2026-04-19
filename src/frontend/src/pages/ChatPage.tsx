import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useParams, useRouter } from "@tanstack/react-router";
import { ArrowLeft, Info, Phone, Send } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { Layout } from "../components/Layout";
import ProtectedRoute from "../components/ProtectedRoute";
import { formatTime } from "../lib/utils-app";
import { useAuthStore } from "../store/authStore";
import { useChatStore } from "../store/chatStore";

export default function ChatPage() {
  return (
    <ProtectedRoute>
      <Layout>
        <ChatContent />
      </Layout>
    </ProtectedRoute>
  );
}

function ChatContent() {
  const { matchId } = useParams({ strict: false }) as { matchId: string };
  const { getMatch, sendMessage, loadMessages } = useChatStore();
  const { currentUser } = useAuthStore();
  const router = useRouter();
  const [text, setText] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  const match = getMatch(matchId);
  const messages = loadMessages(matchId);

  useEffect(() => {
    if (messages.length > 0) {
      bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  if (!match) {
    return (
      <div
        className="text-center py-20 text-muted-foreground"
        data-ocid="chat.error_state"
      >
        <p>Match not found.</p>
        <Button
          variant="outline"
          className="mt-4"
          onClick={() => router.navigate({ to: "/matches" })}
        >
          Back to Matches
        </Button>
      </div>
    );
  }

  function handleSend(e: React.FormEvent) {
    e.preventDefault();
    if (!text.trim() || !currentUser) return;
    sendMessage(matchId, currentUser.id, text.trim());
    setText("");
  }

  function copyPhone() {
    toast.info(
      "Share your phone number in the chat to coordinate. Keep personal info safe!",
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 flex flex-col h-[calc(100vh-10rem)]">
      {/* Header */}
      <div className="flex items-center gap-3 mb-4 pb-4 border-b border-border">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => router.navigate({ to: "/matches" })}
          className="shrink-0"
          data-ocid="chat.back_button"
        >
          <ArrowLeft className="w-4 h-4 text-icon-blue" />
        </Button>
        <Avatar className="w-10 h-10 shrink-0">
          <AvatarImage src={match.partnerAvatar} alt={match.partnerName} />
          <AvatarFallback className="gradient-accent text-primary-foreground font-bold text-sm">
            {match.partnerName[0]}
          </AvatarFallback>
        </Avatar>
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-sm">{match.partnerName}</p>
          <p className="text-xs text-muted-foreground truncate">
            {match.from} → {match.to}
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={copyPhone}
          className="shrink-0 text-xs gap-1.5"
          data-ocid="chat.share_phone_button"
        >
          {/* Phone = emerald/teal */}
          <Phone className="w-3.5 h-3.5 text-icon-teal" />
          Share Phone
        </Button>
      </div>

      {/* Messages */}
      <div
        className="flex-1 overflow-y-auto space-y-3 pb-4"
        data-ocid="chat.messages_list"
      >
        {messages.length === 0 ? (
          <div
            className="text-center py-12 text-muted-foreground"
            data-ocid="chat.empty_state"
          >
            <div className="w-14 h-14 rounded-full icon-bg-purple flex items-center justify-center mx-auto mb-3">
              <Info className="w-6 h-6" />
            </div>
            <p className="text-sm font-medium mb-1">
              Say hello to {match.partnerName}!
            </p>
            <p className="text-xs">
              You can exchange phone numbers here to coordinate your ride.
            </p>
          </div>
        ) : (
          messages.map((msg, i) => {
            const isMe = msg.senderId === currentUser?.id;
            return (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(i * 0.02, 0.2) }}
                className={`flex ${isMe ? "justify-end" : "justify-start"}`}
                data-ocid={`chat.message.${i + 1}`}
              >
                {!isMe && (
                  <Avatar className="w-6 h-6 mr-2 mt-1 shrink-0">
                    <AvatarImage src={match.partnerAvatar} />
                    <AvatarFallback className="text-[10px]">
                      {match.partnerName[0]}
                    </AvatarFallback>
                  </Avatar>
                )}
                <div
                  className={`max-w-[70%] ${isMe ? "items-end" : "items-start"} flex flex-col gap-1`}
                >
                  <div
                    className={`px-3.5 py-2.5 rounded-2xl text-sm ${
                      isMe
                        ? "gradient-accent text-primary-foreground rounded-br-sm"
                        : "bg-muted text-foreground rounded-bl-sm"
                    }`}
                  >
                    {msg.text}
                  </div>
                  <span className="text-[10px] text-muted-foreground px-1">
                    {formatTime(msg.createdAt)}
                  </span>
                </div>
              </motion.div>
            );
          })
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <form
        onSubmit={handleSend}
        className="flex gap-2 pt-3 border-t border-border"
      >
        <Input
          placeholder={`Message ${match.partnerName}...`}
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="flex-1 h-11"
          data-ocid="chat.message_input"
        />
        <Button
          type="submit"
          size="icon"
          disabled={!text.trim()}
          className="gradient-accent text-primary-foreground border-0 h-11 w-11 shrink-0 transition-bounce hover:scale-110"
          data-ocid="chat.send_button"
        >
          <Send className="w-4 h-4" />
        </Button>
      </form>
    </div>
  );
}
