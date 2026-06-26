import { useState } from "react";
import { Megaphone, Activity, Compass, Database, Terminal, ShieldAlert, CheckCircle2, ChevronRight, Play } from "lucide-react";

interface TrackEvent {
  platform: "GTM" | "Meta Pixel" | "Conversions API (CAPI)" | "GA4";
  message: string;
  type: "success" | "info" | "warning";
  timestamp: string;
}

export default function Expertise() {
  const [diagnosticAction, setDiagnosticAction] = useState<string | null>(null);
  const [logs, setLogs] = useState<TrackEvent[]>([]);

  const runDiagnostic = (action: string) => {
    setDiagnosticAction(action);
    setLogs([]); // clear logs

    const now = () => new Date().toLocaleTimeString();

    let sequence: { delay: number; log: TrackEvent }[] = [];

    if (action === "cta") {
      sequence = [
        {
          delay: 100,
          log: {
            platform: "GTM",
            message: "Trigger fired: element_click (selector: '#hero-primary-cta')",
            type: "info",
            timestamp: now(),
          },
        },
        {
          delay: 400,
          log: {
            platform: "Meta Pixel",
            message: "Browser Event queued: 'InitiateCheckout' [Match Score: 85%]",
            type: "info",
            timestamp: now(),
          },
        },
        {
          delay: 800,
          log: {
            platform: "GA4",
            message: "Event transmitted: 'begin_checkout' { value: 0.00, currency: 'INR' }",
            type: "success",
            timestamp: now(),
          },
        },
        {
          delay: 1200,
          log: {
            platform: "Conversions API (CAPI)",
            message: "Server Event payload sent with dedup ID: 'checkout_a6b29d8'",
            type: "success",
            timestamp: now(),
          },
        },
        {
          delay: 1600,
          log: {
            platform: "Meta Pixel",
            message: "Event deduplicated automatically via Server event_id validation",
            type: "success",
            timestamp: now(),
          },
        },
      ];
    } else if (action === "lead") {
      sequence = [
        {
          delay: 100,
          log: {
            platform: "GTM",
            message: "Trigger fired: form_submission (id: '#audit-request-form')",
            type: "info",
            timestamp: now(),
          },
        },
        {
          delay: 500,
          log: {
            platform: "Meta Pixel",
            message: "Browser Event fired: 'Lead' [Advanced Matching parameters hashed securely (SHA-256)]",
            type: "success",
            timestamp: now(),
          },
        },
        {
          delay: 900,
          log: {
            platform: "Conversions API (CAPI)",
            message: "Server Event dispatched: 'Lead' (ID: 'lead_form_873c9f2')",
            type: "info",
            timestamp: now(),
          },
        },
        {
          delay: 1300,
          log: {
            platform: "GA4",
            message: "Dispatched: 'generate_lead' { lead_type: 'free_funnel_audit' }",
            type: "success",
            timestamp: now(),
          },
        },
        {
          delay: 1700,
          log: {
            platform: "Conversions API (CAPI)",
            message: "Matched server-to-browser signals. Consolidated conversion recorded.",
            type: "success",
            timestamp: now(),
          },
        },
      ];
    } else if (action === "purchase") {
      sequence = [
        {
          delay: 100,
          log: {
            platform: "GTM",
            message: "Custom event trigger detected: 'dl_purchase_received'",
            type: "info",
            timestamp: now(),
          },
        },
        {
          delay: 400,
          log: {
            platform: "GA4",
            message: "E-commerce Event dispatched: 'purchase' { transaction_id: 'TXN-9081', value: 28000.00, items: 1 }",
            type: "success",
            timestamp: now(),
          },
        },
        {
          delay: 800,
          log: {
            platform: "Meta Pixel",
            message: "Browser Payload error blocked: browser ad-blocker detected!",
            type: "warning",
            timestamp: now(),
          },
        },
        {
          delay: 1200,
          log: {
            platform: "Conversions API (CAPI)",
            message: "Server-side bypass: Dispatching 'Purchase' via Node server directly [100% Attribution Coverage guaranteed]",
            type: "success",
            timestamp: now(),
          },
        },
        {
          delay: 1600,
          log: {
            platform: "Conversions API (CAPI)",
            message: "Transaction 'TXN-9081' reconciled in Meta Ads Dashboard. ROAS calculated successfully.",
            type: "success",
            timestamp: now(),
          },
        },
      ];
    }

    // trigger staggered logs
    sequence.forEach((step) => {
      setTimeout(() => {
        setLogs((prev) => [...prev, step.log]);
      }, step.delay);
    });
  };

  const expertiseSections = [
    {
      title: "Paid Media",
      icon: Megaphone,
      colorClass: "text-luxury-accent bg-luxury-accent/10 border-luxury-accent/20",
      skills: ["Meta Ads", "Google Search", "Performance Max", "YouTube Ads"],
      description: "Driving hyper-efficient customer acquisition campaigns at scale. Expert in campaign setup, bid strategies, and dynamic creative testing to maximize conversion returns.",
    },
    {
      title: "Tracking & Analytics",
      icon: Activity,
      colorClass: "text-blue-400 bg-blue-500/10 border-blue-500/20",
      skills: ["Meta Pixel", "Conversions API", "GTM", "GA4", "Advanced Attribution"],
      description: "Ensuring 100% data fidelity in a privacy-first world. Deploys advanced server-side GTM configurations and Meta Conversions API (CAPI) to eliminate data gaps.",
    },
    {
      title: "Funnel Optimization",
      icon: Compass,
      colorClass: "text-violet-400 bg-violet-500/10 border-violet-500/20",
      skills: ["CRO", "A/B Testing", "Lead Gen", "User Journey Mapping"],
      description: "Optimizing the path from click to conversion. Diagnoses bounce rates and drops to turn organic/paid landing page traffic into active, transacting customers.",
    },
    {
      title: "Data BI & Ops",
      icon: Database,
      colorClass: "text-indigo-400 bg-indigo-500/10 border-indigo-500/20",
      skills: ["Power BI", "Cohort Analysis", "Advanced Excel", "SAP ERP"],
      description: "Extracting actionable insights from core databases. Connects media performance metrics with backend ERP systems to establish a single truth for profitability.",
    },
  ];

  return (
    <section id="expertise" className="py-24 bg-luxury-bg relative border-y border-luxury-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="text-xs font-mono text-luxury-accent uppercase tracking-widest mb-3">Core Pillars of Growth</div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Advanced Skill Stack & Architectural Expertise
          </h2>
          <p className="mt-4 text-slate-400 text-base">
            Modern marketing requires a rare synergy of creative experimentation, meticulous data measurement, and robust software operations. This full-funnel expertise maps direct performance to enterprise growth.
          </p>
        </div>

        {/* Expertise Cards Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-20">
          {expertiseSections.map((sect) => {
            const IconComponent = sect.icon;
            return (
              <div
                key={sect.title}
                className="bg-luxury-card border border-luxury-border rounded-2xl p-6 hover:border-luxury-accent/35 transition-all duration-300 group flex flex-col justify-between"
              >
                <div>
                  {/* Card Header */}
                  <div className="flex items-center gap-4 mb-4">
                    <div className={`h-11 w-11 rounded-xl flex items-center justify-center border ${sect.colorClass}`}>
                      <IconComponent className="h-5 w-5" />
                    </div>
                    <h3 className="font-display font-bold text-lg text-white group-hover:text-luxury-accent transition-colors">
                      {sect.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-slate-400 text-sm leading-relaxed mb-6">
                    {sect.description}
                  </p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 pt-4 border-t border-luxury-border">
                  {sect.skills.map((skill) => (
                    <span
                      key={skill}
                      className="bg-luxury-bg text-slate-300 border border-luxury-border px-2.5 py-1 rounded-md text-xs font-mono font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* GTM / Tracking Interactive Diagnostic Demo */}
        <div className="bg-luxury-card border border-luxury-border rounded-2xl overflow-hidden shadow-2xl">
          <div className="p-6 md:p-8 grid lg:grid-cols-12 gap-8 items-center">
            
            {/* Interactive controls */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <div className="inline-flex items-center gap-2 text-luxury-accent text-xs font-mono uppercase bg-luxury-accent/10 border border-luxury-accent/20 px-3 py-1 rounded-full mb-3">
                  <Terminal className="h-3.5 w-3.5" />
                  Technical Sandbox
                </div>
                <h3 className="font-display font-bold text-xl text-white">
                  Advanced Tracking & Conversions API (CAPI) Diagnostic
                </h3>
                <p className="text-slate-400 text-sm mt-2 leading-relaxed">
                  In a world of strict ad-blockers and cookie constraints, standard tracking loses up to 30% of conversions. Test my advanced server-side GTM setup by initiating actions below and watch real-time dispatch logs.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col gap-3">
                <button
                  onClick={() => runDiagnostic("cta")}
                  className={`flex items-center justify-between text-left px-4 py-3 rounded-xl border text-xs font-mono transition-all ${
                    diagnosticAction === "cta"
                      ? "bg-luxury-bg border-luxury-accent text-luxury-accent shadow-md shadow-luxury-accent/5"
                      : "bg-luxury-bg/40 border-luxury-border text-slate-300 hover:border-luxury-accent/30"
                  }`}
                  id="diag-cta-btn"
                >
                  <span className="flex items-center gap-2.5">
                    <span className="h-2 w-2 rounded-full bg-blue-400 animate-pulse" />
                    1. Simulate Link Click Event (InitiateCheckout)
                  </span>
                  <Play className="h-3 w-3" />
                </button>

                <button
                  onClick={() => runDiagnostic("lead")}
                  className={`flex items-center justify-between text-left px-4 py-3 rounded-xl border text-xs font-mono transition-all ${
                    diagnosticAction === "lead"
                      ? "bg-luxury-bg border-luxury-accent text-luxury-accent shadow-md shadow-luxury-accent/5"
                      : "bg-luxury-bg/40 border-luxury-border text-slate-300 hover:border-luxury-accent/30"
                  }`}
                  id="diag-lead-btn"
                >
                  <span className="flex items-center gap-2.5">
                    <span className="h-2 w-2 rounded-full bg-luxury-accent animate-pulse" />
                    2. Simulate Form Lead Submission (Lead Event)
                  </span>
                  <Play className="h-3 w-3" />
                </button>

                <button
                  onClick={() => runDiagnostic("purchase")}
                  className={`flex items-center justify-between text-left px-4 py-3 rounded-xl border text-xs font-mono transition-all ${
                    diagnosticAction === "purchase"
                      ? "bg-luxury-bg border-luxury-accent text-luxury-accent shadow-md shadow-luxury-accent/5"
                      : "bg-luxury-bg/40 border-luxury-border text-slate-300 hover:border-luxury-accent/30"
                  }`}
                  id="diag-purchase-btn"
                >
                  <span className="flex items-center gap-2.5">
                    <span className="h-2 w-2 rounded-full bg-amber-400 animate-pulse" />
                    3. Simulate E-comm Ad-Blocked Purchase (Purchase Event)
                  </span>
                  <Play className="h-3 w-3" />
                </button>
              </div>
            </div>

            {/* Diagnostic Log Output */}
            <div className="lg:col-span-7 flex flex-col h-[280px] bg-luxury-bg border border-luxury-border rounded-xl overflow-hidden font-mono">
              {/* Header bar */}
              <div className="bg-luxury-card px-4 py-2 flex items-center justify-between border-b border-luxury-border">
                <span className="text-xs text-slate-400 flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-luxury-accent animate-ping" />
                  Active Listener: GTM Server Container
                </span>
                <span className="text-[10px] text-slate-500">v1.2.4-stable</span>
              </div>

              {/* Logs terminal area */}
              <div className="flex-1 p-4 overflow-y-auto space-y-2 text-xs scrollbar-thin">
                {logs.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center text-slate-500 space-y-2 font-mono">
                    <Terminal className="h-8 w-8 text-slate-600" />
                    <p>CONTAINER IDLE.</p>
                    <p className="text-[10px]">Select a simulation action on the left to fire tracking queries.</p>
                  </div>
                ) : (
                  logs.map((log, index) => (
                    <div
                      key={index}
                      className="border-b border-luxury-border pb-2 animate-fade-in flex items-start gap-2"
                    >
                      <span className="text-slate-500 shrink-0 select-none">[{log.timestamp}]</span>
                      <div className="flex-1">
                        <span
                          className={`font-semibold mr-1.5 px-1.5 py-0.5 rounded text-[10px] tracking-wide inline-block uppercase ${
                            log.platform === "GTM"
                              ? "bg-blue-500/15 text-blue-400 border border-blue-500/20"
                              : log.platform === "Meta Pixel"
                              ? "bg-purple-500/15 text-purple-400 border border-purple-500/20"
                              : log.platform === "GA4"
                              ? "bg-amber-500/15 text-amber-400 border border-amber-500/20"
                              : "bg-luxury-accent/15 text-luxury-accent border border-luxury-accent/20"
                          }`}
                        >
                          {log.platform}
                        </span>
                        <span
                          className={`text-slate-200 leading-relaxed ${
                            log.type === "warning"
                              ? "text-rose-400 font-semibold"
                              : log.type === "info"
                              ? "text-blue-300"
                              : "text-emerald-300"
                          }`}
                        >
                          {log.message}
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
