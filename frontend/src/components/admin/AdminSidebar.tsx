import type { ReactNode } from "react";

export type AdminSection =
  | "overview"
  | "listing-review"
  | "organization-verification"
  | "disputes"
  | "audit";

interface AdminSidebarProps {
  isOpen: boolean;
  activeSection: AdminSection;
  onSectionChange: (section: AdminSection) => void;
  onClose: () => void;
}

interface NavigationItem {
  id: AdminSection;
  label: string;
  icon: string;
}

const navigationItems: NavigationItem[] = [
  {
    id: "overview",
    label: "Impact Overview",
    icon: "ri-dashboard-line",
  },
  {
    id: "listing-review",
    label: "Listing Review",
    icon: "ri-file-list-3-line",
  },
  {
    id: "organization-verification",
    label: "Organization Verification",
    icon: "ri-building-2-line",
  },
  {
    id: "disputes",
    label: "Disputed Shipments",
    icon: "ri-error-warning-line",
  },
  {
    id: "audit",
    label: "Transaction Audit",
    icon: "ri-shield-check-line",
  },
];

function AdminSidebar({
  isOpen,
  activeSection,
  onSectionChange,
  onClose,
}: AdminSidebarProps): ReactNode {
  return (
    <>
      {isOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-jet-black/40 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-jet-black/5 bg-white transition-transform duration-300 lg:static lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-20 items-center gap-3 border-b border-jet-black/5 px-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-dusty-olive text-white">
            <i className="ri-recycle-line text-xl" />
          </div>

          <div>
            <h1 className="text-lg font-bold text-jet-black">WasteLoopAI</h1>
            <p className="text-xs text-jet-black/45">Administration</p>
          </div>
        </div>

        <div className="px-5 py-6">
          <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-jet-black/35">
            Platform Management
          </p>

          <nav className="space-y-1">
            {navigationItems.map((item) => {
              const isActive = activeSection === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onSectionChange(item.id);
                    onClose();
                  }}
                  className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-semibold transition ${
                    isActive
                      ? "bg-dusty-olive/10 text-dusty-olive"
                      : "text-jet-black/60 hover:bg-porcelain hover:text-jet-black"
                  }`}
                >
                  <i className={`${item.icon} text-lg`} />
                  <span>{item.label}</span>

                  {isActive && (
                    <span className="ml-auto h-1.5 w-1.5 rounded-full bg-dusty-olive" />
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="mt-auto border-t border-jet-black/5 p-5">
          <div className="rounded-2xl bg-porcelain p-4">
            <div className="flex items-center gap-2 text-dusty-olive">
              <i className="ri-shield-user-line text-lg" />
              <span className="text-xs font-bold">Administrator Access</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-jet-black/50">
              Manage platform operations, verification and transaction
              integrity.
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}

export default AdminSidebar;
