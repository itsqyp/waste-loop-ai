import { useState } from "react";

import transportData from "../data/transportDashboard.json";

import TransportSidebar, {
  type TransportSection,
} from "../components/transport/TransportSidebar";

import TransportHeader from "../components/transport/TransportHeader";

const sectionTitles: Record<TransportSection, string> = {
  dashboard: "Dashboard",
  "new-shipments": "New Shipments",
  "my-shipments": "My Shipments",
  vehicles: "Vehicles",
  schedule: "Pickup Schedule",
  records: "Delivery Records",
  settings: "Settings",
};

function TransportDashboard() {
  const [activeSection, setActiveSection] =
    useState<TransportSection>("dashboard");

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const partner = transportData.transportPartner;

  const renderSection = () => {
    if (activeSection === "dashboard") {
      return (
        <div className="rounded-2xl border border-jet-black/10 bg-white p-8 shadow-sm">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-dusty-olive/10 text-dusty-olive">
            <i className="ri-dashboard-line text-2xl" />
          </div>

          <h2 className="mt-5 text-xl font-bold text-jet-black">
            Welcome to your Transport Dashboard
          </h2>

          <p className="mt-2 max-w-xl text-sm leading-6 text-jet-black/55">
            Manage incoming shipment requests, assign vehicles, organize pickup
            schedules, and track deliveries from trader warehouses to buyers.
          </p>

          <p className="mt-5 text-xs text-jet-black/40">
            Your dashboard overview will be built next.
          </p>
        </div>
      );
    }

    const descriptions: Record<
      Exclude<TransportSection, "dashboard">,
      string
    > = {
      "new-shipments":
        "Review new buyer orders and assign suitable vehicles for transportation.",
      "my-shipments":
        "Track assigned shipments, pickup progress, and delivery status.",
      vehicles:
        "Manage your fleet, vehicle capacity, drivers, and availability.",
      schedule:
        "Organize pickup slots and pickup sequences for consolidated shipments.",
      records: "Review completed deliveries and shipment history.",
      settings:
        "Manage your transport partner profile and account preferences.",
    };

    return (
      <div className="rounded-2xl border border-jet-black/10 bg-white p-8 shadow-sm">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-dusty-olive/10 text-dusty-olive">
          <i className="ri-tools-line text-2xl" />
        </div>

        <h2 className="mt-5 text-xl font-bold text-jet-black">
          {sectionTitles[activeSection]}
        </h2>

        <p className="mt-2 max-w-xl text-sm leading-6 text-jet-black/55">
          {descriptions[activeSection]}
        </p>

        <p className="mt-5 text-xs text-jet-black/40">
          This section is under development.
        </p>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-porcelain">
      <TransportSidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        activeSection={activeSection}
        onNavigate={setActiveSection}
        partnerName={partner.name}
        partnerInitials={partner.initials}
      />

      <div className="min-h-screen">
        <TransportHeader
          onMenuClick={() => setIsSidebarOpen(true)}
          partnerName={partner.name}
          partnerInitials={partner.initials}
          pageTitle={sectionTitles[activeSection]}
        />

        <main className="mx-auto w-full max-w-[1600px] p-4 sm:p-6 lg:p-8">
          {renderSection()}
        </main>
      </div>
    </div>
  );
}

export default TransportDashboard;
