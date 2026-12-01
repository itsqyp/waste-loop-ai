import { useState } from "react";

import TraderSidebar from "../components/trader/TraderSidebar";
import type { TraderSection } from "../components/trader/TraderSidebar";

import TraderHeader from "../components/trader/TraderHeader";
import TraderOverview from "../components/trader/TraderOverview";

import traderData from "../data/traderDashboard.json";
import IncomingLots from "../components/trader/incoming/IncomingLots";
const sectionTitles: Record<TraderSection, string> = {
  dashboard: "Dashboard",
  incoming: "Incoming Lots",
  processing: "Processing Batches",
  inventory: "Inventory & Listings",
  shipments: "Shipments",
  records: "Weight & Records",
  settings: "Settings",
};

function TraderDashboard() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const [activeSection, setActiveSection] =
    useState<TraderSection>("dashboard");

  const renderContent = () => {
    switch (activeSection) {
      case "dashboard":
        return <TraderOverview />;

      case "incoming":
        return <IncomingLots />;
      case "processing":
      case "inventory":
      case "shipments":
      case "records":
      case "settings":
        return (
          <div className="rounded-2xl border border-jet-black/10 bg-white p-8 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-dusty-olive/10 text-dusty-olive">
              <i className="ri-tools-line text-2xl" />
            </div>

            <h2 className="mt-5 text-xl font-bold text-jet-black">
              {sectionTitles[activeSection]}
            </h2>

            <p className="mt-2 max-w-lg text-sm leading-6 text-jet-black/60">
              This section is currently under development. We'll build this part
              of the trader workflow in the next stages.
            </p>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <main className="min-h-screen bg-porcelain text-jet-black">
      {/* Sidebar */}
      <TraderSidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        activeSection={activeSection}
        onNavigate={setActiveSection}
        traderName={traderData.trader.name}
        traderInitials={traderData.trader.initials}
      />

      {/* Main Content */}
      <div className="min-h-screen">
        <TraderHeader
          onMenuClick={() => setIsSidebarOpen(true)}
          traderName={traderData.trader.name}
          traderInitials={traderData.trader.initials}
          pageTitle={sectionTitles[activeSection]}
        />

        <div className="mx-auto w-full max-w-[1600px] p-5 sm:p-8 lg:p-10">
          {renderContent()}
        </div>
      </div>
    </main>
  );
}

export default TraderDashboard;
