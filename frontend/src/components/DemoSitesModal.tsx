import { useState } from "react";
import { Link } from "react-router-dom";

const demoSites = [
  {
    title: "Factory / Seller",
    description: "Upload and manage waste materials.",
    path: "/seller",
    icon: "ri-building-2-line",
  },
  {
    title: "Recycler / Buyer",
    description: "Explore available recycled materials.",
    path: "/buyer",
    icon: "ri-recycle-line",
  },
  {
    title: "Waste Trader",
    description: "Manage incoming lots and processing.",
    path: "/trader",
    icon: "ri-exchange-box-line",
  },
  {
    title: "Transport Partner",
    description: "Manage shipments and vehicle assignments.",
    path: "/transport",
    icon: "ri-truck-line",
  },
  {
    title: "Platform Admin",
    description: "Review listings and monitor platform activity.",
    path: "/admin",
    icon: "ri-shield-user-line",
  },
];

function DemoSitesModal() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Demo Portal Trigger */}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="inline-flex items-center gap-2 rounded-xl bg-dusty-olive px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-dusty-olive/90"
      >
        <i className="ri-apps-line text-lg" />
        Explore Demo Portals
        <i className="ri-arrow-right-line" />
      </button>

      {/* Modal */}
      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-jet-black/60 p-4 backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="w-full max-w-2xl overflow-hidden rounded-3xl bg-white shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Header */}
            <div className="relative bg-jet-black px-6 py-7 text-white sm:px-8">
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close modal"
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
              >
                <i className="ri-close-line text-xl" />
              </button>

              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-dusty-olive text-white">
                <i className="ri-apps-2-line text-2xl" />
              </div>

              <h2 className="text-2xl font-bold">Explore WasteLoopAI</h2>

              <p className="mt-2 max-w-md text-sm leading-relaxed text-white/60">
                Choose a portal to explore the different roles and features of
                our waste management platform.
              </p>
            </div>

            {/* Portal Links */}
            <div className="space-y-3 p-5 sm:p-8">
              {demoSites.map((site) => (
                <Link
                  key={site.path}
                  to={site.path}
                  onClick={() => setIsOpen(false)}
                  className="group flex items-center gap-4 rounded-2xl border border-jet-black/10 p-4 transition hover:border-dusty-olive/40 hover:bg-porcelain"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-dusty-olive/10 text-dusty-olive transition group-hover:bg-dusty-olive group-hover:text-white">
                    <i className={`${site.icon} text-2xl`} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm font-bold text-jet-black">
                      {site.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-jet-black/50">
                      {site.description}
                    </p>
                  </div>

                  <i className="ri-arrow-right-line text-xl text-jet-black/30 transition group-hover:translate-x-1 group-hover:text-dusty-olive" />
                </Link>
              ))}
            </div>

            {/* Footer */}
            <div className="border-t border-jet-black/5 bg-porcelain/60 px-6 py-4 text-center">
              <p className="text-xs text-jet-black/45">
                WasteLoopAI · Hackathon Demo
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default DemoSitesModal;
