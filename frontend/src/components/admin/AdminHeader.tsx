import type { ReactNode } from "react";
import type { AdminSection } from "./AdminSidebar";

interface AdminHeaderProps {
  activeSection: AdminSection;
  adminName: string;
  initials: string;
  onMenuClick: () => void;
}

const sectionTitles: Record<AdminSection, string> = {
  overview: "Impact Overview",
  "listing-review": "Listing Review",
  "organization-verification": "Organization Verification",
  disputes: "Disputed Shipments",
  audit: "Transaction Audit",
};

function AdminHeader({
  activeSection,
  adminName,
  initials,
  onMenuClick,
}: AdminHeaderProps): ReactNode {
  return (
    <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-jet-black/5 bg-porcelain/90 px-5 backdrop-blur-md sm:px-8">
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={onMenuClick}
          className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-jet-black shadow-sm lg:hidden"
          aria-label="Open navigation"
        >
          <i className="ri-menu-line text-xl" />
        </button>

        <div>
          <h2 className="text-lg font-bold text-jet-black">
            {sectionTitles[activeSection]}
          </h2>
          <p className="hidden text-xs text-jet-black/45 sm:block">
            WasteLoopAI platform administration
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label="Notifications"
          className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-white text-jet-black/60 shadow-sm"
        >
          <i className="ri-notification-3-line text-lg" />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
        </button>

        <div className="hidden text-right sm:block">
          <p className="text-sm font-bold text-jet-black">{adminName}</p>
          <p className="text-[11px] text-jet-black/45">
            Platform Administrator
          </p>
        </div>

        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-dusty-olive text-sm font-bold text-white">
          {initials}
        </div>
      </div>
    </header>
  );
}

export default AdminHeader;
