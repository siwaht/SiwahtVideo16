import { Video, UserCircle, Mic, Play } from "lucide-react";

export default function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToServices = () => {
    const element = document.getElementById("services");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      className="pt-24 sm:pt-28 md:pt-36 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 min-h-[100dvh] flex items-center relative overflow-hidden hero-section"
      aria-label="Hero section"
    >
      {/* Enhanced Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-accent/5" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />

      {/* Floating background elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full blur-xl animate-float" />
      <div className="absolute top-40 right-20 w-24 h-24 bg-gradient-to-br from-purple-400/20 to-pink-400/20 rounded-full blur-xl animate-float" style={{ animationDelay: '2s' }} />
      <div className="absolute bottom-40 left-20 w-20 h-20 bg-gradient-to-br from-cyan-400/20 to-blue-400/20 rounded-full blur-xl animate-float" style={{ animationDelay: '4s' }} />

      <div className="container-custom relative z-10 hero-content">
        <div className="text-center animate-fade-in">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200/70 bg-white/70 px-4 py-1.5 text-xs sm:text-sm font-medium text-slate-600 shadow-sm backdrop-blur mb-6">
            <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
            AI-powered creative studio · Human-directed
          </div>
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold text-slate-900 mb-6 sm:mb-8 leading-tight tracking-tight">
            Your Brand, Brought to Life with{" "}
            <span className="gradient-text block sm:inline">
              AI Video &amp; Voice
            </span>
          </h1>
          <p className="text-lg sm:text-xl lg:text-2xl text-slate-600 mb-8 sm:mb-10 max-w-4xl mx-auto leading-relaxed font-light">
            Siwaht is a full-service AI creative agency. We concept, produce, and localize video ads, digital presenters, and voice content — with human creative direction at every step.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center mb-8 sm:mb-12">
            <button
              onClick={scrollToContact}
              className="btn-primary w-full sm:w-auto text-base sm:text-lg px-8 sm:px-10 py-4 sm:py-5 min-w-[200px] shadow-xl hover:shadow-2xl transition-all duration-300"
              data-testid="hero-start-creating"
              aria-label="Start your project with Siwaht"
            >
              Start Project
            </button>
            <button
              onClick={scrollToServices}
              className="w-full sm:w-auto glass-card border-2 border-white/40 text-slate-700 px-8 sm:px-10 py-4 sm:py-5 rounded-xl text-base sm:text-lg font-semibold hover:border-blue-400 hover:text-blue-600 hover:bg-blue-50/50 transition-all duration-300 flex items-center justify-center gap-3 min-w-[200px] hover-lift"
              data-testid="hero-watch-demo"
              aria-label="Explore our AI services"
            >
              <Play className="h-5 w-5" />
              Explore Services
            </button>
          </div>

          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-slate-500" aria-label="Service highlights">
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-500" aria-hidden="true" />
              4K masters
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-purple-500" aria-hidden="true" />
              72-hour turnarounds
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
              80+ languages
            </li>
          </ul>
        </div>

        <div className="mt-12 sm:mt-20 lg:mt-24 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 lg:gap-12 animate-slide-up">
          <article className="feature-card hover-lift group relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-purple-500/5 opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
            <div className="relative z-10">
              <div className="feature-icon bg-gradient-to-br from-blue-100 to-blue-200 icon-gradient mb-6 rounded-2xl flex items-center justify-center group-hover:rotate-6 group-hover:scale-110 transition-all duration-500 shadow-lg group-hover:shadow-xl">
                <Video className="text-blue-600 h-8 w-8" aria-hidden="true" />
              </div>
              <h3 className="text-xl lg:text-2xl font-bold text-slate-900 mb-4 text-shadow group-hover:text-blue-600 transition-colors duration-300 leading-tight">Short-Form Video Ads</h3>
              <p className="text-slate-600 text-base lg:text-lg leading-relaxed">Platform-ready ads for TikTok, Reels, Shorts, and paid social — built around a strong hook, a clear message, and a reason to act.</p>
              <div className="mt-4 h-1 w-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full opacity-0 group-hover:opacity-100 group-hover:w-20 transition-all duration-500"></div>
            </div>
          </article>

          <article className="feature-card hover-lift group relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-transparent to-pink-500/5 opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
            <div className="relative z-10">
              <div className="feature-icon bg-gradient-to-br from-purple-100 to-purple-200 icon-gradient mb-6 rounded-2xl flex items-center justify-center group-hover:rotate-6 group-hover:scale-110 transition-all duration-500 shadow-lg group-hover:shadow-xl">
                <UserCircle className="text-purple-600 h-8 w-8" aria-hidden="true" />
              </div>
              <h3 className="text-xl lg:text-2xl font-bold text-slate-900 mb-4 text-shadow group-hover:text-purple-600 transition-colors duration-300 leading-tight">Digital Twins &amp; Presenters</h3>
              <p className="text-slate-600 text-base lg:text-lg leading-relaxed">A consistent on-camera spokesperson for explainers, onboarding, and sales — without booking a studio or re-shooting every update.</p>
              <div className="mt-4 h-1 w-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full opacity-0 group-hover:opacity-100 group-hover:w-20 transition-all duration-500"></div>
            </div>
          </article>

          <article className="feature-card hover-lift group relative overflow-hidden sm:col-span-2 md:col-span-1">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 via-transparent to-teal-500/5 opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
            <div className="relative z-10">
              <div className="feature-icon bg-gradient-to-br from-emerald-100 to-emerald-200 icon-gradient mb-6 rounded-2xl flex items-center justify-center group-hover:rotate-6 group-hover:scale-110 transition-all duration-500 shadow-lg group-hover:shadow-xl">
                <Mic className="text-emerald-600 h-8 w-8" aria-hidden="true" />
              </div>
              <h3 className="text-xl lg:text-2xl font-bold text-slate-900 mb-4 text-shadow group-hover:text-emerald-600 transition-colors duration-300 leading-tight">Voice, Dubbing &amp; Sound</h3>
              <p className="text-slate-600 text-base lg:text-lg leading-relaxed">Natural voiceovers, multilingual dubbing, and clean audio post — so every version sounds native to its market.</p>
              <div className="mt-4 h-1 w-12 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full opacity-0 group-hover:opacity-100 group-hover:w-20 transition-all duration-500"></div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
