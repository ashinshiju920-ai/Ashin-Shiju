import { useState } from "react";
import { ArrowUpRight, Filter, Target, Award, Shield, Cpu, Compass, Megaphone, Instagram, Layers, Globe } from "lucide-react";
import { Project } from "../types";

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<'all' | 'paid-media' | 'tracking' | 'funnel'>('all');

  const projectsData: Project[] = [
    {
      id: "project-1",
      title: "Paithal Peak Paradise Resort",
      client: "Synapse Digital Solutions",
      subtitle: "Funnel & Infrastructure Engineering",
      metric: "28 Lakhs Direct Revenue Generated",
      description: "Restructured digital booking pipelines, localized international user acquisition, and executed rapid asset testing loops that cut campaign time-to-market by 40%.",
      imageUrl: "https://i.ibb.co/KjLHx2yW/jd-Ott-720x540-Thumbnail-0000005.jpg",
      category: "paid-media",
      websiteLink: "https://paithalpeakparadise.netlify.app/",
      imagePlaceholderComment: "REPLACE WITH YOUR IMAGE URL FOR RESORT (e.g., https://ibb.co/...)"
    },
    {
      id: "project-2",
      title: "Angelina Paris (Kingdom Group)",
      client: "Kingdom Group",
      subtitle: "Luxury Brand Portfolio Management",
      metric: "Enterprise Paid Acquisition & Visibility",
      description: "Coordinated regional digital media workflows, auditing media spend, and ensuring 95%+ SLA compliance for localized market execution.",
      imageUrl: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=600",
      category: "paid-media",
      instagramLink: "https://instagram.com/your-custom-angelina-link", // Instagram link setup
      imagePlaceholderComment: "REPLACE WITH YOUR IMAGE URL FOR ANGELINA PARIS (e.g., https://ibb.co/...)"
    },
    {
      id: "project-3",
      title: "Clouq Studio",
      client: "Creative Direction & Growth",
      subtitle: "Growth Assets Optimization",
      metric: "Creative-Performance Fit Tracking",
      description: "Built high-converting creative structures, mapped user journeys, and managed cross-functional asset pipelines between web and content teams.",
      imageUrl: "https://i.ibb.co/Psr1JXfb/Whats-App-Image-2026-06-27-at-2-59-20-AM.jpg",
      category: "paid-media",
      instagramLink: "https://instagram.com/your-custom-clouq-link", // Instagram link setup
      imagePlaceholderComment: "REPLACE WITH YOUR IMAGE URL FOR CLOUQ STUDIO (e.g., https://ibb.co/...)"
    },
    {
      id: "project-4",
      title: "Bahrain Marina Mall & The Avenues Bahrain",
      client: "Kingdom Group",
      subtitle: "Multi-Channel Visibility Funnels",
      metric: "12% Execution Cost Reduction",
      description: "Audited enterprise digital media spends, tracked user behavior intent signals, and optimized cross-functional asset delivery pipelines.",
      imageUrl: "https://i.ibb.co/mC6nKBbd/Whats-App-Image-2026-06-27-at-2-59-19-AM.jpg",
      category: "funnel",
      instagramLink: "https://www.instagram.com/bahrainmarina/?hl=en",
      imagePlaceholderComment: "REPLACE WITH YOUR IMAGE URL FOR BAHRAIN MARINA MALL (e.g., https://ibb.co/...)"
    },
    {
      id: "project-5",
      title: "Filli Cafe Dubai",
      client: "Multi-Brand Promotional Strategy",
      subtitle: "Multi-Brand Promotional Strategy",
      metric: "Hyper-Local Market Penetration",
      description: "Managed asset delivery schedules, executed localized digital visibility campaigns, and eliminated operational team bottlenecks.",
      imageUrl: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&q=80&w=600",
      category: "paid-media",
      instagramLink: "https://www.instagram.com/Fillicafe/",
      imagePlaceholderComment: "REPLACE WITH YOUR IMAGE URL FOR FILLI CAFE DUBAI (e.g., https://ibb.co/...)"
    },
    {
      id: "project-6",
      title: "Anna Sales Corporation (Attribution Setup)",
      client: "Anna Sales Corporation",
      subtitle: "Server-Side Tracking & Infrastructure",
      metric: "+20% Attribution Accuracy",
      description: "Deployed Meta Pixels and advanced conversion tracking via Google Tag Manager to build robust custom/lookalike audiences, successfully mitigating audience cannibalization.",
      imageUrl: "https://i.ibb.co/zWC0chfr/asc-bm.webp",
      category: "tracking",
      imagePlaceholderComment: "REPLACE WITH YOUR IMAGE URL FOR ANNA SALES TRACKING (e.g., https://ibb.co/...)"
    },
    {
      id: "project-7",
      title: "Anna Sales Corporation (Creative Scaling)",
      client: "Anna Sales Corporation",
      subtitle: "Root Cause Analysis (RCA) & CRO",
      metric: "+15% Deployment Speed",
      description: "Applied Root Cause Analysis to diagnose conversion drop-offs, optimizing the creative asset pipeline to scale high-performing ad concepts across Meta and Google platforms.",
      imageUrl: "https://i.ibb.co/zWC0chfr/asc-bm.webp",
      category: "funnel",
      imagePlaceholderComment: "REPLACE WITH YOUR IMAGE URL FOR ANNA SALES FUNNEL (e.g., https://ibb.co/...)"
    }
  ];

  const filteredProjects = activeFilter === "all" 
    ? projectsData 
    : projectsData.filter(proj => proj.category === activeFilter);

  const filters = [
    { id: 'all', label: 'All Projects', icon: Layers },
    { id: 'paid-media', label: 'Paid Media', icon: Megaphone },
    { id: 'tracking', label: 'Advanced Tracking', icon: Cpu },
    { id: 'funnel', label: 'Funnel Optimization', icon: Compass },
  ];

  return (
    <section id="projects" className="py-24 bg-luxury-bg border-t border-luxury-border relative">
      <div className="absolute top-10 left-10 w-96 h-96 rounded-full bg-luxury-accent/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-xl">
            <div className="text-xs font-mono text-luxury-accent uppercase tracking-widest mb-3">Case Studies</div>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Growth Case Studies & Campaign Outcomes
            </h2>
            <p className="mt-3 text-slate-400 text-sm leading-relaxed">
              Every project represents a tailored solution designed to resolve critical marketing bottlenecks—whether that's bad data attribution, creative fatigue, or bloated customer acquisition costs.
            </p>
          </div>

          {/* Interactive Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {filters.map((filt) => {
              const IconComp = filt.icon;
              return (
                <button
                  key={filt.id}
                  onClick={() => setActiveFilter(filt.id as any)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono transition-all duration-150 ${
                    activeFilter === filt.id
                      ? "bg-luxury-accent text-white font-bold shadow-lg shadow-luxury-accent/15"
                      : "bg-luxury-card text-slate-400 border border-luxury-border hover:border-luxury-accent/30 hover:text-slate-200"
                  }`}
                  id={`filter-${filt.id}-btn`}
                >
                  <IconComp className="h-3.5 w-3.5" />
                  <span>{filt.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Responsive Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredProjects.map((proj) => (
            <div
              key={proj.id}
              className="bg-luxury-card border border-luxury-border rounded-2xl overflow-hidden group hover:border-luxury-accent/35 hover:-translate-y-1 transition-all duration-300 flex flex-col h-full shadow-lg"
            >
              {/* Image Container */}
              <div className="relative aspect-video overflow-hidden bg-luxury-bg">
                {/* Visual Glow overlay */}
                <div className="absolute inset-0 bg-luxury-bg/20 group-hover:bg-transparent transition-all z-10" />
                
                {/* HTML COMMENT: REPLACING THE IMAGE SOURCE URL */}
                {/* To replace the card thumbnail, drop your custom URL (e.g. from ibb.co or google drive) in the src attribute below */}
                {/* Comment reference: {proj.imagePlaceholderComment} */}
                <img
                  src={proj.imageUrl}
                  alt={proj.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />

                {/* Category Label Overlay */}
                <span className="absolute top-3 left-3 z-20 bg-luxury-bg/85 backdrop-blur-md text-slate-300 border border-luxury-border px-2.5 py-1 rounded-md text-[10px] font-mono tracking-wider uppercase font-semibold">
                  {proj.category === "paid-media" ? "Paid Campaign" : proj.category === "tracking" ? "Tracking Ops" : "CRO Funnel"}
                </span>
              </div>

              {/* Content body */}
              <div className="p-6 flex flex-col flex-1 justify-between space-y-4">
                <div className="space-y-3.5">
                  {/* HERO METRIC */}
                  <div className="text-xl sm:text-2xl font-display font-black text-luxury-accent tracking-tight leading-snug group-hover:text-blue-400 transition-colors">
                    {proj.metric}
                  </div>
                  
                  <div className="space-y-0.5">
                    <h3 className="font-display font-bold text-base text-white leading-snug">
                      {proj.title}
                    </h3>
                    <div className="text-[10px] text-slate-400 uppercase tracking-widest font-mono">
                      {proj.subtitle}
                    </div>
                  </div>

                  <p className="text-slate-400 text-xs leading-relaxed font-light">
                    {proj.description}
                  </p>
                </div>

                {/* Footer Link Button */}
                <div className="pt-4 border-t border-luxury-border flex items-center justify-between">
                  {proj.websiteLink ? (
                    /* HTML COMMENT: REPLACE THE href ATTRIBUTE BELOW WITH YOUR WEBSITE LINK */
                    <a
                      href={proj.websiteLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-slate-100 hover:text-luxury-accent text-xs font-mono transition-colors font-medium"
                      id={`project-link-${proj.id}`}
                    >
                      <Globe className="h-3.5 w-3.5 text-luxury-accent" />
                      <span>Live Website</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-slate-500 group-hover:text-luxury-accent" />
                    </a>
                  ) : proj.instagramLink ? (
                    // Instagram links
                    /* HTML COMMENT: REPLACE THE href ATTRIBUTE BELOW WITH YOUR INSTAGRAM CAMPAIGN LINK */
                    <a
                      href={proj.instagramLink} /* <-- DROP YOUR INSTAGRAM LINK HERE */
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-slate-100 hover:text-luxury-accent text-xs font-mono transition-colors"
                      id={`project-link-${proj.id}`}
                    >
                      <Instagram className="h-3.5 w-3.5 text-luxury-accent" />
                      <span>Instagram Campaign</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-slate-500 group-hover:text-luxury-accent" />
                    </a>
                  ) : (
                    // Standard Portfolio links
                    /* HTML COMMENT: REPLACE THE href ATTRIBUTE BELOW WITH YOUR CASE STUDY OR CLIENT REPORT LINK */
                    <a
                      href="#contact" /* <-- DROP YOUR CASE STUDY LINK HERE */
                      className="inline-flex items-center gap-2 text-slate-100 hover:text-luxury-accent text-xs font-mono transition-colors"
                      id={`project-link-${proj.id}`}
                    >
                      <span>Inquire Case Study</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-slate-500 group-hover:text-luxury-accent" />
                    </a>
                  )}
                  <span className="text-[10px] text-slate-600 font-mono uppercase">Verified ID: {proj.id}</span>
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA block */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-luxury-card via-luxury-card to-luxury-card border border-luxury-border rounded-2xl p-6 max-w-2xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-left">
              <h4 className="font-display font-bold text-white text-base">Looking for customized full-funnel scale reports?</h4>
              <p className="text-slate-400 text-xs mt-1">Get custom enterprise dashboards and marketing tracking schemas.</p>
            </div>
            <a
              href="#contact"
              className="bg-luxury-accent hover:bg-blue-600 text-white px-5 py-2.5 rounded-xl font-display font-semibold text-xs transition-colors shrink-0"
              id="projects-cta-btn"
            >
              Request Custom Audit
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
