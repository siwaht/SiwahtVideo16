import Navigation from "@/components/navigation";
import Hero from "@/components/hero";
import VideoAds from "@/components/services/video-ads";
import Avatars from "@/components/services/avatars";
import VoiceSynthesis from "@/components/services/voice-synthesis";
import VideoEditing from "@/components/services/video-editing";
import PodcastProduction from "@/components/services/podcast-production";
import Contact from "@/components/contact";
import Footer from "@/components/footer";

// SEO metadata (title, description, Open Graph, JSON-LD) lives in client/index.html
// so crawlers that don't run JavaScript see the same content as users.
export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 overflow-x-hidden">
      <Navigation />
      
      <main role="main">
        <Hero />
        
        <section id="services" className="w-full" aria-label="Our AI-powered services">
          <VideoAds />
          <Avatars />
          <VoiceSynthesis />
          <VideoEditing />
          <PodcastProduction />
        </section>

        
        <Contact />
      </main>
      
      <Footer />
    </div>
  );
}
