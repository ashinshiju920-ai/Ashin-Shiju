import { useState, useEffect } from "react";
import { Calculator as CalcIcon, HelpCircle, DollarSign, TrendingUp, Percent, ArrowRight } from "lucide-react";

export default function Calculator() {
  // Input states
  const [monthlySpend, setMonthlySpend] = useState<number>(300000); // INR
  const [aov, setAov] = useState<number>(1500); // Average Order Value / Lead Value in INR
  const [currentCvr, setCurrentCvr] = useState<number>(1.2); // Current Conversion Rate %
  const [optimizedCvr, setOptimizedCvr] = useState<number>(2.1); // Optimized Conversion Rate %

  // Calculated states
  const [currentCpc, setCurrentCpc] = useState<number>(25); // Cost Per Click in INR
  
  // Results
  const [currentClicks, setCurrentClicks] = useState<number>(0);
  const [currentConversions, setCurrentConversions] = useState<number>(0);
  const [currentRevenue, setCurrentRevenue] = useState<number>(0);
  const [currentRoas, setCurrentRoas] = useState<number>(0);

  const [optimizedConversions, setOptimizedConversions] = useState<number>(0);
  const [optimizedRevenue, setOptimizedRevenue] = useState<number>(0);
  const [optimizedRoas, setOptimizedRoas] = useState<number>(0);

  const [incrementalRevenue, setIncrementalRevenue] = useState<number>(0);

  useEffect(() => {
    // Calculated standard variables
    const clicks = monthlySpend / currentCpc;
    
    // Current state calculations
    const currentConv = Math.round(clicks * (currentCvr / 100));
    const currentRev = currentConv * aov;
    const currentReturnOnAdSpend = monthlySpend > 0 ? currentRev / monthlySpend : 0;

    // Optimized calculations (with improved pixel accuracy and CRO funnel optimization)
    const optConv = Math.round(clicks * (optimizedCvr / 100));
    const optRev = optConv * aov;
    const optReturnOnAdSpend = monthlySpend > 0 ? optRev / monthlySpend : 0;

    // Incremental gains
    const incRev = optRev - currentRev;

    // Update states
    setCurrentClicks(Math.round(clicks));
    setCurrentConversions(currentConv);
    setCurrentRevenue(currentRev);
    setCurrentRoas(parseFloat(currentReturnOnAdSpend.toFixed(2)));

    setOptimizedConversions(optConv);
    setOptimizedRevenue(optRev);
    setOptimizedRoas(parseFloat(optReturnOnAdSpend.toFixed(2)));

    setIncrementalRevenue(incRev);
  }, [monthlySpend, aov, currentCvr, optimizedCvr, currentCpc]);

  return (
    <section id="calculator" className="py-24 bg-luxury-bg relative border-t border-luxury-border">
      {/* Absolute design accents */}
      <div className="absolute top-1/2 right-10 -translate-y-1/2 w-72 h-72 rounded-full bg-luxury-accent/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="text-xs font-mono text-luxury-accent uppercase tracking-widest mb-3">Interactive Marketing Math</div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            ROAS & Funnel ROI Calculator
          </h2>
          <p className="mt-4 text-slate-400 text-base">
            Growth isn't a guessing game—it's raw mathematics. Plug in your current monthly ad budget and conversion metrics below to calculate how micro-optimizations across the funnel compound into macro revenue gains.
          </p>
        </div>

        {/* Calculator Main Layout */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Controls - Left side */}
          <div className="lg:col-span-6 bg-luxury-card border border-luxury-border rounded-2xl p-6 md:p-8 space-y-6">
            <div className="flex items-center gap-3 border-b border-luxury-border pb-4">
              <div className="h-9 w-9 rounded-lg bg-luxury-accent/15 flex items-center justify-center border border-luxury-accent/20 text-luxury-accent">
                <CalcIcon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display font-bold text-lg text-white">Adjust Your Ad & Funnel Inputs</h3>
                <p className="text-xs text-slate-400">Set values that match your current performance indicators</p>
              </div>
            </div>

            {/* Input 1: Monthly Ad Spend */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <label className="text-slate-300 font-medium">Monthly Ad Spend</label>
                <span className="text-luxury-accent font-mono font-semibold">₹ {monthlySpend.toLocaleString("en-IN")}</span>
              </div>
              <input
                type="range"
                min="50000"
                max="5000000"
                step="50000"
                value={monthlySpend}
                onChange={(e) => setMonthlySpend(parseInt(e.target.value))}
                className="w-full h-1.5 bg-luxury-bg rounded-lg appearance-none cursor-pointer accent-luxury-accent"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>₹50K</span>
                <span>₹25 Lakhs</span>
                <span>₹50 Lakhs</span>
              </div>
            </div>

            {/* Input 2: Average Order Value / AOV */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <label className="text-slate-300 font-medium">Average Order Value (AOV) / Lead Value</label>
                <span className="text-luxury-accent font-mono font-semibold">₹ {aov.toLocaleString("en-IN")}</span>
              </div>
              <input
                type="range"
                min="300"
                max="15000"
                step="100"
                value={aov}
                onChange={(e) => setAov(parseInt(e.target.value))}
                className="w-full h-1.5 bg-luxury-bg rounded-lg appearance-none cursor-pointer accent-luxury-accent"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>₹300</span>
                <span>₹7.5K</span>
                <span>₹15K</span>
              </div>
            </div>

            {/* Double column inputs */}
            <div className="grid sm:grid-cols-2 gap-6">
              
              {/* Input 3: Current Conversion Rate */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <label className="text-slate-300 font-medium">Current Conv. Rate</label>
                  <span className="text-rose-400 font-mono font-semibold">{currentCvr}%</span>
                </div>
                <input
                  type="number"
                  step="0.1"
                  min="0.1"
                  max="10"
                  value={currentCvr}
                  onChange={(e) => setCurrentCvr(parseFloat(e.target.value) || 0.1)}
                  className="w-full bg-luxury-bg border border-luxury-border text-white font-mono text-sm rounded-lg px-3 py-2 focus:outline-none focus:border-luxury-accent"
                />
              </div>

              {/* Input 4: Optimized Conversion Rate */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <label className="text-slate-300 font-medium">Target Conv. Rate</label>
                  <span className="text-luxury-accent font-mono font-semibold">{optimizedCvr}%</span>
                </div>
                <input
                  type="number"
                  step="0.1"
                  min="0.1"
                  max="10"
                  value={optimizedCvr}
                  onChange={(e) => setOptimizedCvr(parseFloat(e.target.value) || 0.1)}
                  className="w-full bg-luxury-bg border border-luxury-border text-white font-mono text-sm rounded-lg px-3 py-2 focus:outline-none focus:border-luxury-accent"
                />
              </div>

            </div>

            {/* Advanced Trigger Settings Accordion Link */}
            <div className="pt-4 border-t border-luxury-border grid sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-mono text-slate-400 uppercase">Assumed Click CPC Cost</label>
                <div className="flex items-center gap-1.5 bg-luxury-bg px-3 py-1.5 border border-luxury-border rounded-lg text-xs font-mono">
                  <span className="text-slate-500">₹</span>
                  <input
                    type="number"
                    value={currentCpc}
                    onChange={(e) => setCurrentCpc(parseInt(e.target.value) || 1)}
                    className="w-full bg-transparent border-none text-white focus:outline-none"
                  />
                  <span className="text-slate-500 text-[10px]">per click</span>
                </div>
              </div>
              <div className="text-xs text-slate-400 flex items-center bg-luxury-bg/40 p-3 border border-luxury-border rounded-lg">
                <HelpCircle className="h-4 w-4 text-luxury-accent shrink-0 mr-2" />
                <span>Default traffic costs are estimated at <strong>₹{currentCpc} CPC</strong> based on regional search bids.</span>
              </div>
            </div>

          </div>

          {/* Results Display - Right side */}
          <div className="lg:col-span-6 flex flex-col h-full justify-between gap-6">
            
            {/* Main Growth Lift Banner */}
            <div className="bg-gradient-to-br from-luxury-accent/10 to-luxury-card border border-luxury-accent/30 rounded-2xl p-6 relative overflow-hidden flex flex-col justify-between shadow-lg">
              <div className="absolute top-0 right-0 p-8 opacity-10 font-display font-black text-7xl select-none text-luxury-accent">
                LIFT
              </div>

              <div>
                <span className="text-xs font-mono text-luxury-accent tracking-wider uppercase">Projected Net Monthly Revenue Gain</span>
                <div className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-white mt-1 mb-2 tracking-tight">
                  + ₹ {incrementalRevenue.toLocaleString("en-IN")}
                </div>
                <p className="text-slate-300 text-sm leading-relaxed font-light">
                  By upgrading from a <span className="text-rose-400 font-semibold">{currentCvr}%</span> conversion rate to <span className="text-luxury-accent font-semibold">{optimizedCvr}%</span> and auditing campaign target match efficiency, your business gains substantial direct monthly revenue from the <strong className="text-white">same ad spend budget</strong>.
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-luxury-accent/20 flex flex-wrap gap-4 justify-between items-center">
                <div>
                  <span className="text-[10px] text-slate-400 font-mono uppercase block">Optimized ROI Factor</span>
                  <span className="text-lg font-display font-bold text-white">
                    {((optimizedRevenue - monthlySpend) / monthlySpend * 100).toFixed(0)}% ROI
                  </span>
                </div>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 bg-luxury-accent hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-display font-semibold text-xs transition-colors"
                  id="calc-action-btn"
                >
                  <span>Book Free Audit</span>
                  <ArrowRight className="h-3 w-3" />
                </a>
              </div>
            </div>

            {/* Split Comparison Cards */}
            <div className="grid sm:grid-cols-2 gap-4">
              
              {/* Card A: Current Baseline */}
              <div className="bg-luxury-card border border-luxury-border rounded-2xl p-5 space-y-4">
                <div className="flex justify-between items-center border-b border-luxury-border pb-2">
                  <span className="text-xs font-mono text-slate-400 uppercase">Current Funnel</span>
                  <span className="h-2 w-2 rounded-full bg-rose-400" />
                </div>
                
                <div className="space-y-3">
                  <div>
                    <span className="text-[10px] text-slate-400 font-mono uppercase block">Estimated Sales</span>
                    <span className="text-xl font-display font-semibold text-slate-200">
                      {currentConversions} <span className="text-xs text-slate-500 font-mono">leads/orders</span>
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 font-mono uppercase block">Expected Revenue</span>
                    <span className="text-xl font-display font-semibold text-slate-200">
                      ₹ {currentRevenue.toLocaleString("en-IN")}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 font-mono uppercase block">Current ROAS</span>
                    <span className="text-xl font-display font-bold text-rose-400">
                      {currentRoas}x
                    </span>
                  </div>
                </div>
              </div>

              {/* Card B: Optimized with Ashin */}
              <div className="bg-luxury-card border border-luxury-border rounded-2xl p-5 space-y-4">
                <div className="flex justify-between items-center border-b border-luxury-border pb-2">
                  <span className="text-xs font-mono text-luxury-accent uppercase">Optimized Funnel</span>
                  <span className="h-2 w-2 rounded-full bg-luxury-accent" />
                </div>
                
                <div className="space-y-3">
                  <div>
                    <span className="text-[10px] text-slate-400 font-mono uppercase block">Optimized Sales</span>
                    <span className="text-xl font-display font-semibold text-white">
                      {optimizedConversions} <span className="text-xs text-luxury-accent font-mono">leads/orders</span>
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 font-mono uppercase block">Optimized Revenue</span>
                    <span className="text-xl font-display font-semibold text-white">
                      ₹ {optimizedRevenue.toLocaleString("en-IN")}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 font-mono uppercase block">Optimized ROAS</span>
                    <span className="text-xl font-display font-bold text-luxury-accent">
                      {optimizedRoas}x
                    </span>
                  </div>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
