import { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight, Download, Radio } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Expertise", href: "#expertise" },
    { name: "Projects", href: "#projects" },
    { name: "ROI Calculator", href: "#calculator" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-luxury-bg/90 backdrop-blur-md border-b border-luxury-border py-4 shadow-lg shadow-black/20"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo / Personal Brand */}
          <a href="#home" className="flex items-center gap-3 group">
            <div className="relative">
              <img 
                src="https://i.ibb.co/21kTPqXD/Whats-App-Image-2026-06-27-at-3-17-03-AM.jpg" 
                alt="Ashin Shiju Logo" 
                className="h-10 w-10 rounded-lg object-cover border border-luxury-accent/30 transition-transform group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <span className="absolute -top-1 -right-1 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-luxury-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-luxury-accent"></span>
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold tracking-tight text-slate-100 text-base group-hover:text-luxury-accent transition-colors">
                Ashin Shiju
              </span>
              <span className="text-[10px] tracking-wider text-slate-400 font-mono uppercase">
                Growth Specialist
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-slate-300 hover:text-luxury-accent transition-colors duration-200 relative group py-2"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-luxury-accent transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </div>

          {/* Action Button */}
          <div className="hidden md:flex items-center gap-4">
            {/* CV Download CTA Button */}
            {/* HTML COMMENT: REPLACE THE href ATTRIBUTE BELOW WITH YOUR ACTUAL CV LINK (e.g. Google Drive or Dropbox file url) */}
            <a
              href="https://drive.google.com/file/d/1zZ6ykhgcZoP_B3NeStPvcPsN5-Hu4wK3/view?usp=sharing" /* <-- DROP YOUR CV LINK HERE */
              download
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-luxury-card hover:bg-slate-900 text-slate-100 hover:text-luxury-accent px-4 py-2 rounded-lg border border-luxury-border hover:border-luxury-accent/35 text-xs font-mono transition-all duration-200"
              title="Download Professional CV"
              id="desktop-cv-btn"
            >
              <Download className="h-3.5 w-3.5 text-luxury-accent" />
              <span>DOWNLOAD CV</span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-luxury-accent hover:bg-blue-600 text-white px-5 py-2 rounded-lg font-display font-semibold text-sm transition-all duration-200 shadow-lg shadow-luxury-accent/15 hover:shadow-luxury-accent/25 hover:-translate-y-0.5"
              id="desktop-connect-btn"
            >
              <span>Audit My Funnel</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-400 hover:text-slate-100 p-2 rounded-lg hover:bg-luxury-card transition-colors"
              aria-label="Toggle navigation menu"
              id="mobile-menu-toggle-btn"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <div
        className={`md:hidden fixed inset-x-0 top-[73px] bg-luxury-bg/95 backdrop-blur-lg border-b border-luxury-border transition-all duration-300 ease-in-out ${
          isOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4 pointer-events-none"
        }`}
      >
        <div className="px-4 pt-4 pb-6 space-y-3">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-base font-medium text-slate-300 hover:text-luxury-accent hover:bg-luxury-card transition-all duration-150"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-4 flex flex-col sm:flex-row gap-3">
            {/* HTML COMMENT: REPLACE THE href ATTRIBUTE BELOW WITH YOUR ACTUAL CV LINK (e.g. Google Drive or Dropbox file url) */}
            <a
              href="https://drive.google.com/file/d/1zZ6ykhgcZoP_B3NeStPvcPsN5-Hu4wK3/view?usp=sharing" /* <-- DROP YOUR CV LINK HERE */
              download
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-luxury-card hover:bg-slate-900 text-slate-100 hover:text-luxury-accent px-4 py-3 rounded-lg border border-luxury-border text-sm font-mono transition-all duration-200"
              id="mobile-cv-btn"
            >
              <Download className="h-4 w-4 text-luxury-accent" />
              <span>DOWNLOAD CV</span>
            </a>
            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center gap-2 bg-luxury-accent text-white px-4 py-3 rounded-lg font-display font-semibold text-sm transition-all duration-200 shadow-md shadow-luxury-accent/10"
              id="mobile-connect-btn"
            >
              <span>Get Free Funnel Audit</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
