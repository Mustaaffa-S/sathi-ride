import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Link, useRouter } from "@tanstack/react-router";
import {
  Camera,
  ChevronDown,
  Edit3,
  LogOut,
  MapPin,
  MessageCircle,
  Moon,
  Sun,
  Trash2,
  UserX,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useTheme } from "next-themes";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { useAuthStore } from "../store/authStore";
import DeleteAccountModal from "./DeleteAccountModal";

interface LayoutProps {
  children: React.ReactNode;
  showHeader?: boolean;
}

export function Layout({ children, showHeader = true }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      {showHeader && <AppHeader />}
      <main className="flex-1">{children}</main>
      <AppFooter />
    </div>
  );
}

function AppHeader() {
  const {
    currentUser,
    logout,
    setCustomAvatar,
    updateProfile,
    deactivateAccount,
  } = useAuthStore();
  const { theme, setTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [editingName, setEditingName] = useState(false);
  const [nameVal, setNameVal] = useState(currentUser?.firstName ?? "");
  const fileRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const isDark = theme === "dark";
  const avatarSrc = currentUser?.customAvatar ?? currentUser?.avatarUrl ?? "";
  const initials = (currentUser?.firstName?.[0] ?? "?").toUpperCase();

  function handleAvatarUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const result = ev.target?.result;
      if (typeof result === "string") {
        setCustomAvatar(result);
        toast.success("Profile picture updated!");
      }
    };
    reader.readAsDataURL(file);
  }

  function handleSaveName() {
    if (nameVal.trim()) {
      updateProfile({ firstName: nameVal.trim() });
      toast.success("Name updated!");
    }
    setEditingName(false);
  }

  function handleDeactivate() {
    deactivateAccount();
    toast.info("Account deactivated. Log in again to reactivate.");
    router.navigate({ to: "/auth" });
    setMenuOpen(false);
  }

  function handleLogout() {
    logout();
    router.navigate({ to: "/auth" });
    setMenuOpen(false);
  }

  function handleMenuKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Escape") setMenuOpen(false);
  }

  return (
    <>
      <header className="sticky top-0 z-50 bg-card border-b border-border shadow-subtle">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link
            to="/home"
            className="flex items-center gap-2 group"
            data-ocid="nav.home_link"
          >
            <div className="w-9 h-9 rounded-xl gradient-accent flex items-center justify-center shadow-elevated">
              <MapPin className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-xl tracking-tight text-foreground hidden sm:block">
              Sathi<span className="text-primary"> Ride</span>
            </span>
          </Link>

          {/* Nav */}
          <nav
            className="flex items-center gap-1 flex-1 justify-center"
            aria-label="Main navigation"
          >
            <Link
              to="/home"
              className="px-3 py-1.5 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/60 rounded-lg transition-fast"
              data-ocid="nav.find_ride_link"
            >
              Find Ride
            </Link>
            <Link
              to="/matches"
              className="px-3 py-1.5 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/60 rounded-lg transition-fast flex items-center gap-1"
              data-ocid="nav.matches_link"
            >
              <MessageCircle className="w-3.5 h-3.5 text-icon-purple" />
              Matches
            </Link>
          </nav>

          {/* Right: theme + avatar */}
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(isDark ? "light" : "dark")}
              aria-label="Toggle dark mode"
              className="transition-fast"
              data-ocid="nav.theme_toggle"
            >
              {isDark ? (
                <Sun className="w-4 h-4 text-icon-yellow" />
              ) : (
                <Moon className="w-4 h-4 text-icon-purple" />
              )}
            </Button>

            {/* Profile menu */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setMenuOpen((o) => !o)}
                onKeyDown={handleMenuKeyDown}
                className="flex items-center gap-2 px-2 py-1.5 rounded-xl hover:bg-muted/60 transition-fast"
                data-ocid="nav.profile_menu_button"
                aria-expanded={menuOpen}
              >
                <Avatar className="w-8 h-8">
                  <AvatarImage src={avatarSrc} alt={currentUser?.firstName} />
                  <AvatarFallback className="gradient-accent text-primary-foreground text-xs font-bold">
                    {initials}
                  </AvatarFallback>
                </Avatar>
                <span className="text-sm font-medium hidden sm:block max-w-[100px] truncate">
                  {currentUser?.firstName}
                </span>
                <ChevronDown
                  className={`w-3 h-3 text-muted-foreground transition-transform duration-200 ${menuOpen ? "rotate-180" : ""}`}
                />
              </button>

              <AnimatePresence>
                {menuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 top-full mt-2 w-64 bg-popover border border-border rounded-xl shadow-elevated py-1 z-50"
                    data-ocid="nav.profile_dropdown"
                  >
                    {/* User info */}
                    <div className="px-4 py-3 border-b border-border">
                      <p className="font-semibold text-sm truncate">
                        {currentUser?.firstName} {currentUser?.lastName}
                      </p>
                      <p className="text-xs text-muted-foreground truncate">
                        {currentUser?.email}
                      </p>
                    </div>

                    {/* Edit name */}
                    <div className="px-4 py-2">
                      {editingName ? (
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={nameVal}
                            onChange={(e) => setNameVal(e.target.value)}
                            onKeyDown={(e) =>
                              e.key === "Enter" && handleSaveName()
                            }
                            className="flex-1 px-2 py-1 text-sm border border-input rounded-md bg-background focus:outline-none focus:ring-1 focus:ring-ring"
                            data-ocid="nav.edit_name_input"
                          />
                          <Button
                            size="sm"
                            onClick={handleSaveName}
                            data-ocid="nav.save_name_button"
                          >
                            Save
                          </Button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            setNameVal(currentUser?.firstName ?? "");
                            setEditingName(true);
                          }}
                          className="w-full flex items-center gap-3 px-2 py-2 text-sm rounded-lg hover:bg-muted/60 transition-fast text-left"
                          data-ocid="nav.edit_profile_button"
                        >
                          <Edit3 className="w-4 h-4 text-icon-blue" />
                          Edit Name
                        </button>
                      )}
                    </div>

                    {/* Upload photo */}
                    <button
                      type="button"
                      onClick={() => fileRef.current?.click()}
                      className="w-full flex items-center gap-3 px-6 py-2 text-sm hover:bg-muted/60 transition-fast text-left"
                      data-ocid="nav.upload_avatar_button"
                    >
                      <Camera className="w-4 h-4 text-icon-teal" />
                      Change Profile Photo
                    </button>
                    <input
                      ref={fileRef}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handleAvatarUpload}
                    />

                    {/* Dark mode toggle */}
                    <button
                      type="button"
                      onClick={() => setTheme(isDark ? "light" : "dark")}
                      className="w-full flex items-center gap-3 px-6 py-2 text-sm hover:bg-muted/60 transition-fast text-left"
                      data-ocid="nav.dark_mode_menu_toggle"
                    >
                      {isDark ? (
                        <Sun className="w-4 h-4 text-icon-yellow" />
                      ) : (
                        <Moon className="w-4 h-4 text-icon-purple" />
                      )}
                      {isDark ? "Light Mode" : "Dark Mode"}
                    </button>

                    <div className="border-t border-border my-1" />

                    {/* Deactivate */}
                    <button
                      type="button"
                      onClick={handleDeactivate}
                      className="w-full flex items-center gap-3 px-6 py-2 text-sm hover:bg-muted/60 transition-fast text-left text-muted-foreground"
                      data-ocid="nav.deactivate_button"
                    >
                      <UserX className="w-4 h-4 text-icon-orange" />
                      Deactivate Account
                    </button>

                    {/* Delete */}
                    <button
                      type="button"
                      onClick={() => {
                        setDeleteOpen(true);
                        setMenuOpen(false);
                      }}
                      className="w-full flex items-center gap-3 px-6 py-2 text-sm hover:bg-destructive/10 transition-fast text-left text-destructive"
                      data-ocid="nav.delete_account_button"
                    >
                      <Trash2 className="w-4 h-4" />
                      Delete Account
                    </button>

                    <div className="border-t border-border my-1" />

                    {/* Logout */}
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 px-6 py-2 text-sm hover:bg-muted/60 transition-fast text-left"
                      data-ocid="nav.logout_button"
                    >
                      <LogOut className="w-4 h-4 text-icon-rose" />
                      Sign Out
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </header>

      <DeleteAccountModal
        open={deleteOpen}
        onClose={() => setDeleteOpen(false)}
      />

      {menuOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setMenuOpen(false)}
          onKeyDown={(e) => e.key === "Escape" && setMenuOpen(false)}
          role="presentation"
        />
      )}
    </>
  );
}

