import { useState } from "react"
import { ArrowLeft, Loader2, Lock, ShieldAlert } from "lucide-react"
import { isSupabaseConfigured, supabase } from "../lib/supabase.js"
import { Link } from "../lib/router.jsx"
import { Field, inputCls } from "./components/AdminUI.jsx"

export default function AdminLogin({ unauthorizedEmail, onClearUnauthorized }) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  async function handleSubmit(e) {
    e.preventDefault()
    if (!supabase) return
    setError("")
    if (onClearUnauthorized) onClearUnauthorized()
    setLoading(true)

    try {
      const { error: authError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      })
      if (authError) {
        setError(authError.message || "Invalid email or password.")
      }
    } catch (err) {
      setError(err?.message || "Sign-in failed.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-6 py-12">
      <div className="w-full max-w-md rounded-2xl border border-border-strong bg-surface p-8 shadow-2xl">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-primary/40 bg-primary/10 text-primary">
            <Lock size={18} />
          </span>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-primary">
              Private CMS
            </p>
            <h1 className="text-xl font-semibold text-foreground">Portfolio Admin</h1>
          </div>
        </div>

        <p className="mt-4 text-xs leading-relaxed text-muted">
          Sign in with your authorized administrator account. Public sign-ups are disabled,
          and access is enforced in PostgreSQL via Row Level Security.
        </p>

        {!isSupabaseConfigured && (
          <div className="mt-5 rounded-lg border border-amber/40 bg-amber/10 p-3.5 text-xs text-foreground">
            Supabase environment variables (<code className="font-mono">VITE_SUPABASE_URL</code>,{" "}
            <code className="font-mono">VITE_SUPABASE_ANON_KEY</code>) are not configured.
            See <code className="font-mono">supabase/SETUP.md</code>.
          </div>
        )}

        {unauthorizedEmail && (
          <div className="mt-5 flex items-start gap-2 rounded-lg border border-red-500/40 bg-red-500/10 p-3.5 text-xs text-red-200">
            <ShieldAlert size={16} className="mt-0.5 shrink-0 text-red-400" />
            <span>
              <strong>{unauthorizedEmail}</strong> is not listed in{" "}
              <code className="font-mono">public.admin_users</code> and has been signed out.
            </span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <Field label="Admin Email">
            <input
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="chourasiavarun16@gmail.com"
              className={inputCls}
            />
          </Field>

          <Field label="Password">
            <input
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className={inputCls}
            />
          </Field>

          {error && (
            <p className="rounded-md border border-red-500/40 bg-red-500/10 px-3 py-2 text-xs text-red-200">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading || !isSupabaseConfigured}
            className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-primary-ink transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 size={15} className="animate-spin" />
                Signing in...
              </>
            ) : (
              "Sign In to Dashboard"
            )}
          </button>
        </form>

        <div className="mt-6 border-t border-border pt-4 text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-muted hover:text-primary"
          >
            <ArrowLeft size={13} />
            Back to public portfolio
          </Link>
        </div>
      </div>
    </div>
  )
}
