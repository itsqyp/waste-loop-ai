import type { ReactNode } from "react";

export type TraderSection =
  | "dashboard"
  | "incoming"
  | "processing"
  | "inventory"
  | "shipments"
  | "records"
  | "settings";

interface TraderSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  activeSection: TraderSection;
  onNavigate: (section: TraderSection) => void;
  traderName: string;
  traderInitials: string;
}

interface NavigationItem {
  id: TraderSection;
  label: string;
  icon: string;
}

const mainNavigation: NavigationItem[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: "ri-dashboard-3-line",
  },
  {
    id: "incoming",
    label: "Incoming Lots",
    icon: "ri-inbox-archive-line",
  },
  {
    id: "processing",
    label: "Processing Batches",
    icon: "ri-settings-3-line",
  },
  {
    id: "inventory",
    label: "Inventory & Listings",
    icon: "ri-stack-line",
  },
  {
    id: "shipments",
    label: "Shipments",
    icon: "ri-truck-line",
  },
  {
    id: "records",
    label: "Weight & Records",
    icon: "ri-file-list-3-line",
  },
];

function TraderSidebar({
  isOpen,
  onClose,
  activeSection,
  onNavigate,
  traderName,
  traderInitials,
}: TraderSidebarProps) {
  const handleNavigation = (section: TraderSection) => {
    onNavigate(section);
    onClose();
  };

  const renderNavigationItem = (item: NavigationItem): ReactNode => {
    const isActive = activeSection === item.id;

    return (
      <button
        key={item.id}
        type="button"
        onClick={() => handleNavigation(item.id)}
        className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium transition ${
          isActive
            ? "bg-dusty-olive text-white shadow-sm"
            : "text-white/65 hover:bg-white/10 hover:text-white"
        }`}
      >
        <i className={`${item.icon} text-lg`} />
        <span>{item.label}</span>

        {isActive && <i className="ri-arrow-right-s-line ml-auto text-lg" />}
      </button>
    );
  };

  return (
    <>
      {/* Overlay */}
      <div
        onClick={onClose}
        className={`fixed inset-0 z-40 bg-jet-black/50 transition-opacity duration-300 ${
          isOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
        aria-hidden="true"
      />

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[280px] flex-col bg-jet-black text-white shadow-2xl transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        aria-label="Trader navigation"
      >
        {/* Brand */}
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-dusty-olive text-white">
              <i className="ri-recycle-line text-2xl" />
            </div>

            <div>
              <h2 className="text-lg font-bold tracking-tight">WasteLoopAI</h2>
              <p className="text-[11px] text-white/45">Trader Portal</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-white/50 transition hover:bg-white/10 hover:text-white"
            aria-label="Close navigation"
          >
            <i className="ri-close-line text-xl" />
          </button>
        </div>

        {/* Trader Profile */}
        <div className="border-b border-white/10 px-5 py-5">
          <div className="flex items-center gap-3 rounded-xl bg-white/5 p-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-dusty-olive text-sm font-bold text-white">
              {traderInitials}
            </div>

            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-white">
                {traderName}
              </p>
              <p className="mt-0.5 text-xs text-white/45">Waste Handler</p>
            </div>
          </div>
        </div>

        {/* Main Navigation */}
        <div className="flex-1 overflow-y-auto px-4 py-6">
          <p className="mb-3 px-4 text-[10px] font-bold uppercase tracking-[0.16em] text-white/35">
            Operations
          </p>

          <nav className="space-y-1">
            {mainNavigation.map(renderNavigationItem)}
          </nav>
        </div>

        {/* Bottom Navigation */}
        <div className="space-y-1 border-t border-white/10 px-4 py-5">
          <button
            type="button"
            onClick={() => handleNavigation("settings")}
            className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium transition ${
              activeSection === "settings"
                ? "bg-dusty-olive text-white"
                : "text-white/65 hover:bg-white/10 hover:text-white"
            }`}
          >
            <i className="ri-settings-4-line text-lg" />
            Settings
          </button>

          <button
            type="button"
            onClick={() => {
              onClose();
            }}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium text-white/65 transition hover:bg-white/10 hover:text-white"
          >
            <i className="ri-logout-box-r-line text-lg" />
            Logout
          </button>

          <p className="px-4 pt-3 text-[10px] text-white/30">
            WasteLoopAI · Trader Workspace
          </p>
        </div>
      </aside>
    </>
  );
}

export default TraderSidebar;
