import { Suspense, lazy, useEffect } from "react"
import { Loader2, RefreshCw } from "lucide-react"
import Navbar from "./components/Navbar.jsx"
import Hero from "./components/Hero.jsx"
import About from "./components/About.jsx"
import Skills from "./components/Skills.jsx"
import Portfolio from "./components/Portfolio.jsx"
import OpenSource from "./components/OpenSource.jsx"
import Journal from "./components/Journal.jsx"
import Research from "./components/Research.jsx"
import Experience from "./components/Experience.jsx"
import Certifications from "./components/Certifications.jsx"
import Education from "./components/Education.jsx"
import Contact from "./components/Contact.jsx"
import Footer from "./components/Footer.jsx"
import ErrorBoundary from "./components/ErrorBoundary.jsx"
import ProjectDetailPage from "./pages/ProjectDetailPage.jsx"
import ResearchDetailPage from "./pages/ResearchDetailPage.jsx"
import JournalArchivePage from "./pages/JournalArchivePage.jsx"
import ArticleDetailPage from "./pages/ArticleDetailPage.jsx"
import OpenSourcePage from "./pages/OpenSourcePage.jsx"
import NotFoundPage from "./pages/NotFoundPage.jsx"
import { RouterProvider, matchRoute, useRouter } from "./lib/router.jsx"
import { PortfolioProvider, usePortfolio } from "./lib/portfolioContext.jsx"
import { applySeo } from "./lib/seo.js"

// Code-split private Admin CMS so public visitors download 0 KB of admin code.
const AdminApp = lazy(() => import("./admin/AdminApp.jsx"))

function HomePage() {
  const { data } = usePortfolio()
  useEffect(() => {
    applySeo({
      title:
        data?.site?.seoTitle ||
        "Varun Choursiya — Python Developer, AI/ML Engineer & Software Developer",
      description:
        data?.site?.seoDescription ||
        "Official portfolio of Varun Choursiya — Python Developer, AI/ML Engineer, and Software Developer building practical software, intelligent systems, and open-source solutions.",
      path: "/",
    })
  }, [data?.site?.seoTitle, data?.site?.seoDescription])

  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Portfolio />
      <OpenSource />
      <Journal />
      <Research />
      <Experience />
      <Certifications />
      <Education />
      <Contact />
    </>
  )
}

function PublicShell({ route }) {
  const { data, loading, error, refresh } = usePortfolio()

  let body = null
  if (loading && !data) {
    body = (
      <div className="flex min-h-[70vh] flex-col items-center justify-center gap-3 px-6 text-sm text-muted">
        <Loader2 size={20} className="animate-spin text-primary" aria-hidden="true" />
        <span>Loading portfolio...</span>
      </div>
    )
  } else if (error && !data) {
    body = (
      <div className="mx-auto max-w-lg px-6 py-28 text-center">
        <h1 className="text-xl font-semibold text-foreground">Unable to load content</h1>
        <p className="mt-2 text-sm text-muted">{error}</p>
        <button
          type="button"
          onClick={refresh}
          className="mt-6 inline-flex items-center gap-2 rounded-md border border-border-strong bg-surface px-4 py-2 text-sm font-medium text-foreground hover:border-primary/60 hover:text-primary"
        >
          <RefreshCw size={14} /> Retry
        </button>
      </div>
    )
  } else if (route.name === "project") {
    body = <ProjectDetailPage slug={route.slug} />
  } else if (route.name === "research") {
    body = <ResearchDetailPage slug={route.slug} />
  } else if (route.name === "publications") {
    body = <JournalArchivePage />
  } else if (route.name === "article") {
    body = <ArticleDetailPage slug={route.slug} />
  } else if (route.name === "open-source") {
    body = <OpenSourcePage />
  } else if (route.name === "not-found") {
    body = <NotFoundPage path={route.path} />
  } else {
    body = <HomePage />
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main id="main-content">
        <ErrorBoundary>{body}</ErrorBoundary>
      </main>
      <Footer />
    </div>
  )
}

function Shell() {
  const { path } = useRouter()
  const route = matchRoute(path)

  // Completely isolated private Admin CMS route
  if (route.name === "admin") {
    return (
      <ErrorBoundary>
        <Suspense
          fallback={
            <div className="flex min-h-screen items-center justify-center bg-background text-sm text-muted">
              <Loader2 size={18} className="mr-2 animate-spin text-primary" />
              Loading Admin CMS...
            </div>
          }
        >
          <AdminApp initialSection={route.section} />
        </Suspense>
      </ErrorBoundary>
    )
  }

  return (
    <PortfolioProvider>
      <PublicShell route={route} />
    </PortfolioProvider>
  )
}

export default function App() {
  return (
    <RouterProvider>
      <Shell />
    </RouterProvider>
  )
}
