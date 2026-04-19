import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { useRouter } from "@tanstack/react-router";
import { Clock, MapPin, MessageCircle, Navigation } from "lucide-react";
import { motion } from "motion/react";
import { Layout } from "../components/Layout";
import ProtectedRoute from "../components/ProtectedRoute";
import { formatTime } from "../lib/utils-app";
import { useChatStore } from "../store/chatStore";

export default function MatchesPage() {
  return (
    <ProtectedRoute>
      <Layout>
        <MatchesContent />
      </Layout>
    </ProtectedRoute>
  );
}

function MatchesContent() {
  const { matches } = useChatStore();
  const router = useRouter();

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="flex items-center gap-2 mb-6">
        {/* MessageCircle = purple */}
        <MessageCircle className="w-5 h-5 text-icon-purple" />
        <h1 className="font-display text-3xl font-bold tracking-tight">
          Your Matches
        </h1>
        {matches.length > 0 && (
          <Badge variant="secondary">{matches.length}</Badge>
        )}
      </div>

      {matches.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-20"
          data-ocid="matches.empty_state"
        >
          <div className="w-20 h-20 rounded-full icon-bg-purple flex items-center justify-center mx-auto mb-4">
            <MessageCircle className="w-10 h-10" />
          </div>
          <h2 className="font-display text-2xl font-bold mb-2">
            No matches yet
          </h2>
          <p className="text-muted-foreground mb-6 max-w-xs mx-auto">
            Find a Sathi on your route and connect to start chatting!
          </p>
          <button
            type="button"
            onClick={() => router.navigate({ to: "/home" })}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl gradient-accent text-primary-foreground text-sm font-semibold shadow-elevated transition-bounce hover:scale-105"
            data-ocid="matches.find_ride_button"
          >
            <MapPin className="w-4 h-4" />
            Find a Sathi
          </button>
        </motion.div>
      ) : (
        <div className="space-y-2" data-ocid="matches.list">
          {matches.map((match, i) => (
            <motion.button
              key={match.id}
              type="button"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              onClick={() =>
                router.navigate({
                  to: "/chat/$matchId",
                  params: { matchId: match.id },
                })
              }
              className="w-full bg-card border border-border rounded-2xl p-4 hover:shadow-elevated hover:-translate-y-0.5 transition-smooth text-left group"
              data-ocid={`matches.item.${i + 1}`}
            >
              <div className="flex items-center gap-3">
                <Avatar className="w-12 h-12 shrink-0">
                  <AvatarImage
                    src={match.partnerAvatar}
                    alt={match.partnerName}
                  />
                  <AvatarFallback className="gradient-accent text-primary-foreground font-bold">
                    {match.partnerName[0]}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-0.5">
                    <p className="font-semibold text-sm truncate">
                      {match.partnerName}
                    </p>
                    {match.lastMessageAt && (
                      <span className="text-xs text-muted-foreground shrink-0 flex items-center gap-1">
                        <Clock className="w-3 h-3 text-icon-yellow" />
                        {formatTime(match.lastMessageAt)}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-1">
                    <MapPin className="w-3 h-3 shrink-0 text-icon-blue" />
                    <span className="truncate">{match.from}</span>
                    <span>→</span>
                    <Navigation className="w-3 h-3 shrink-0 text-icon-green" />
                    <span className="truncate">{match.to}</span>
                  </div>
                  {match.lastMessage ? (
                    <p className="text-xs text-muted-foreground truncate">
                      {match.lastMessage}
                    </p>
                  ) : (
                    <p className="text-xs text-primary/60 italic">Say hello!</p>
                  )}
                </div>
                <MessageCircle className="w-4 h-4 text-icon-purple group-hover:text-primary transition-fast shrink-0" />
              </div>
            </motion.button>
          ))}
        </div>
      )}
    </div>
  );
}
