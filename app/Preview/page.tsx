import { Dashboard } from "@/components/Dashboard";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Nav } from "@/components/Nav";
import { NewsFeed } from "@/components/NewsFeed";
import { PmtaLookup } from "@/components/PmtaLookup";
import { QuitResources } from "@/components/QuitResources";
import { Recalls } from "@/components/Recalls";
import { StateTracker } from "@/components/StateTracker";
import { TaxCalculator } from "@/components/TaxCalculator";
import { TickerStrip } from "@/components/TickerStrip";
import { TopBar } from "@/components/Topbar";

const Preview = () => {
  return (
    <div className="min-h-screen bg-background text-foreground ">
      <div className=" px-8 w-full">
        <TopBar />
        <Nav />
        <Hero />
        <TickerStrip />
        <Dashboard />
        <StateTracker />
        <PmtaLookup />
        <Recalls />
        <TaxCalculator />
        <QuitResources />
        <NewsFeed />
        <Footer />
      </div>
    </div>
  );
};

export default Preview;
