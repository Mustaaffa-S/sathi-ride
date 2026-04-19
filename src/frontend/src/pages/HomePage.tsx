import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useRouter } from "@tanstack/react-router";
import {
  IndianRupee,
  MapPin,
  MessageCircle,
  Navigation,
  Search,
  Star,
  Users,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { Layout } from "../components/Layout";
import ProtectedRoute from "../components/ProtectedRoute";
import SathiBot from "../components/SathiBot";
import { connectStrangerApi, searchRideApi } from "../lib/api";
import { useAuthStore } from "../store/authStore";
import { useChatStore } from "../store/chatStore";
import { useRideStore } from "../store/rideStore";
import type { StrangerProfile } from "../types";

export default function HomePage() {
  return (
    <ProtectedRoute>
      <Layout>
        <HomeContent />
        <SathiBot />
      </Layout>
    </ProtectedRoute>
  );
}

function HomeContent() {
  const { currentUser } = useAuthStore();
  const { currentRideResult, setRideResult, updateStranger } = useRideStore();
  const { addMatch } = useChatStore();
  const router = useRouter();
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [loading, setLoading] = useState(false);
  const [connectingId, setConnectingId] = useState<string | null>(null);

  async function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    if (!from.trim() || !to.trim()) {
      toast.error("Please enter both starting location and destination.");
      return;
    }
    setLoading(true);
    try {
      const result = await searchRideApi(from.trim(), to.trim());
      setRideResult(result);
      toast.success(`Found ${result.strangers.length} Sathis on your route!`);
    } catch {
      toast.error("Search failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function handleConnect(stranger: StrangerProfile) {
    if (stranger.isConnected) return;
    setConnectingId(stranger.id);
    await connectStrangerApi(stranger.id);
    updateStranger(stranger.id, { isConnected: true });

    const match = addMatch({
      partnerId: stranger.id,
      partnerName: stranger.name,
      partnerAvatar: stranger.avatarUrl,
      partnerGender: stranger.gender,
      from: currentRideResult?.from ?? "",
      to: currentRideResult?.to ?? "",
      lastMessage: undefined,
    });

    setConnectingId(null);
    toast.success(`Connected with ${stranger.name}! Say hello 👋`);
    router.navigate({ to: "/chat/$matchId", params: { matchId: match.id } });
  }

  return (
    <div>
      {/* Hero greeting */}
      <section className="bg-card border-b border-border">
        <div className="max-w-6xl mx-auto px-4 py-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-sm font-semibold tracking-widest uppercase text-primary mb-1">
              Hello, {currentUser?.firstName} 👋
            </p>
            <h1 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-2">
              Where are you headed today?
            </h1>
            <p className="text-muted-foreground">
              Enter your route to find nearby Sathis traveling the same way.
            </p>
          </motion.div>

          {/* Search */}
          <motion.form
            onSubmit={handleSearch}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.5 }}
            className="mt-8 flex flex-col sm:flex-row gap-3 max-w-3xl"
          >
            <div className="relative flex-1">
              {/* MapPin = blue */}
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-icon-blue" />
              <Input
                placeholder="Starting location (e.g. Koramangala)"
                value={from}
                onChange={(e) => setFrom(e.target.value)}
                className="pl-9 h-12 text-base"
                data-ocid="home.from_input"
              />
            </div>
            <div className="relative flex-1">
              {/* Navigation = green */}
              <Navigation className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-icon-green" />
              <Input
                placeholder="Destination (e.g. Indiranagar)"
                value={to}
                onChange={(e) => setTo(e.target.value)}
                className="pl-9 h-12 text-base"
                data-ocid="home.to_input"
              />
            </div>
            <Button
              type="submit"
              size="lg"
              disabled={loading || !from.trim() || !to.trim()}
              className="gradient-accent text-primary-foreground border-0 shadow-elevated h-12 px-6 font-semibold transition-bounce hover:scale-105 shrink-0"
              data-ocid="home.find_sathi_button"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                  Searching...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <Search className="w-4 h-4" />
                  Find Sathi
                </span>
              )}
            </Button>
          </motion.form>
        </div>
      </section>

      {/* Ride result */}
      <AnimatePresence>
        {currentRideResult && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            {/* Route summary */}
            <section className="bg-muted/30 border-b border-border">
              <div className="max-w-6xl mx-auto px-4 py-6">
                <div className="flex flex-wrap gap-4 items-center">
                  <div className="flex items-center gap-2 bg-card border border-border rounded-xl px-4 py-2.5">
                    <MapPin className="w-4 h-4 text-icon-blue" />
                    <span className="text-sm font-medium">
                      {currentRideResult.from}
                    </span>
                    <span className="text-muted-foreground">→</span>
                    <Navigation className="w-4 h-4 text-icon-green" />
                    <span className="text-sm font-medium">
                      {currentRideResult.to}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 bg-card border border-border rounded-xl px-4 py-2.5">
                    {/* Zap = yellow */}
                    <Zap className="w-4 h-4 text-icon-yellow" />
                    <span className="text-sm font-semibold">
                      {currentRideResult.distanceKm} km
                    </span>
                  </div>
                  <div className="flex items-center gap-2 bg-card border border-border rounded-xl px-4 py-2.5">
                    {/* IndianRupee = orange */}
                    <IndianRupee className="w-4 h-4 text-icon-orange" />
                    <span className="text-sm font-semibold">
                      Est. ₹{currentRideResult.estimatedCostINR}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      (shared)
                    </span>
                  </div>
                </div>
              </div>
            </section>

            {/* Strangers */}
            <section className="bg-background">
              <div className="max-w-6xl mx-auto px-4 py-8">
                <div className="flex items-center gap-2 mb-6">
                  {/* Users = orange */}
                  <Users className="w-5 h-5 text-icon-orange" />
                  <h2 className="font-display text-2xl font-bold">
                    Strangers on Your Way
                  </h2>
                  <Badge variant="secondary" className="ml-1">
                    {currentRideResult.strangers.length} nearby
                  </Badge>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {currentRideResult.strangers.map((stranger, i) => (
                    <StrangerCard
                      key={stranger.id}
                      stranger={stranger}
                      index={i}
                      onConnect={() => handleConnect(stranger)}
                      connecting={connectingId === stranger.id}
                    />
                  ))}
                </div>
              </div>
            </section>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Empty state — no search yet */}
      {!currentRideResult && (
        <section className="bg-background">
          <div className="max-w-6xl mx-auto px-4 py-16 text-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <div className="w-20 h-20 rounded-full icon-bg-orange flex items-center justify-center mx-auto mb-4">
                <Users className="w-10 h-10" />
              </div>
              <h2 className="font-display text-2xl font-bold mb-2 text-foreground">
                Ready to Find Your Sathi?
              </h2>
              <p className="text-muted-foreground max-w-sm mx-auto">
                Enter your starting point and destination above to discover
                strangers heading the same way.
              </p>
            </motion.div>
          </div>
        </section>
      )}
    </div>
  );
}

