import { useEffect, useState } from "react"
import {
  Award,
  BookOpen,
  Briefcase,
  ExternalLink,
  FolderGit2,
  GitBranch,
  Image as ImageIcon,
  Layers,
  LayoutDashboard,
  Loader2,
  LogOut,
  Menu,
  Settings,
  User,
  X,
} from "lucide-react"
import { isSupabaseConfigured, supabase } from "../lib/supabase.js"
import { Link } from "../lib/router.jsx"
import AdminLogin from "./AdminLogin.jsx"
import { ToastProvider } from "./components/AdminUI.jsx"
import OverviewSection from "./sections/OverviewSection.jsx"
import ProjectsSection from "./sections/ProjectsSection.jsx"
import PublicationsSection from "./sections/PublicationsSection.jsx"
import OpenSourceSection from "./sections/OpenSourceSection.jsx"
import SkillsSection from "./sections/SkillsSection.jsx"
import TimelineSection from "./sections/TimelineSection.jsx"
import MediaLibrarySection from "./sections/MediaLibrarySection.jsx"
import ProfileSettingsSection from "./sections/ProfileSettingsSection.jsx"

const NAV_ITEMS = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "projects", label: "Projects", icon: FolderGit2 },
  { id: "publications", label: "Publications", icon: BookOpen },
  { id: "open-source", label: "Open Source", icon: GitBranch },
  { id: "skills", label: "Skills", icon: Layers },
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "achievements", label: "Achievements", icon: Award },
  { id: "media", label: "Media Library", icon: ImageIcon },
  { id: "profile", label: "Profile", icon: User },
  { id: "settings", label: "Settings", icon: Settings },
]

