import { useState, FormEvent } from "react";
import { Mail, MapPin, Linkedin, Github, Send, MessageSquare, Check, Sparkles, Building } from "lucide-react";

export default function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    company: "",
    monthlyBudget: "300K - 1M",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API storage / server dispatch
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1200);
  };

  return (
    <footer id="contact" className="py-24 bg-luxury-bg relative border-t border-luxury-border">
      
      {/* Decorative ambient lighting */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-96 rounded-full bg-luxury-accent/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-start">
          
          {/* Left Column: Direct Info & Social Hook */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <div className="text-xs font-mono text-luxury-accent uppercase tracking-widest mb-3">Let's Connect</div>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Ready to Scale Your Acquisition Pipelines?
              </h2>
              <p className="mt-4 text-slate-400 text-sm leading-relaxed max-w-md">
                Are your CAC targets slipping or is your pixel suffering from poor attribution accuracy? Let's trace back your funnel drop-offs and execute clean, data-driven performance sprints.
              </p>
            </div>

            {/* Direct Contact Cards */}
            <div className="space-y-4">
              
              {/* Email Card */}
              <a
                href="mailto:ashinshiju920@gmail.com"
                className="flex items-center gap-4 bg-luxury-card border border-luxury-border p-4.5 rounded-2xl hover:border-luxury-accent/35 transition-all duration-200 group"
                id="contact-email-link"
              >
                <div className="h-10 w-10 rounded-xl bg-luxury-accent/10 flex items-center justify-center border border-luxury-accent/20 text-luxury-accent shrink-0">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 font-mono uppercase block">Direct Inquiries</span>
                  <span className="text-slate-200 text-sm font-semibold group-hover:text-luxury-accent transition-colors">
                    ashinshiju920@gmail.com
                  </span>
                </div>
              </a>

              {/* Location Card */}
              <div className="flex items-center gap-4 bg-luxury-card border border-luxury-border p-4.5 rounded-2xl">
                <div className="h-10 w-10 rounded-xl bg-blue-500/10 flex items-center justify-center border border-blue-500/20 text-blue-400 shrink-0">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 font-mono uppercase block">Base Location</span>
                  <span className="text-slate-200 text-sm font-semibold">
                    Kannur, Kerala, India
                  </span>
                </div>
              </div>

            </div>

            {/* Social Connectivity */}
            <div className="space-y-4">
              <span className="text-xs font-mono text-slate-500 uppercase tracking-wider block">Find me on professional platforms</span>
              
              <div className="flex flex-wrap gap-3">
                {/* LinkedIn Icon with replacement comment */}
                {/* HTML COMMENT: REPLACE THE href ATTRIBUTE BELOW WITH YOUR LinkedIn PROFILE URL */}
                <a
                  href="https://linkedin.com/in/your-custom-linkedin-username" /* <-- DROP YOUR LINKEDIN LINK HERE */
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-luxury-card hover:bg-slate-900 text-slate-400 hover:text-white px-4 py-2.5 rounded-xl border border-luxury-border hover:border-slate-700 text-xs font-mono transition-all"
                  id="linkedin-social-btn"
                >
                  <Linkedin className="h-4 w-4 text-[#0077B5]" />
                  <span>LinkedIn</span>
                </a>

                {/* GitHub Icon with replacement comment */}
                {/* HTML COMMENT: REPLACE THE href ATTRIBUTE BELOW WITH YOUR GitHub PROFILE URL */}
                <a
                  href="https://github.com/your-custom-github-username" /* <-- DROP YOUR GITHUB LINK HERE */
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-luxury-card hover:bg-slate-900 text-slate-400 hover:text-white px-4 py-2.5 rounded-xl border border-luxury-border hover:border-slate-700 text-xs font-mono transition-all"
                  id="github-social-btn"
                >
                  <Github className="h-4 w-4 text-white" />
                  <span>GitHub</span>
                </a>

                {/* WhatsApp Direct Line for Indian consultation context */}
                {/* HTML COMMENT: REPLACE THE PHONE NUMBER VALUE BELOW WITH YOUR MOBILE WHATSAPP LINK */}
                <a
                  href="https://wa.me/910000000000?text=Hi%20Ashin,%20I'm%20interested%20in%20a%20Growth%20Audit." /* <-- DROP YOUR WHATSAPP LINK HERE */
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-luxury-card hover:bg-slate-900 text-slate-400 hover:text-luxury-accent px-4 py-2.5 rounded-xl border border-luxury-border hover:border-slate-700 text-xs font-mono transition-all"
                  id="whatsapp-social-btn"
                >
                  <MessageSquare className="h-4 w-4 text-luxury-accent" />
                  <span>WhatsApp Chat</span>
                </a>
              </div>
            </div>

            {/* Integrity footer note */}
            <div className="pt-8 border-t border-luxury-border text-xs text-slate-500 font-mono space-y-1">
              <p>© 2026 Ashin Shiju. All rights reserved.</p>
              <p>Designed for multi-channel acquisition ROI.</p>
            </div>
          </div>

          {/* Right Column: Custom Lead / Audit form */}
          <div className="lg:col-span-7">
            <div className="bg-luxury-card border border-luxury-border rounded-2xl p-6 md:p-8 relative overflow-hidden shadow-xl">
              
              {/* Success State */}
              {isSubmitted ? (
                <div className="py-12 px-4 text-center space-y-5 animate-fade-in">
                  <div className="h-14 w-14 rounded-full bg-luxury-accent/15 flex items-center justify-center border border-luxury-accent/30 text-luxury-accent mx-auto">
                    <Check className="h-7 w-7" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-display font-bold text-2xl text-white">Inquiry Received Successfully</h3>
                    <p className="text-slate-400 text-sm max-w-md mx-auto leading-relaxed">
                      Thank you, <strong className="text-white">{formState.name}</strong>! Your request for a digital funnel audit has been logged directly into Ashin's Growth queue.
                    </p>
                  </div>
                  <div className="bg-luxury-bg/60 border border-luxury-border rounded-xl p-4 max-w-sm mx-auto text-xs font-mono text-slate-400 flex items-center gap-3 justify-center">
                    <Sparkles className="h-4 w-4 text-luxury-accent shrink-0" />
                    <span>Ashin will reply to <strong className="text-luxury-accent">{formState.email}</strong> within 12 hours.</span>
                  </div>
                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormState({ name: "", email: "", company: "", monthlyBudget: "300K - 1M", message: "" });
                    }}
                    className="text-xs text-slate-500 hover:text-luxury-accent font-mono underline transition-colors"
                    id="submit-another-btn"
                  >
                    Submit another inquiry
                  </button>
                </div>
              ) : (
                // Form layout
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="border-b border-luxury-border pb-4 mb-4">
                    <h3 className="font-display font-bold text-lg text-white">Book Your Free Funnel Audit</h3>
                    <p className="text-xs text-slate-400 mt-1">Get a complete breakdown of tracking accuracy and leakages in your sales flow.</p>
                  </div>

                  {/* Name */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-slate-300 block uppercase font-medium">Your Name / Title</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g., Jane Doe"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      className="w-full bg-luxury-bg border border-luxury-border text-white font-sans text-sm rounded-xl px-4 py-3 focus:outline-none focus:border-luxury-accent focus:ring-1 focus:ring-luxury-accent transition-all placeholder:text-slate-600"
                      id="contact-form-name"
                    />
                  </div>

                  {/* Grid Email and Company */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono text-slate-300 block uppercase font-medium">Business Email</label>
                      <input
                        type="email"
                        required
                        placeholder="e.g., jane@company.com"
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        className="w-full bg-luxury-bg border border-luxury-border text-white font-sans text-sm rounded-xl px-4 py-3 focus:outline-none focus:border-luxury-accent focus:ring-1 focus:ring-luxury-accent transition-all placeholder:text-slate-600"
                        id="contact-form-email"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-mono text-slate-300 block uppercase font-medium">Company Name</label>
                      <input
                        type="text"
                        placeholder="e.g., Enterprise Inc."
                        value={formState.company}
                        onChange={(e) => setFormState({ ...formState, company: e.target.value })}
                        className="w-full bg-luxury-bg border border-luxury-border text-white font-sans text-sm rounded-xl px-4 py-3 focus:outline-none focus:border-luxury-accent focus:ring-1 focus:ring-luxury-accent transition-all placeholder:text-slate-600"
                        id="contact-form-company"
                      />
                    </div>
                  </div>

                  {/* Monthly Ad Budget Range select */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-slate-300 block uppercase font-medium">Monthly Direct Ad Spend</label>
                    <select
                      value={formState.monthlyBudget}
                      onChange={(e) => setFormState({ ...formState, monthlyBudget: e.target.value })}
                      className="w-full bg-luxury-bg border border-luxury-border text-white font-mono text-sm rounded-xl px-4 py-3 focus:outline-none focus:border-luxury-accent transition-all cursor-pointer"
                      id="contact-form-budget"
                    >
                      <option value="Under 100K">Under ₹1 Lakh</option>
                      <option value="100K - 300K">₹1 Lakh - ₹3 Lakhs</option>
                      <option value="300K - 1M">₹3 Lakhs - ₹10 Lakhs</option>
                      <option value="1M - 2.5M">₹10 Lakhs - ₹25 Lakhs</option>
                      <option value="2.5M+">₹25 Lakhs+ / Enterprise scale</option>
                    </select>
                  </div>

                  {/* Message details */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-slate-300 block uppercase font-medium">Core Performance Bottleneck</label>
                    <textarea
                      rows={3}
                      placeholder="Briefly state your primary acquisition problem (e.g., poor lead quality, bad GTM match rates, high ad fatigue)..."
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      className="w-full bg-luxury-bg border border-luxury-border text-white font-sans text-sm rounded-xl px-4 py-3 focus:outline-none focus:border-luxury-accent focus:ring-1 focus:ring-luxury-accent transition-all placeholder:text-slate-600 resize-none"
                      id="contact-form-message"
                    />
                  </div>

                  {/* Submit button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full inline-flex items-center justify-center gap-2 bg-luxury-accent hover:bg-blue-600 text-white font-display font-bold py-4 rounded-xl text-base transition-all duration-200 shadow-xl shadow-luxury-accent/10 hover:shadow-luxury-accent/20 disabled:opacity-50"
                    id="contact-form-submit-btn"
                  >
                    <span>{isSubmitting ? "LOGGING REQUEST DATA..." : "SUBMIT AUDIT APPLICATION"}</span>
                    <Send className="h-4.5 w-4.5" />
                  </button>

                  {/* Privacy note */}
                  <div className="text-[10px] text-slate-500 text-center font-mono pt-2">
                    🔒 Direct connection secure. Data is held privately and never sold.
                  </div>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </footer>
  );
}
