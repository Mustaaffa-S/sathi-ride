import {
  ChevronDown,
  HelpCircle,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Users,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { Layout } from "../components/Layout";
import ProtectedRoute from "../components/ProtectedRoute";

const FAQS = [
  {
    q: "How do I find a ride?",
    a: "Go to the home page, enter your starting location and destination, then click 'Find Sathi'. The system will show you nearby strangers traveling the same route.",
  },
  {
    q: "How is the ride cost calculated?",
    a: "The estimated cost is based on distance and a base fare. Formula: ₹20 base + ₹4.50 per km. Sharing a ride makes it significantly cheaper than solo travel.",
  },
  {
    q: "How do I connect with a stranger?",
    a: "Click the 'Connect' button on any stranger profile card. Once connected, a chat window opens where you can communicate and coordinate your shared ride.",
  },
  {
    q: "Can I share my phone number with my match?",
    a: "Yes! Inside the chat window, you'll see a 'Share Phone' button. You can also manually type your phone number in the chat for your match to reach you.",
  },
  {
    q: "How do I change my profile picture?",
    a: "Click your avatar in the top-right header to open the profile menu. Choose 'Change Profile Photo' and select an image from your device.",
  },
  {
    q: "Is my data safe?",
    a: "Your profile data is stored locally in your browser using secure local storage. We do not share your personal information without consent.",
  },
  {
    q: "What is Sathi Bot?",
    a: "Sathi Bot is your AI assistant at the bottom-right corner. It can answer questions about finding rides, using platform features, safety tips, and more.",
  },
  {
    q: "How do I delete my account?",
    a: "Open the profile menu (click your avatar), choose 'Delete Account', and confirm with your password. This action is permanent and cannot be undone.",
  },
];

const FEATURE_TILES = [
  {
    icon: MapPin,
    title: "Find a Ride",
    desc: "Enter your route and discover Sathis heading the same way.",
    iconClass: "icon-bg-blue",
  },
  {
    icon: Users,
    title: "Connect & Match",
    desc: "Click Connect on any profile to start your Sathi journey.",
    iconClass: "icon-bg-orange",
  },
  {
    icon: MessageCircle,
    title: "Chat & Coordinate",
    desc: "Message your match, share details, and ride together.",
    iconClass: "icon-bg-purple",
  },
];

export default function HelpPage() {
  return (
    <ProtectedRoute>
      <Layout>
        <div className="max-w-3xl mx-auto px-4 py-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-10"
          >
            <div className="w-14 h-14 rounded-2xl gradient-accent flex items-center justify-center mx-auto mb-4 shadow-elevated">
              <HelpCircle className="w-7 h-7 text-primary-foreground" />
            </div>
            <h1 className="font-display text-4xl font-bold tracking-tight mb-2">
              Help & Support
            </h1>
            <p className="text-muted-foreground">
              Everything you need to know about Sathi Ride
            </p>
          </motion.div>

          {/* Feature tiles */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
            {FEATURE_TILES.map(({ icon: Icon, title, desc, iconClass }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-card border border-border rounded-2xl p-5"
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${iconClass}`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-sm mb-1">{title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {desc}
                </p>
              </motion.div>
            ))}
          </div>

          {/* FAQ */}
          <h2 className="font-display text-2xl font-bold mb-4 flex items-center gap-2">
            <ChevronDown className="w-5 h-5 text-icon-purple" />
            Frequently Asked Questions
          </h2>
          <div className="space-y-2 mb-10" data-ocid="help.faq_list">
            {FAQS.map((faq, i) => (
              <FAQItem key={faq.q} question={faq.q} answer={faq.a} index={i} />
            ))}
          </div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-card border border-border rounded-2xl p-6"
          >
            <h2 className="font-display text-xl font-bold mb-3 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-icon-green" />
              Still need help?
            </h2>
            <p className="text-muted-foreground text-sm mb-4">
              Our support team is here for you. Reach out and we'll get back to
              you quickly.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="mailto:mustaffa.forever@gmail.com"
                className="flex items-center gap-2 px-4 py-3 bg-muted/50 rounded-xl hover:bg-muted transition-fast text-sm"
              >
                <Mail className="w-4 h-4 text-icon-blue" />
                mustaffa.forever@gmail.com
              </a>
              <a
                href="tel:+919515655834"
                className="flex items-center gap-2 px-4 py-3 bg-muted/50 rounded-xl hover:bg-muted transition-fast text-sm"
              >
                <Phone className="w-4 h-4 text-icon-green" />
                +91 95156 55834
              </a>
            </div>
          </motion.div>
        </div>
      </Layout>
    </ProtectedRoute>
  );
}

function FAQItem({
  question,
  answer,
  index,
}: { question: string; answer: string; index: number }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04 }}
      className="bg-card border border-border rounded-xl overflow-hidden"
      data-ocid={`help.faq.item.${index + 1}`}
    >
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        onKeyDown={(e) =>
          (e.key === "Enter" || e.key === " ") && setOpen((o) => !o)
        }
        className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left hover:bg-muted/40 transition-fast"
        aria-expanded={open}
        data-ocid={`help.faq.toggle.${index + 1}`}
      >
        <span className="text-sm font-semibold">{question}</span>
        <ChevronDown
          className={`w-4 h-4 text-muted-foreground shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          className="px-5 pb-4 text-sm text-muted-foreground leading-relaxed border-t border-border pt-3"
        >
          {answer}
        </motion.div>
      )}
    </motion.div>
  );
}
