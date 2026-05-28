import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { HowItWorks } from "@/components/how-it-works";
import { LiveActivityFeed } from "@/components/live-activity-feed";
import { LiveDraws } from "@/components/live-draws";
import { Navbar } from "@/components/navbar";
import { Winners } from "@/components/winners";
import { getActiveDraws } from "@/lib/draws";

export const dynamic = "force-dynamic";

export default async function Home() {
  const draws = await getActiveDraws();
  const featuredDraw = draws[0];

  return (
    <main className="min-h-screen overflow-hidden bg-radial-grid">
      <Navbar />
      <Hero featuredDraw={featuredDraw} />
      <LiveActivityFeed />
      <LiveDraws draws={draws} />
      <HowItWorks />
      <Winners />
      <Footer />
    </main>
  );
}
