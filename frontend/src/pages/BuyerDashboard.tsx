import { useState } from "react";

import BuyerSidebar from "../components/buyer/BuyerSidebar";
import type { BuyerSection } from "../components/buyer/BuyerSidebar";

import BuyerHeader from "../components/buyer/BuyerHeader";
import BuyerOverview from "../components/buyer/BuyerOverview";

import buyerData from "../data/buyerDashboard.json";
import Marketplace from "../components/buyer/marketplace/Marketplace";
const sectionTitles: Record<BuyerSection, string> = {
  dashboard: "Dashboard",
  marketplace: "Marketplace",
  offers: "My Offers",
  purchases: "Purchase History",
  saved: "Saved Listings",
  settings: "Settings",
};

function BuyerDashboard() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const [activeSection, setActiveSection] = useState<BuyerSection>("dashboard");

  const renderContent = () => {
    switch (activeSection) {
      case "dashboard":
        return (
          <BuyerOverview
            onBrowseMarketplace={() => setActiveSection("marketplace")}
          />
        );

      case "marketplace":
        return <Marketplace />;
      case "offers":
      case "purchases":
      case "saved":
      case "settings":
        return (
          <div className="rounded-2xl border border-jet-black/10 bg-white p-8 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-dusty-olive/10 text-dusty-olive">
              <i className="ri-tools-line text-2xl" />
            </div>

            <h2 className="mt-5 text-xl font-bold text-jet-black">
              {sectionTitles[activeSection]}
            </h2>

            <p className="mt-2 text-sm text-jet-black/60">
              This section is currently under development. We'll build it in the
              next stages.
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
      <BuyerSidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        activeSection={activeSection}
        onNavigate={setActiveSection}
        buyerName={buyerData.buyer.name}
        buyerInitials={buyerData.buyer.initials}
      />

      {/* Main Content */}
      <div className="min-h-screen">
        <BuyerHeader
          onMenuClick={() => setIsSidebarOpen(true)}
          buyerName={buyerData.buyer.name}
          buyerInitials={buyerData.buyer.initials}
          pageTitle={sectionTitles[activeSection]}
        />

        <div className="mx-auto w-full max-w-[1600px] p-5 sm:p-8 lg:p-10">
          {renderContent()}
        </div>
      </div>
    </main>
  );
}

export default BuyerDashboard;
