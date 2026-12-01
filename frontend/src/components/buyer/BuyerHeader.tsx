interface BuyerHeaderProps {
  onMenuClick: () => void;
  buyerName: string;
  buyerInitials: string;
  pageTitle: string;
}

function BuyerHeader({
  onMenuClick,
  buyerName,
  buyerInitials,
  pageTitle,
}: BuyerHeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-jet-black/10 bg-white/95 backdrop-blur-sm">
      <div className="flex h-[76px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
        {/* Left: Menu and Page Title */}
        <div className="flex min-w-0 items-center gap-4">
          <button
            onClick={onMenuClick}
            aria-label="Open navigation menu"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-jet-black transition-colors hover:bg-porcelain"
          >
            <i className="ri-menu-2-line text-2xl" />
          </button>

          <div className="min-w-0">
            <h1 className="truncate text-lg font-bold text-jet-black sm:text-xl">
              {pageTitle}
            </h1>
            <p className="hidden text-xs text-jet-black/50 sm:block">
              WasteLoopAI / Buyer Portal
            </p>
          </div>
        </div>

        {/* Right: Notifications and Profile */}
        <div className="flex shrink-0 items-center gap-3 sm:gap-5">
          {/* Notifications */}
          <button
            aria-label="Notifications"
            className="relative flex h-10 w-10 items-center justify-center rounded-xl text-jet-black/70 transition-colors hover:bg-porcelain hover:text-jet-black"
          >
            <i className="ri-notification-3-line text-xl" />

            <span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-red-500" />
          </button>

          <div className="h-8 w-px bg-jet-black/10" />

          {/* Buyer Profile */}
          <button className="flex items-center gap-3 rounded-xl p-1.5 transition-colors hover:bg-porcelain">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-dusty-olive text-sm font-bold text-white">
              {buyerInitials}
            </div>

            <div className="hidden min-w-0 text-left sm:block">
              <p className="max-w-[160px] truncate text-sm font-bold text-jet-black">
                {buyerName}
              </p>
              <p className="text-xs text-jet-black/50">Recycler / Buyer</p>
            </div>

            <i className="ri-arrow-down-s-line hidden text-lg text-jet-black/50 sm:block" />
          </button>
        </div>
      </div>
    </header>
  );
}

export default BuyerHeader;
