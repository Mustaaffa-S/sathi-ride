import { Button } from "@/components/ui/button";
import { useRouter } from "@tanstack/react-router";
import { MapPin, Users, Zap } from "lucide-react";
import { motion } from "motion/react";
import { useEffect } from "react";
import { useAuthStore } from "../store/authStore";

const VEHICLE_DOTS = [
  { id: "dot-a", delay: 0, duration: 8 },
  { id: "dot-b", delay: 1.5, duration: 10 },
  { id: "dot-c", delay: 3, duration: 12 },
  { id: "dot-d", delay: 4.5, duration: 9 },
  { id: "dot-e", delay: 6, duration: 11 },
];

export default function WelcomePage() {
  const router = useRouter();
  const { isLoggedIn } = useAuthStore();

  useEffect(() => {
    if (isLoggedIn) {
      router.navigate({ to: "/home" });
    }
  }, [isLoggedIn, router]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden bg-background">
      {/* Animated background */}
      <div
        className="absolute inset-0 overflow-hidden pointer-events-none"
        aria-hidden="true"
      >
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-primary/8 blur-3xl animate-float" />
        <div
          className="absolute -bottom-32 -right-32 w-[500px] h-[500px] rounded-full bg-accent/8 blur-3xl animate-float"
          style={{ animationDelay: "1s" }}
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-3xl animate-pulse-soft" />
        {/* Moving vehicle dots */}
        {VEHICLE_DOTS.map((dot, i) => (
          <motion.div
            key={dot.id}
            className="absolute w-2 h-2 rounded-full bg-primary/30"
            initial={{ x: -20, y: `${15 + i * 15}%` }}
            animate={{ x: "110vw", y: `${15 + i * 15}%` }}
            transition={{
              duration: dot.duration,
              delay: dot.delay,
              repeat: Number.POSITIVE_INFINITY,
              ease: "linear",
            }}
          />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="relative z-10 text-center px-6 max-w-2xl"
      >
        {/* Logo */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1, type: "spring", stiffness: 200 }}
          className="flex items-center justify-center gap-3 mb-8"
        >
          <div className="w-16 h-16 rounded-2xl gradient-accent flex items-center justify-center shadow-elevated animate-float">
            <MapPin className="w-9 h-9 text-primary-foreground" />
          </div>
        </motion.div>

        {/* Welcome text */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-sm font-semibold tracking-widest uppercase text-primary mb-3"
        >
          Welcome to
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="font-display text-6xl md:text-8xl font-bold tracking-tight text-foreground mb-4"
        >
          Sathi<span className="text-primary"> Ride</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.6 }}
          className="text-xl text-muted-foreground mb-10 leading-relaxed"
        >
          Connect with strangers heading your way. Share a ride, spark a
          conversation, and maybe make a friend for life.
        </motion.p>

        {/* Features row */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.6 }}
          className="flex flex-wrap justify-center gap-6 mb-10 text-sm"
        >
          {[
            { icon: MapPin, label: "Smart Route Matching" },
            { icon: Users, label: "Meet Fellow Travelers" },
            { icon: Zap, label: "Instant Connect" },
          ].map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex items-center gap-2 text-muted-foreground"
            >
              <Icon className="w-4 h-4 text-primary" />
              {label}
            </div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.65, type: "spring", stiffness: 200 }}
          className="flex flex-col sm:flex-row gap-3 justify-center"
        >
          <Button
            size="lg"
            className="gradient-accent text-primary-foreground border-0 shadow-elevated px-8 py-3 text-base font-semibold transition-bounce hover:scale-105"
            onClick={() => router.navigate({ to: "/auth" })}
            data-ocid="welcome.get_started_button"
          >
            Get Started — It's Free
          </Button>
          <Button
            variant="outline"
            size="lg"
            onClick={() =>
              router.navigate({ to: "/auth", search: { tab: "login" } })
            }
            className="px-8 py-3 text-base"
            data-ocid="welcome.sign_in_button"
          >
            I already have an account
          </Button>
        </motion.div>
      </motion.div>

      {/* Hero image */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.8 }}
        className="relative z-10 mt-14 w-full max-w-3xl px-6"
      >
        <img
          src="/assets/generated/hero-sathi-ride.dim_1200x600.jpg"
          alt="Two strangers riding together on a scenic road"
          className="w-full rounded-2xl shadow-elevated object-cover max-h-72"
        />
      </motion.div>
    </div>
  );
}
