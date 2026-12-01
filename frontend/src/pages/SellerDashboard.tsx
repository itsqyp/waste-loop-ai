import { useState } from "react";

import SellerSidebar from "../components/seller/SellerSidebar";
import type { SellerSection } from "../components/seller/SellerSidebar";

import SellerHeader from "../components/seller/SellerHeader";
import SellerOverview from "../components/seller/SellerOverview";
import AddWasteForm from "../components/seller/AddWasteForm";

import dashboardData from "../data/sellerDashboard.json";

function SellerDashboard() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeSection, setActiveSection] =
    useState<SellerSection>("dashboard");

  const renderContent = () => {
    switch (activeSection) {
      case "dashboard":
        return <SellerOverview />;

      case "add-waste":
        return <AddWasteForm />;

      case "listings":
      case "offers":
      case "earnings":
      case "transactions":
        return (
          <div className="border border-jet-black/10 bg-white p-8">
            <h2 className="text-xl font-bold text-jet-black">Coming Soon</h2>
            <p className="mt-2 text-sm text-jet-black/60">
              This section is currently under development.
            </p>
          </div>
        );

      default:
        return <SellerOverview />;
    }
  };

  return (
    <main className="min-h-screen bg-porcelain text-jet-black">
      {/* Sidebar */}
      <SellerSidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        activeSection={activeSection}
        onNavigate={setActiveSection}
      />

      {/* Main Content */}
      <div className="min-h-screen">
        <SellerHeader
          onMenuClick={() => setIsSidebarOpen(true)}
          sellerName={dashboardData.seller.name}
        />

        <div className="mx-auto w-full max-w-[1600px] p-5 sm:p-8 lg:p-10">
          {renderContent()}
        </div>
      </div>
    </main>
  );
}

export default SellerDashboard;
