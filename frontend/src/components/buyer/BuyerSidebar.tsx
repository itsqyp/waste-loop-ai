export type BuyerSection =
  | "dashboard"
  | "marketplace"
  | "offers"
  | "purchases"
  | "saved"
  | "settings";

interface BuyerSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  activeSection: BuyerSection;
  onNavigate: (section: BuyerSection) => void;
  buyerName: string;
  buyerInitials: string;
}

const navigationItems: {
  label: string;
  icon: string;
  section: BuyerSection;
}[] = [
  {
    label: "Dashboard",
    icon: "ri-dashboard-line",
    section: "dashboard",
  },
  {
    label: "Marketplace",
    icon: "ri-store-2-line",
    section: "marketplace",
  },
  {
    label: "My Offers",
    icon: "ri-hand-coin-line",
    section: "offers",
  },
  {
    label: "Purchase History",
    icon: "ri-shopping-bag-3-line",
    section: "purchases",
  },
  {
    label: "Saved Listings",
    icon: "ri-bookmark-line",
    section: "saved",
  },
];

function BuyerSidebar({
  isOpen,
  onClose,
  activeSection,
  onNavigate,
  buyerName,
  buyerInitials,
}: BuyerSidebarProps) {
  const handleNavigation = (section: BuyerSection) => {
    onNavigate(section);
    onClose();
  };

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        className={`fixed inset-0 z-40 bg-jet-black/50 transition-opacity duration-300 ${
          isOpen ? "visible opacity-100" : "invisible opacity-0"
        }`}
      />

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 z-50 flex h-screen w-[280px] flex-col bg-jet-black text-porcelain shadow-2xl transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 border-b border-white/10 px-6 py-6">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-dusty-olive text-white">
            <i className="ri-recycle-line text-2xl" />
          </div>

          <div>
            <h2 className="text-lg font-bold tracking-wide">WasteLoopAI</h2>
            <p className="text-xs text-porcelain/50">Buyer Portal</p>
          </div>
        </div>

        {/* Buyer Account */}
        <div className="mx-5 mt-6 flex items-center gap-3 rounded-xl bg-white/5 p-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-dusty-olive font-bold text-white">
            {buyerInitials}
          </div>

          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-white">
              {buyerName}
            </p>
            <p className="mt-1 text-xs text-porcelain/50">Recycler / Buyer</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="mt-8 flex-1 px-5">
          <p className="mb-4 px-4 text-[10px] font-bold uppercase tracking-[0.2em] text-porcelain/40">
            Workspace
          </p>

          <div className="space-y-2">
            {navigationItems.map((item) => {
              const isActive = activeSection === item.section;

              return (
                <button
                  key={item.section}
                  onClick={() => handleNavigation(item.section)}
                  aria-current={isActive ? "page" : undefined}
                  className={`flex w-full items-center gap-4 rounded-xl px-4 py-3 text-left text-sm transition-colors ${
                    isActive
                      ? "bg-dusty-olive text-white"
                      : "text-porcelain/70 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <i className={`${item.icon} text-xl`} />
                  <span>{item.label}</span>

                  {isActive && (
                    <i className="ri-arrow-right-s-line ml-auto text-lg" />
                  )}
                </button>
              );
            })}
          </div>
        </nav>

        {/* Bottom Navigation */}
        <div className="space-y-2 border-t border-white/10 px-5 py-5">
          <button
            onClick={() => handleNavigation("settings")}
            aria-current={activeSection === "settings" ? "page" : undefined}
            className={`flex w-full items-center gap-4 rounded-xl px-4 py-3 text-left text-sm transition-colors ${
              activeSection === "settings"
                ? "bg-dusty-olive text-white"
                : "text-porcelain/70 hover:bg-white/10 hover:text-white"
            }`}
          >
            <i className="ri-settings-3-line text-xl" />
            <span>Settings</span>
          </button>

          <button
            onClick={() => {
              onClose();
              // Logout functionality will be connected later.
            }}
            className="flex w-full items-center gap-4 rounded-xl px-4 py-3 text-left text-sm text-red-300 transition-colors hover:bg-red-500/10 hover:text-red-200"
          >
            <i className="ri-logout-box-r-line text-xl" />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}

export default BuyerSidebar;
