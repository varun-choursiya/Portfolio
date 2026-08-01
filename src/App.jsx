import Navbar from "./components/Navbar.jsx"
import Hero from "./components/Hero.jsx"
import Services from "./components/Services.jsx"
import About from "./components/About.jsx"
import Portfolio from "./components/Portfolio.jsx"
import Certifications from "./components/Certifications.jsx"
import Contact from "./components/Contact.jsx"
import Footer from "./components/Footer.jsx"

export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-foreground">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <About />
        <Portfolio />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
