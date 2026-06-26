import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Expertise from "./components/Expertise";
import Projects from "./components/Projects";
import Calculator from "./components/Calculator";
import Contact from "./components/Contact";

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-emerald-500 selection:text-slate-950">
      {/* Premium Header/Navigation */}
      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* Core Expertise Sections */}
      <Expertise />

      {/* Projects Grid Case Studies */}
      <Projects />

      {/* Interactive Growth Metric ROI Calculator */}
      <Calculator />

      {/* Contact Form, direct email & socials footer */}
      <Contact />
    </div>
  );
}
