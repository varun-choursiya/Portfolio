import { useEffect } from "react"
import Navbar from "./components/Navbar.jsx"
import Hero from "./components/Hero.jsx"
import About from "./components/About.jsx"
import Skills from "./components/Skills.jsx"
import Portfolio from "./components/Portfolio.jsx"
import Research from "./components/Research.jsx"
import Journal from "./components/Journal.jsx"
import OpenSource from "./components/OpenSource.jsx"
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

function HomePage() {
  useEffect(() => {
    document.title = "Varun Choursiya — ML Engineer & AI Systems Builder"
  }, [])

  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Portfolio />
      <Research />
      <Journal />
      <OpenSource />
      <Experience />
      <Certifications />
      <Education />
      <Contact />
    </>
  )
}

function Shell() {
  const { path } = useRouter()
  const route = matchRoute(path)

  let view = <HomePage />
  if (route.name === "project") view = <ProjectDetailPage slug={route.slug} />
  else if (route.name === "research") view = <ResearchDetailPage slug={route.slug} />
  else if (route.name === "journal") view = <JournalArchivePage />
  else if (route.name === "article") view = <ArticleDetailPage slug={route.slug} />
  else if (route.name === "open-source") view = <OpenSourcePage />
  else if (route.name === "not-found") view = <NotFoundPage path={route.path} />

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main id="main-content">
        <ErrorBoundary>{view}</ErrorBoundary>
      </main>
      <Footer />
    </div>
  )
}

export default function App() {
  return (
    <RouterProvider>
      <Shell />
    </RouterProvider>
  )
}