interface StrangerCardProps {
  stranger: StrangerProfile;
  index: number;
  onConnect: () => void;
  connecting: boolean;
}

function StrangerCard({
  stranger,
  index,
  onConnect,
  connecting,
}: StrangerCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06 }}
      className="bg-card border border-border rounded-2xl p-4 shadow-subtle hover:shadow-elevated hover:-translate-y-1 transition-smooth group"
      data-ocid={`stranger.item.${index + 1}`}
    >
      <div className="flex items-start gap-3 mb-3">
        <Avatar className="w-12 h-12 shrink-0">
          <AvatarImage src={stranger.avatarUrl} alt={stranger.name} />
          <AvatarFallback className="gradient-accent text-primary-foreground font-bold">
            {stranger.name[0]}
          </AvatarFallback>
        </Avatar>
        <div className="min-w-0 flex-1">
          <p className="font-semibold text-sm truncate">{stranger.name}</p>
          <Badge
            variant="outline"
            className="text-xs mt-0.5 border-primary/30 text-primary"
          >
            {stranger.tag}
          </Badge>
        </div>
      </div>

      <div className="space-y-1.5 mb-4 text-xs text-muted-foreground">
        <div className="flex items-center gap-1.5">
          <MapPin className="w-3 h-3 shrink-0 text-icon-blue" />
          <span className="truncate">{stranger.distance}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Star className="w-3 h-3 shrink-0 fill-amber-400 text-amber-400" />
          <span>
            {stranger.rating.toFixed(1)} · {stranger.ridesCount} rides
          </span>
        </div>
      </div>

      {stranger.isConnected ? (
        <Button
          size="sm"
          variant="secondary"
          className="w-full text-xs"
          disabled
          data-ocid={`stranger.connected_button.${index + 1}`}
        >
          <MessageCircle className="w-3.5 h-3.5 mr-1.5 text-icon-purple" />
          Connected
        </Button>
      ) : (
        <Button
          size="sm"
          className="w-full gradient-accent text-primary-foreground border-0 text-xs transition-bounce hover:scale-[1.03]"
          onClick={onConnect}
          disabled={connecting}
          data-ocid={`stranger.connect_button.${index + 1}`}
        >
          {connecting ? (
            <span className="w-3.5 h-3.5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
          ) : (
            <>
              <Users className="w-3.5 h-3.5 mr-1.5" />
              Connect
            </>
          )}
        </Button>
      )}
    </motion.div>
  );
}
