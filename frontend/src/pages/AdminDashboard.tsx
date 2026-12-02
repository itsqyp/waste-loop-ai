import { useState } from "react";

import AdminSidebar, {
  type AdminSection,
} from "../components/admin/AdminSidebar";

import AdminHeader from "../components/admin/AdminHeader";
import AdminOverview from "../components/admin/AdminOverview";

import ListingReview from "../components/admin/reviews/ListingReview";
import OrganizationVerification from "../components/admin/reviews/OrganizationVerification";

function AdminDashboard() {
  const [activeSection, setActiveSection] = useState<AdminSection>("overview");

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const renderSection = () => {
    switch (activeSection) {
      case "overview":
        return <AdminOverview />;

      case "listing-review":
        return <ListingReview />;

      case "organization-verification":
        return <OrganizationVerification />;

      case "disputes":
        return (
          <section className="rounded-2xl border border-jet-black/5 bg-white p-10 text-center shadow-sm">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-50 text-amber-600">
              <i className="ri-error-warning-line text-3xl" />
            </div>

            <h3 className="mt-5 text-lg font-bold text-jet-black">
              Disputed Shipments
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-jet-black/50">
              Review shipment disputes, investigate quantity differences,
              inspect delivery evidence and manage dispute resolutions.
            </p>

            <span className="mt-5 inline-flex rounded-full bg-porcelain px-4 py-2 text-xs font-semibold text-jet-black/50">
              Coming in the next development stage
            </span>
          </section>
        );

      case "audit":
        return (
          <section className="rounded-2xl border border-jet-black/5 bg-white p-10 text-center shadow-sm">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-dusty-olive/10 text-dusty-olive">
              <i className="ri-shield-check-line text-3xl" />
            </div>

            <h3 className="mt-5 text-lg font-bold text-jet-black">
              Transaction Audit
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-jet-black/50">
              Inspect transaction records, payment summaries, shipment histories
              and platform activity.
            </p>

            <span className="mt-5 inline-flex rounded-full bg-porcelain px-4 py-2 text-xs font-semibold text-jet-black/50">
              Coming in a later development stage
            </span>
          </section>
        );

      default:
        return <AdminOverview />;
    }
  };

  return (
    <div className="flex min-h-screen bg-porcelain">
      {/* Sidebar */}
      <AdminSidebar
        isOpen={isSidebarOpen}
        activeSection={activeSection}
        onSectionChange={setActiveSection}
        onClose={() => setIsSidebarOpen(false)}
      />

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <AdminHeader
          activeSection={activeSection}
          adminName="Admin User"
          initials="AU"
          onMenuClick={() => setIsSidebarOpen(true)}
        />

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <div className="mx-auto w-full max-w-[1600px]">{renderSection()}</div>
        </main>

        <footer className="border-t border-jet-black/5 px-6 py-4">
          <p className="text-center text-[11px] text-jet-black/40">
            © 2026 WasteLoopAI. Platform Administration.
          </p>
        </footer>
      </div>
    </div>
  );
}

export default AdminDashboard;
