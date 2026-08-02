import Navbar from "./components/Navbar.jsx"
import Hero from "./components/Hero.jsx"
import About from "./components/About.jsx"
import Skills from "./components/Skills.jsx"
import Portfolio from "./components/Portfolio.jsx"
import Experience from "./components/Experience.jsx"
import Contact from "./components/Contact.jsx"
import Footer from "./components/Footer.jsx"

export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-foreground">
      <Navbar />
      <main>
        {/* 1. Hero */}
        <Hero />

        {/* 2. About Me */}
        <About />

        {/* 3. Skills (Categorized Boxes: ML, DL, Data Analytics, Dev, Tools) */}
        <Skills />

        {/* 4. Featured Projects */}
        <Portfolio />

        {/* 5. Experience & Hackathons */}
        <Experience />

        {/* 6. Contact */}
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
