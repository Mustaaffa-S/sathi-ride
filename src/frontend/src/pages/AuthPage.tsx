import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useRouter, useSearch } from "@tanstack/react-router";
import {
  ChevronRight,
  Eye,
  EyeOff,
  Lock,
  Mail,
  MapPin,
  User,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useAuthStore } from "../store/authStore";
import type { Gender } from "../types";

const GENDERS: { value: Gender; label: string }[] = [
  { value: "male", label: "Male" },
  { value: "female", label: "Female" },
  { value: "other", label: "Other" },
  { value: "prefer_not_to_say", label: "Prefer not to say" },
];

export default function AuthPage() {
  const router = useRouter();
  const search = useSearch({ strict: false }) as { tab?: string };
  const [tab, setTab] = useState<"register" | "login">(
    search?.tab === "login" ? "login" : "register",
  );
  const { isLoggedIn } = useAuthStore();

  useEffect(() => {
    if (isLoggedIn) router.navigate({ to: "/home" });
  }, [isLoggedIn, router]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background px-4 py-12">
      {/* Background blobs — vivid violet + coral */}
      <div
        className="fixed inset-0 overflow-hidden pointer-events-none"
        aria-hidden="true"
      >
        <div className="absolute top-0 left-0 w-72 h-72 rounded-full bg-primary/8 blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-accent/8 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-icon-pink/5 blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 w-full max-w-md"
      >
        {/* Brand */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-3">
            <div className="w-10 h-10 rounded-xl gradient-accent flex items-center justify-center shadow-elevated">
              <MapPin className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-2xl">Sathi Ride</span>
          </div>
          <p className="text-muted-foreground text-sm">
            Connect. Ride. Befriend.
          </p>
        </div>

        {/* Card */}
        <div className="bg-card border border-border rounded-2xl shadow-elevated overflow-hidden">
          {/* Tabs */}
          <div className="flex border-b border-border">
            {(["register", "login"] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTab(t)}
                className={`flex-1 py-3.5 text-sm font-semibold transition-fast ${
                  tab === t
                    ? "text-primary border-b-2 border-primary bg-primary/5"
                    : "text-muted-foreground hover:text-foreground"
                }`}
                data-ocid={`auth.${t}_tab`}
              >
                {t === "register" ? "Create Account" : "Sign In"}
              </button>
            ))}
          </div>

          <div className="p-6">
            <AnimatePresence mode="wait">
              {tab === "register" ? (
                <motion.div
                  key="register"
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 16 }}
                  transition={{ duration: 0.2 }}
                >
                  <RegisterForm />
                </motion.div>
              ) : (
                <motion.div
                  key="login"
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.2 }}
                >
                  <LoginForm />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Social login note */}
            <div className="mt-5 pt-5 border-t border-border">
              <p className="text-center text-xs text-muted-foreground mb-3">
                Or continue with
              </p>
              <div className="flex gap-3">
                <a
                  href="https://accounts.google.com/signin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-border hover:bg-muted/60 transition-fast text-sm font-medium"
                  data-ocid="auth.google_login_button"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="w-4 h-4"
                    aria-hidden="true"
                  >
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    />
                  </svg>
                  Google
                </a>
                <a
                  href="https://www.facebook.com/login"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-border hover:bg-muted/60 transition-fast text-sm font-medium"
                  data-ocid="auth.facebook_login_button"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="w-4 h-4 fill-[#1877F2]"
                    aria-hidden="true"
                  >
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                  Facebook
                </a>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function RegisterForm() {
  const { register } = useAuthStore();
  const router = useRouter();
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    gender: "" as Gender | "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  function validate() {
    const e: Record<string, string> = {};
    if (!form.firstName.trim()) e.firstName = "First name is required.";
    if (!form.gender) e.gender = "Please select your gender.";
    if (!form.email.includes("@")) e.email = "Enter a valid email address.";
    if (form.password.length < 6)
      e.password = "Password must be at least 6 characters.";
    if (form.password !== form.confirmPassword)
      e.confirmPassword = "Passwords do not match.";
    return e;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 500));
    const result = register({
      firstName: form.firstName.trim(),
      lastName: form.lastName.trim(),
      gender: form.gender as Gender,
      email: form.email.trim(),
      password: form.password,
    });
    setLoading(false);
    if (!result.success) {
      setErrors({ email: result.error ?? "Registration failed." });
      return;
    }
    toast.success(`Welcome to Sathi Ride, ${form.firstName}! 🎉`);
    router.navigate({ to: "/home" });
  }

  function field(key: keyof typeof form, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: "" }));
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <Label htmlFor="firstName">First Name *</Label>
          <div className="relative mt-1">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-icon-purple" />
            <Input
              id="firstName"
              placeholder="Arjun"
              value={form.firstName}
              onChange={(e) => field("firstName", e.target.value)}
              className="pl-9"
              data-ocid="auth.first_name_input"
            />
          </div>
          {errors.firstName && (
            <p
              className="text-destructive text-xs mt-1"
              data-ocid="auth.first_name_field_error"
            >
              {errors.firstName}
            </p>
          )}
        </div>
        <div>
          <Label htmlFor="lastName">Last Name</Label>
          <Input
            id="lastName"
            placeholder="Kumar"
            value={form.lastName}
            onChange={(e) => field("lastName", e.target.value)}
            className="mt-1"
            data-ocid="auth.last_name_input"
          />
        </div>
      </div>

      <div>
        <Label htmlFor="gender">Gender *</Label>
        <div className="flex flex-wrap gap-2 mt-2">
          {GENDERS.map((g) => (
            <button
              key={g.value}
              type="button"
              onClick={() => field("gender", g.value)}
              className={`px-3 py-1.5 rounded-full text-sm border transition-fast ${
                form.gender === g.value
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border hover:border-primary/60"
              }`}
              data-ocid={`auth.gender_${g.value}`}
            >
              {g.label}
            </button>
          ))}
        </div>
        {errors.gender && (
          <p
            className="text-destructive text-xs mt-1"
            data-ocid="auth.gender_field_error"
          >
            {errors.gender}
          </p>
        )}
      </div>

      <div>
        <Label htmlFor="email">Email *</Label>
        <div className="relative mt-1">
          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-icon-blue" />
          <Input
            id="email"
            type="email"
            placeholder="arjun@example.com"
            value={form.email}
            onChange={(e) => field("email", e.target.value)}
            className="pl-9"
            data-ocid="auth.email_input"
          />
        </div>
        {errors.email && (
          <p
            className="text-destructive text-xs mt-1"
            data-ocid="auth.email_field_error"
          >
            {errors.email}
          </p>
        )}
      </div>

      <div>
        <Label htmlFor="password">Password *</Label>
        <div className="relative mt-1">
          <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-icon-teal" />
          <Input
            id="password"
            type={showPass ? "text" : "password"}
            placeholder="Min. 6 characters"
            value={form.password}
            onChange={(e) => field("password", e.target.value)}
            className="pl-9 pr-10"
            data-ocid="auth.password_input"
          />
          <button
            type="button"
            onClick={() => setShowPass((s) => !s)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            aria-label={showPass ? "Hide password" : "Show password"}
          >
            {showPass ? (
              <EyeOff className="w-4 h-4" />
            ) : (
              <Eye className="w-4 h-4" />
            )}
          </button>
        </div>
        {errors.password && (
          <p
            className="text-destructive text-xs mt-1"
            data-ocid="auth.password_field_error"
          >
            {errors.password}
          </p>
        )}
      </div>

      <div>
        <Label htmlFor="confirmPassword">Confirm Password *</Label>
        <Input
          id="confirmPassword"
          type="password"
          placeholder="Repeat password"
          value={form.confirmPassword}
          onChange={(e) => field("confirmPassword", e.target.value)}
          className="mt-1"
          data-ocid="auth.confirm_password_input"
        />
        {errors.confirmPassword && (
          <p
            className="text-destructive text-xs mt-1"
            data-ocid="auth.confirm_password_field_error"
          >
            {errors.confirmPassword}
          </p>
        )}
      </div>

      <Button
        type="submit"
        className="w-full gradient-accent text-primary-foreground border-0 shadow-elevated font-semibold transition-bounce hover:scale-[1.02]"
        disabled={loading}
        data-ocid="auth.register_submit_button"
      >
        {loading ? (
          "Creating Account..."
        ) : (
          <>
            Create Account <ChevronRight className="w-4 h-4 ml-1" />
          </>
        )}
      </Button>
    </form>
  );
}

