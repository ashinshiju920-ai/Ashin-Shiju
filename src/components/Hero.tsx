import { ArrowRight, BarChart3, TrendingUp, Cpu, Sparkles, CheckCircle, Download, ArrowUpRight } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen pt-32 pb-20 flex flex-col justify-center overflow-hidden bg-luxury-bg"
    >
      {/* Background Decorative Grid and Gradients */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#161618_1px,transparent_1px),linear-gradient(to_bottom,#161618_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)] opacity-40" />
      
      {/* Accent Radial Gradients */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-luxury-accent/15 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-96 h-96 rounded-full bg-blue-500/10 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Hero Left Content */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-8 text-left">
            {/* Profile & Status Tag */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <img 
                src="https://i.ibb.co/21kTPqXD/Whats-App-Image-2026-06-27-at-3-17-03-AM.jpg" 
                alt="Ashin Shiju" 
                className="w-16 h-16 rounded-full object-cover border-2 border-luxury-accent shadow-xl shadow-luxury-accent/20 shrink-0"
                referrerPolicy="no-referrer"
              />
              <div className="inline-flex">
                <div className="inline-flex items-center gap-2 bg-luxury-accent/10 border border-luxury-accent/20 px-3.5 py-1.5 rounded-full text-xs font-mono text-luxury-accent font-semibold tracking-wide uppercase">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-luxury-accent opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-luxury-accent"></span>
                  </span>
                  Performance Marketing & Growth Specialist
                </div>
              </div>
            </div>

            {/* Core Headline */}
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
              I Scale <span className="text-luxury-accent">Acquisition Funnels</span>, Optimize Media Spend, and Drive <span className="text-luxury-accent">Profitable ROAS</span>.
            </h1>

            {/* Subheadline */}
            <p className="text-slate-300 text-lg sm:text-xl max-w-2xl font-light leading-relaxed">
              Data-driven Growth Specialist with 3.5+ years of experience engineering technical conversion tracking (GTM, CAPI), executing rapid creative A/B testing loops, and managing full-funnel customer acquisition pipelines.
            </p>

            {/* Proof Points & Focus Icons */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2">
              <div className="flex items-center gap-2.5 text-slate-300 bg-luxury-card/60 border border-luxury-border px-4 py-2.5 rounded-xl">
                <CheckCircle className="h-4.5 w-4.5 text-luxury-accent shrink-0" />
                <span className="text-xs font-mono tracking-tight uppercase">Performance Max</span>
              </div>
              <div className="flex items-center gap-2.5 text-slate-300 bg-luxury-card/60 border border-luxury-border px-4 py-2.5 rounded-xl">
                <CheckCircle className="h-4.5 w-4.5 text-luxury-accent shrink-0" />
                <span className="text-xs font-mono tracking-tight uppercase">Conversions API</span>
              </div>
              <div className="flex items-center gap-2.5 text-slate-300 bg-luxury-card/60 border border-luxury-border px-4 py-2.5 rounded-xl col-span-2 sm:col-span-1">
                <CheckCircle className="h-4.5 w-4.5 text-luxury-accent shrink-0" />
                <span className="text-xs font-mono tracking-tight uppercase">A/B Testing & CRO</span>
              </div>
            </div>

            {/* Call to Actions */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 bg-luxury-accent hover:bg-blue-600 text-white px-8 py-4 rounded-xl font-display font-bold text-base transition-all duration-200 shadow-xl shadow-luxury-accent/15 hover:shadow-luxury-accent/25 hover:-translate-y-0.5 active:translate-y-0"
                id="hero-primary-cta"
              >
                <span>View Growth Case Studies</span>
                <ArrowRight className="h-5 w-5" />
              </a>

              <a
                href="https://drive.google.com/file/d/1zZ6ykhgcZoP_B3NeStPvcPsN5-Hu4wK3/view?usp=sharing"
                download
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-luxury-card hover:bg-slate-900 text-slate-100 hover:text-luxury-accent px-6 py-4 rounded-xl border border-luxury-border font-mono text-sm transition-all duration-200"
                id="hero-download-cv-cta"
              >
                <Download className="h-4 w-4 text-luxury-accent" />
                <span>DOWNLOAD CV</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 bg-transparent hover:text-white text-slate-400 px-4 py-4 rounded-xl font-display font-semibold text-base transition-all duration-200"
                id="hero-secondary-cta"
              >
                <span>Let's Connect</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Hero Right Visuals (Interactive Dashboard Mockup) */}
          <div className="lg:col-span-5 relative w-full flex justify-center lg:justify-end">
            <div className="relative w-full max-w-md bg-luxury-card border border-luxury-border rounded-2xl p-6 backdrop-blur-md shadow-2xl shadow-black/50 overflow-hidden">
              {/* Card top shine */}
              <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-luxury-accent/30 to-transparent" />
              
              {/* Header */}
              <div className="flex items-center justify-between border-b border-luxury-border pb-4 mb-6">
                <div className="flex items-center gap-2">
                  <div className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
                  <div className="h-2.5 w-2.5 rounded-full bg-yellow-500/80" />
                  <div className="h-2.5 w-2.5 rounded-full bg-luxury-accent" />
                  <span className="text-slate-400 text-xs font-mono ml-2">live_performance_feed.sh</span>
                </div>
                <TrendingUp className="h-4 w-4 text-luxury-accent animate-pulse" />
              </div>

              {/* Stat 1: Managed Ad Spend */}
              <div className="space-y-2 mb-6">
                <div className="flex justify-between items-end">
                  <span className="text-xs text-slate-400 font-mono">AD SPEND SCALE</span>
                  <span className="text-xs text-luxury-accent font-mono font-semibold">+184% YoY Growth</span>
                </div>
                <div className="bg-luxury-bg border border-luxury-border p-4 rounded-xl flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-lg bg-luxury-accent/10 flex items-center justify-center border border-luxury-accent/20">
                      <BarChart3 className="h-4 w-4 text-luxury-accent" />
                    </div>
                    <div>
                      <div className="text-xl font-display font-bold text-white tracking-tight">₹4.5+ Cr</div>
                      <div className="text-[10px] text-slate-400 font-mono uppercase">Direct Digital Ad Spend Managed</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Stat 2: Attribution Accuracy */}
              <div className="space-y-2 mb-6">
                <div className="flex justify-between items-end">
                  <span className="text-xs text-slate-400 font-mono">ATTRIBUTION ACCURACY</span>
                  <span className="text-xs text-blue-400 font-mono font-semibold">CAPI Configured</span>
                </div>
                <div className="bg-luxury-bg border border-luxury-border p-4 rounded-xl flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-lg bg-blue-500/10 flex items-center justify-center border border-blue-500/20">
                      <Cpu className="h-4 w-4 text-blue-400" />
                    </div>
                    <div>
                      <div className="text-xl font-display font-bold text-white tracking-tight">98.4%</div>
                      <div className="text-[10px] text-slate-400 font-mono uppercase">Pixel Match Quality Score</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Stat 3: ROAS multiplier */}
              <div className="space-y-2">
                <div className="flex justify-between items-end">
                  <span className="text-xs text-slate-400 font-mono">CAMPAIGN EFFICIENCY</span>
                  <span className="text-xs text-purple-400 font-mono font-semibold">Cohort Opt</span>
                </div>
                <div className="bg-luxury-bg border border-luxury-border p-4 rounded-xl flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-lg bg-purple-500/10 flex items-center justify-center border border-purple-500/20">
                      <Sparkles className="h-4 w-4 text-purple-400" />
                    </div>
                    <div>
                      <div className="text-xl font-display font-bold text-white tracking-tight">4.85x ROAS</div>
                      <div className="text-[10px] text-slate-400 font-mono uppercase">Peak E-commerce Campaign Return</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Micro decoration: Pulse line */}
              <div className="mt-6 pt-4 border-t border-luxury-border flex justify-between items-center text-[10px] font-mono text-slate-500">
                <span>SYSTEM: COMPILING ATTRIBUTION</span>
                <span className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-luxury-accent animate-ping" />
                  ONLINE
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* Core KPIs Banner */}
        <div className="mt-20 border-t border-luxury-border/60 pt-10">
          <div className="text-center mb-8">
            <span className="text-[10px] font-mono text-luxury-accent uppercase tracking-widest bg-luxury-accent/5 px-3 py-1 rounded-full border border-luxury-accent/15">
              Performance Architecture Core Capabilities
            </span>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-luxury-card border border-luxury-border p-6 rounded-2xl flex flex-col items-center text-center space-y-2 group hover:border-luxury-accent/40 transition-colors">
              <span className="text-3xl font-display font-black text-white tracking-tight">100% Verified</span>
              <span className="text-sm font-bold text-slate-200">Full-Funnel Tracking</span>
              <span className="text-xs text-slate-400 font-mono">Meta CAPI & GTM Architecture</span>
            </div>
            <div className="bg-luxury-card border border-luxury-border p-6 rounded-2xl flex flex-col items-center text-center space-y-2 group hover:border-luxury-accent/40 transition-colors">
              <span className="text-3xl font-display font-black text-white tracking-tight">Dynamic</span>
              <span className="text-sm font-bold text-slate-200">Rapid A/B Testing</span>
              <span className="text-xs text-slate-400 font-mono">Creative-Performance Fit Loops</span>
            </div>
            <div className="bg-luxury-card border border-luxury-border p-6 rounded-2xl flex flex-col items-center text-center space-y-2 group hover:border-luxury-accent/40 transition-colors">
              <span className="text-3xl font-display font-black text-white tracking-tight">BI Analytics</span>
              <span className="text-sm font-bold text-slate-200">Data BI Operations</span>
              <span className="text-xs text-slate-400 font-mono">Power BI / SAP Analytics</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
