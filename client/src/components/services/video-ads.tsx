import { useQuery } from "@tanstack/react-query";
import { Play, Target, Zap, Sparkles } from "lucide-react";
import { MediaPlayer } from "@/components/ui/media-player";
import { FeatureList } from "@/components/ui/feature-card";
import { StatGrid } from "@/components/ui/stat-card";
import { scrollToContact } from "@/utils/scroll";
import type { DemoVideo } from "@shared/schema";

const FALLBACK_VIDEO = "https://gumlet.tv/watch/694d0e18f1ad267a06552696";

const features = [
  { icon: Play, iconColor: "text-blue-600", bgColor: "bg-blue-100", title: "Hooks, Scripts & Storyboards", description: "We shape the angle, write the script, and storyboard the key frames before a single second is rendered." },
  { icon: Target, iconColor: "text-green-600", bgColor: "bg-green-100", title: "Made for Every Placement", description: "One idea, delivered as 9:16, 1:1, and 16:9 cutdowns with captions, safe zones, and platform-ready exports." },
  { icon: Zap, iconColor: "text-yellow-600", bgColor: "bg-yellow-100", title: "Creative Variations at Scale", description: "Multiple hooks, presenters, and CTAs so your media buyer can test what actually performs." },
  { icon: Sparkles, iconColor: "text-purple-600", bgColor: "bg-purple-100", title: "Polished in Post", description: "Clean edits, sound design, color, and motion graphics — every asset leaves the studio broadcast-ready." }
];

const stats = [
  { label: "Delivery", value: "72 Hours", color: "text-blue-600" },
  { label: "Master", value: "4K", color: "text-green-600" },
  { label: "Cutdowns", value: "3 Formats", color: "text-cyan-600" }
];

export default function VideoAds() {
  const { data: demoVideos = [] } = useQuery<DemoVideo[]>({
    queryKey: ['/api/samples/demo-videos'],
    refetchOnWindowFocus: false,
    staleTime: 5 * 60 * 1000,
  });

  const featuredVideo = demoVideos.filter(v => v.isPublished).sort((a, b) => a.orderIndex - b.orderIndex)[0];
  const videoUrl = featuredVideo?.videoUrl || FALLBACK_VIDEO;

  return (
    <section id="video-ads" className="section-padding bg-gradient-to-br from-white via-blue-50/30 to-cyan-50/50">
      <div className="container-custom">
        <header className="text-center mb-8 sm:mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-slate-900 mb-4 sm:mb-6">
            <span className="gradient-text">AI Video Ads Built to Convert</span>
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-slate-600 max-w-3xl mx-auto">
            From thumb-stopping hooks to full campaign rollouts, we produce on-brand video ads for paid social, product launches, and always-on content.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          <aside className="order-1">
            <div className="service-preview from-blue-100 via-cyan-100 to-sky-100 bg-gradient-to-br">
              <div className="glass-card p-4 sm:p-6 mb-4 sm:mb-6">
                <h4 className="font-bold text-slate-900 mb-3 sm:mb-4 text-base sm:text-lg bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">Sample Work</h4>
                <MediaPlayer src={videoUrl} poster={featuredVideo?.thumbnailUrl || undefined} title={featuredVideo?.title || "AI Video Demo"} />
              </div>
              <StatGrid stats={stats} />
            </div>
          </aside>

          <div className="order-2">
            <FeatureList features={features} />
            <div className="pt-4 sm:pt-6">
              <button onClick={scrollToContact} className="btn-primary w-full sm:w-auto">Plan Your Video Ad</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}