function LoginForm() {
  const { login } = useAuthStore();
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.email || !form.password) {
      setError("Please fill in both fields.");
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 400));
    const result = login(form.email, form.password);
    setLoading(false);
    if (!result.success) {
      setError(result.error ?? "Login failed.");
      return;
    }
    const user = useAuthStore.getState().currentUser;
    toast.success(`Welcome back, ${user?.firstName}! 👋`);
    router.navigate({ to: "/home" });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div>
        <Label htmlFor="login-email">Email</Label>
        <div className="relative mt-1">
          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-icon-blue" />
          <Input
            id="login-email"
            type="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={(e) => {
              setForm((f) => ({ ...f, email: e.target.value }));
              setError("");
            }}
            className="pl-9"
            data-ocid="auth.login_email_input"
          />
        </div>
      </div>

      <div>
        <Label htmlFor="login-password">Password</Label>
        <div className="relative mt-1">
          <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-icon-teal" />
          <Input
            id="login-password"
            type={showPass ? "text" : "password"}
            placeholder="Your password"
            value={form.password}
            onChange={(e) => {
              setForm((f) => ({ ...f, password: e.target.value }));
              setError("");
            }}
            className="pl-9 pr-10"
            data-ocid="auth.login_password_input"
          />
          <button
            type="button"
            onClick={() => setShowPass((s) => !s)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            aria-label={showPass ? "Hide password" : "Show password"}
          >
            {showPass ? (
              <EyeOff className="w-4 h-4" />
            ) : (
              <Eye className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>

      {error && (
        <motion.p
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-destructive text-sm"
          data-ocid="auth.login_error_state"
        >
          {error}
        </motion.p>
      )}

      <Button
        type="submit"
        className="w-full gradient-accent text-primary-foreground border-0 shadow-elevated font-semibold transition-bounce hover:scale-[1.02]"
        disabled={loading}
        data-ocid="auth.login_submit_button"
      >
        {loading ? (
          "Signing In..."
        ) : (
          <>
            Sign In <ChevronRight className="w-4 h-4 ml-1" />
          </>
        )}
      </Button>
    </form>
  );
}
