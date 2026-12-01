import type { Dispatch, SetStateAction } from "react";

export type TransportSection =
  | "dashboard"
  | "new-shipments"
  | "my-shipments"
  | "vehicles"
  | "schedule"
  | "records"
  | "settings";

interface TransportSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  activeSection: TransportSection;
  onNavigate: Dispatch<SetStateAction<TransportSection>>;
  partnerName: string;
  partnerInitials: string;
}

const navigationItems: {
  id: TransportSection;
  label: string;
  icon: string;
  group: string;
}[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: "ri-dashboard-line",
    group: "Overview",
  },
  {
    id: "new-shipments",
    label: "New Shipments",
    icon: "ri-inbox-archive-line",
    group: "Logistics",
  },
  {
    id: "my-shipments",
    label: "My Shipments",
    icon: "ri-truck-line",
    group: "Logistics",
  },
  {
    id: "vehicles",
    label: "Vehicles",
    icon: "ri-car-line",
    group: "Logistics",
  },
  {
    id: "schedule",
    label: "Pickup Schedule",
    icon: "ri-calendar-schedule-line",
    group: "Logistics",
  },
  {
    id: "records",
    label: "Delivery Records",
    icon: "ri-file-list-3-line",
    group: "Management",
  },
  {
    id: "settings",
    label: "Settings",
    icon: "ri-settings-3-line",
    group: "Management",
  },
];

function TransportSidebar({
  isOpen,
  onClose,
  activeSection,
  onNavigate,
  partnerName,
  partnerInitials,
}: TransportSidebarProps) {
  const handleNavigation = (section: TransportSection) => {
    onNavigate(section);
    onClose();
  };

  const groups = ["Overview", "Logistics", "Management"];

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        className={`fixed inset-0 z-40 bg-jet-black/40 backdrop-blur-[2px] transition-opacity duration-300 ${
          isOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      />

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[280px] flex-col border-r border-jet-black/10 bg-white shadow-2xl transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Brand */}
        <div className="flex items-center justify-between border-b border-jet-black/5 px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-dusty-olive text-white">
              <i className="ri-truck-line text-xl" />
            </div>

            <div>
              <h2 className="text-base font-bold tracking-tight text-jet-black">
                WasteLoop<span className="text-dusty-olive">AI</span>
              </h2>
              <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.15em] text-jet-black/40">
                Transport Portal
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close sidebar"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-jet-black/45 transition hover:bg-porcelain hover:text-jet-black"
          >
            <i className="ri-close-line text-xl" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-4 py-6">
          {groups.map((group) => {
            const items = navigationItems.filter(
              (item) => item.group === group,
            );

            return (
              <div key={group} className="mb-7">
                <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.15em] text-jet-black/35">
                  {group}
                </p>

                <div className="space-y-1">
                  {items.map((item) => {
                    const isActive = activeSection === item.id;

                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleNavigation(item.id)}
                        className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-semibold transition ${
                          isActive
                            ? "bg-dusty-olive text-white shadow-sm"
                            : "text-jet-black/60 hover:bg-porcelain hover:text-jet-black"
                        }`}
                      >
                        <i className={`${item.icon} text-lg`} />
                        <span>{item.label}</span>

                        {item.id === "new-shipments" && (
                          <span
                            className={`ml-auto rounded-full px-2 py-0.5 text-[10px] font-bold ${
                              isActive
                                ? "bg-white/20 text-white"
                                : "bg-dusty-olive/10 text-dusty-olive"
                            }`}
                          >
                            New
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </nav>

        {/* Partner Profile */}
        <div className="border-t border-jet-black/5 p-4">
          <div className="flex items-center gap-3 rounded-xl bg-porcelain/70 p-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-dusty-olive text-sm font-bold text-white">
              {partnerInitials}
            </div>

            <div className="min-w-0">
              <p className="truncate text-xs font-bold text-jet-black">
                {partnerName}
              </p>
              <p className="mt-1 text-[10px] text-jet-black/45">
                Transport Partner
              </p>
            </div>

            <i className="ri-checkbox-circle-fill ml-auto text-dusty-olive" />
          </div>
        </div>
      </aside>
    </>
  );
}

export default TransportSidebar;