export default function AdminApp({ initialSection = "overview" }) {
  const [section, setSection] = useState(
    NAV_ITEMS.some((i) => i.id === initialSection) ? initialSection : "overview"
  )
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [authState, setAuthState] = useState("checking") // checking | signed_out | admin
  const [adminUser, setAdminUser] = useState(null)
  const [unauthorizedEmail, setUnauthorizedEmail] = useState("")

  // Protect /admin from search engine indexing
  useEffect(() => {
    document.title = "Admin CMS — Varun Choursiya"
    let robots = document.head.querySelector('meta[name="robots"]')
    const prev = robots?.getAttribute("content") || "index, follow"
    if (!robots) {
      robots = document.createElement("meta")
      robots.setAttribute("name", "robots")
      document.head.appendChild(robots)
    }
    robots.setAttribute("content", "noindex, nofollow")
    return () => {
      robots.setAttribute("content", prev)
    }
  }, [])

  // Real Supabase Auth session + admin_users allowlist check
  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      setAuthState("signed_out")
      return undefined
    }

    let active = true

    async function verifySession(session) {
      if (!session?.user) {
        if (active) {
          setAdminUser(null)
          setAuthState("signed_out")
        }
        return
      }

      const { data, error } = await supabase
        .from("admin_users")
        .select("user_id, email")
        .eq("user_id", session.user.id)
        .maybeSingle()

      if (!active) return

      if (error || !data) {
        const email = session.user.email || "This account"
        await supabase.auth.signOut()
        setUnauthorizedEmail(email)
        setAdminUser(null)
        setAuthState("signed_out")
        return
      }

      setUnauthorizedEmail("")
      setAdminUser(data)
      setAuthState("admin")
    }

    supabase.auth.getSession().then(({ data }) => verifySession(data?.session))

    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      verifySession(session)
    })

    return () => {
      active = false
      sub?.subscription?.unsubscribe()
    }
  }, [])

  async function handleSignOut() {
    if (supabase) await supabase.auth.signOut()
    setAdminUser(null)
    setAuthState("signed_out")
  }

  if (authState === "checking") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background text-muted">
        <Loader2 size={18} className="mr-2 animate-spin text-primary" />
        Verifying session...
      </div>
    )
  }

  if (authState !== "admin") {
    return (
      <AdminLogin
        unauthorizedEmail={unauthorizedEmail}
        onClearUnauthorized={() => setUnauthorizedEmail("")}
      />
    )
  }

  function renderSection() {
    switch (section) {
      case "projects":
        return <ProjectsSection />
      case "publications":
        return <PublicationsSection />
      case "open-source":
        return <OpenSourceSection />
      case "skills":
        return <SkillsSection />
      case "experience":
        return <TimelineSection mode="experience" />
      case "achievements":
        return <TimelineSection mode="achievements" />
      case "media":
        return <MediaLibrarySection />
      case "profile":
        return <ProfileSettingsSection mode="profile" />
      case "settings":
        return <ProfileSettingsSection mode="settings" />
      default:
        return <OverviewSection onNavigate={setSection} />
    }
  }

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between">
      <div>
        <div className="flex items-center justify-between border-b border-border px-5 py-5">
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-md border border-primary/40 bg-primary/10 font-mono text-[11px] font-semibold text-primary">
              VC
            </span>
            <div>
              <p className="font-display text-sm font-semibold text-foreground">Portfolio CMS</p>
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-subtle">Admin</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="text-subtle hover:text-foreground lg:hidden"
            aria-label="Close sidebar"
          >
            <X size={18} />
          </button>
        </div>

        <nav aria-label="Admin navigation" className="space-y-0.5 p-3">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon
            const active = section === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setSection(item.id)
                  setSidebarOpen(false)
                }}
                className={`flex w-full items-center gap-2.5 rounded-md px-3 py-2 text-left text-[13px] font-medium transition-colors ${
                  active
                    ? "bg-primary/10 text-primary"
                    : "text-muted hover:bg-card hover:text-foreground"
                }`}
              >
                <Icon size={15} aria-hidden="true" />
                {item.label}
              </button>
            )
          })}
        </nav>
      </div>

      <div className="space-y-2 border-t border-border p-4">
        <p className="truncate font-mono text-[10.5px] text-subtle">{adminUser?.email}</p>
        <Link
          to="/"
          className="flex w-full items-center justify-between rounded-md border border-border-strong bg-card px-3 py-2 text-xs font-medium text-foreground hover:border-primary/50 hover:text-primary"
        >
          <span>View Live Site</span>
          <ExternalLink size={12} />
        </Link>
        <button
          type="button"
          onClick={handleSignOut}
          className="flex w-full items-center justify-center gap-1.5 rounded-md border border-border px-3 py-2 text-xs font-medium text-muted hover:border-red-500/40 hover:text-red-300"
        >
          <LogOut size={13} />
          Sign Out
        </button>
      </div>
    </div>
  )

  return (
    <ToastProvider>
      <div className="min-h-screen bg-background text-foreground lg:flex">
        {/* Desktop sidebar */}
        <aside className="hidden w-64 shrink-0 border-r border-border bg-surface lg:sticky lg:top-0 lg:block lg:h-screen">
          {sidebarContent}
        </aside>

        {/* Mobile sidebar drawer */}
        {sidebarOpen && (
          <div className="fixed inset-0 z-40 flex lg:hidden">
            <div className="w-64 border-r border-border bg-surface shadow-2xl">
              {sidebarContent}
            </div>
            <button
              type="button"
              className="flex-1 bg-black/70"
              aria-label="Close sidebar overlay"
              onClick={() => setSidebarOpen(false)}
            />
          </div>
        )}

        {/* Main workspace */}
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex items-center justify-between border-b border-border bg-surface px-4 py-3 lg:hidden">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="inline-flex items-center gap-2 text-sm font-medium text-foreground"
            >
              <Menu size={18} />
              Menu
            </button>
            <span className="font-mono text-xs text-primary">Portfolio CMS</span>
          </div>

          <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-8 sm:py-10">
            {renderSection()}
          </main>
        </div>
      </div>
    </ToastProvider>
  )
}
