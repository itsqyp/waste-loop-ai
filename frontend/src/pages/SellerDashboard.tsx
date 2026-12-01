import { useState } from "react";

import SellerSidebar from "../components/seller/SellerSidebar";
import SellerHeader from "../components/seller/SellerHeader";
import SellerOverview from "../components/seller/SellerOverview";

import dashboardData from "../data/sellerDashboard.json";

function SellerDashboard() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <main className="min-h-screen bg-porcelain text-jet-black">
      {/* Sidebar */}
      <SellerSidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      {/* Main Content */}
      <div className="min-h-screen">
        <SellerHeader
          onMenuClick={() => setIsSidebarOpen(true)}
          sellerName={dashboardData.seller.name}
        />

        <div className="mx-auto w-full max-w-[1600px] p-5 sm:p-8 lg:p-10">
          <SellerOverview />
        </div>
      </div>
    </main>
  );
}

export default SellerDashboard;