function AppFooter() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  return (
    <footer className="bg-card border-t border-border mt-auto">
      <div className="max-w-6xl mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <div className="w-7 h-7 rounded-lg gradient-accent flex items-center justify-center">
              <MapPin className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-base">Sathi Ride</span>
          </div>
          <p className="text-sm text-muted-foreground">
            Connect, ride, befriend — your journey companion.
          </p>
        </div>

        <div>
          <h3 className="font-semibold text-sm mb-3 uppercase tracking-widest text-muted-foreground">
            Support
          </h3>
          <ul className="space-y-1.5 text-sm">
            <li>
              <a
                href="mailto:mustaffa.forever@gmail.com"
                className="text-muted-foreground hover:text-foreground transition-fast"
              >
                mustaffa.forever@gmail.com
              </a>
            </li>
            <li>
              <a
                href="tel:+919515655834"
                className="text-muted-foreground hover:text-foreground transition-fast"
              >
                +91 95156 55834
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-sm mb-3 uppercase tracking-widest text-muted-foreground">
            Quick Links
          </h3>
          <ul className="space-y-1.5 text-sm">
            <li>
              <Link
                to="/home"
                className="text-muted-foreground hover:text-foreground transition-fast"
              >
                Find a Ride
              </Link>
            </li>
            <li>
              <Link
                to="/help"
                className="text-muted-foreground hover:text-foreground transition-fast"
              >
                Help & FAQ
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border py-4 px-4 text-center text-xs text-muted-foreground">
        © {year}. Built with love using{" "}
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-foreground transition-fast underline"
        >
          caffeine.ai
        </a>
      </div>
    </footer>
  );
}
