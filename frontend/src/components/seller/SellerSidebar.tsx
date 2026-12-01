export type SellerSection =
  | "dashboard"
  | "listings"
  | "add-waste"
  | "offers"
  | "earnings"
  | "transactions";

interface SellerSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  activeSection: SellerSection;
  onNavigate: (section: SellerSection) => void;
}

const navigationItems: {
  label: string;
  icon: string;
  section: SellerSection;
}[] = [
  {
    label: "Dashboard",
    icon: "ri-dashboard-line",
    section: "dashboard",
  },
  {
    label: "My Listings",
    icon: "ri-box-3-line",
    section: "listings",
  },
  {
    label: "Add Waste",
    icon: "ri-add-circle-line",
    section: "add-waste",
  },
  {
    label: "Offers",
    icon: "ri-hand-coin-line",
    section: "offers",
  },
  {
    label: "Earnings",
    icon: "ri-wallet-3-line",
    section: "earnings",
  },
  {
    label: "Transactions",
    icon: "ri-exchange-line",
    section: "transactions",
  },
];

function SellerSidebar({
  isOpen,
  onClose,
  activeSection,
  onNavigate,
}: SellerSidebarProps) {
  const handleNavigation = (section: SellerSection) => {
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
        <div className="flex h-20 items-center justify-between border-b border-white/10 px-6">
          <div className="flex items-center gap-3">
            <i className="ri-recycle-line text-3xl text-dusty-olive" />
            <span className="text-xl font-bold tracking-tight">
              WasteLoopAI
            </span>
          </div>

          <button
            onClick={onClose}
            className="text-2xl text-porcelain/60 transition-colors hover:text-white"
            aria-label="Close sidebar"
          >
            <i className="ri-close-line" />
          </button>
        </div>

        {/* Account Information */}
        <div className="mx-5 mt-6 flex items-center gap-3 border border-white/10 p-3">
          <div className="flex h-11 w-11 items-center justify-center bg-dusty-olive text-lg font-bold text-white">
            GT
          </div>

          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">
              GreenTex Industries
            </p>
            <p className="text-xs text-porcelain/50">Factory / Seller</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="mt-8 flex-1 px-5">
          <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-widest text-porcelain/40">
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
                  className={`flex w-full items-center gap-4 px-4 py-3 text-left text-sm transition-colors ${
                    isActive
                      ? "bg-dusty-olive text-white"
                      : "text-porcelain/70 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <i className={`${item.icon} text-xl`} />
                  {item.label}
                </button>
              );
            })}
          </div>
        </nav>

        {/* Bottom Navigation */}
        <div className="border-t border-white/10 p-5">
          <button
            onClick={onClose}
            className="flex w-full items-center gap-4 px-4 py-3 text-sm text-porcelain/70 transition-colors hover:bg-white/10 hover:text-white"
          >
            <i className="ri-settings-3-line text-xl" />
            Settings
          </button>

          <button
            onClick={onClose}
            className="flex w-full items-center gap-4 px-4 py-3 text-sm text-red-300 transition-colors hover:bg-white/10"
          >
            <i className="ri-logout-box-r-line text-xl" />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
}

export default SellerSidebar;
