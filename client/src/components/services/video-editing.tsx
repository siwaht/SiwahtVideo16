import { Scissors, Layers, Zap, Sparkles } from "lucide-react";
import { MediaPlayer } from "@/components/ui/media-player";
import { FeatureList } from "@/components/ui/feature-card";
import { StatGrid } from "@/components/ui/stat-card";
import { scrollToContact } from "@/utils/scroll";

const features = [
  { icon: Scissors, iconColor: "text-primary", bgColor: "bg-primary/10", title: "Story-First Editing", description: "We find the narrative, cut the filler, and pace the story for retention — not just a timeline of clips." },
  { icon: Zap, iconColor: "text-accent", bgColor: "bg-accent/10", title: "Short-Form Repurposing", description: "Turn one long recording into a week of Reels, Shorts, and TikToks with hooks and captions built in." },
  { icon: Layers, iconColor: "text-secondary", bgColor: "bg-secondary/10", title: "Motion, VFX & Captions", description: "Clean lower thirds, product callouts, branded captions, and effects that support the message." },
  { icon: Sparkles, iconColor: "text-orange-600", bgColor: "bg-orange-100", title: "Color & Sound Finish", description: "Matched shots, balanced skin tones, cleaned dialogue, and a final mix that feels premium." }
];

const stats = [
  { label: "Turnaround", value: "72 Hours", color: "text-orange-600" },
  { label: "Master", value: "4K HDR", color: "text-green-600" },
  { label: "Subtitles", value: "Included", color: "text-blue-600" }
];


export default function VideoEditing() {
  return (
    <section id="editing" className="section-padding bg-gradient-to-br from-slate-100 to-orange-50">
      <div className="container-custom">
        <header className="text-center mb-8 sm:mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-4 sm:mb-6">
            <span className="gradient-text">Video Editing &amp; Post-Production</span>
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-slate-600 max-w-3xl mx-auto">
            Already have footage? We turn raw recordings, webinar captures, and long-form videos into tight, on-brand content your audience actually finishes.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          <aside className="order-1">
            <div className="bg-gradient-to-br from-orange-100 to-red-200 rounded-2xl p-4 sm:p-6 shadow-xl">
              <div className="bg-white rounded-xl p-4 sm:p-6 mb-4 sm:mb-6 shadow-lg">
                <h4 className="font-semibold text-slate-900 mb-3 text-base sm:text-lg">Sample Work</h4>
                <MediaPlayer src="https://gumlet.tv/watch/695b78ac143ef68b1070a48e" title="AI Video Editor Demo" />
              </div>
              <StatGrid stats={stats} />
            </div>
          </aside>

          <div className="order-2">
            <FeatureList features={features} />
            <div className="pt-4 sm:pt-6">
              <button onClick={scrollToContact} className="w-full sm:w-auto bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white px-8 py-4 rounded-xl font-semibold transition-all shadow-lg hover:shadow-xl hover:-translate-y-1">
                Request an Edit
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
