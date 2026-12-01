interface TraderHeaderProps {
  onMenuClick: () => void;
  traderName: string;
  traderInitials: string;
  pageTitle: string;
}

function TraderHeader({
  onMenuClick,
  traderName,
  traderInitials,
  pageTitle,
}: TraderHeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-jet-black/10 bg-porcelain/95 backdrop-blur-md">
      <div className="flex h-[76px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
        {/* Left Side */}
        <div className="flex min-w-0 items-center gap-4">
          <button
            type="button"
            onClick={onMenuClick}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-jet-black/10 bg-white text-jet-black transition hover:border-dusty-olive hover:text-dusty-olive"
            aria-label="Open navigation"
          >
            <i className="ri-menu-2-line text-xl" />
          </button>

          <div className="min-w-0">
            <div className="hidden items-center gap-2 text-[11px] text-jet-black/40 sm:flex">
              <span>Trader Portal</span>
              <i className="ri-arrow-right-s-line" />
              <span className="text-dusty-olive">{pageTitle}</span>
            </div>

            <h1 className="truncate text-lg font-bold text-jet-black sm:mt-1 sm:text-xl">
              {pageTitle}
            </h1>
          </div>
        </div>

        {/* Right Side */}
        <div className="flex shrink-0 items-center gap-3 sm:gap-5">
          {/* Notifications */}
          <button
            type="button"
            className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-jet-black/10 bg-white text-jet-black/65 transition hover:text-dusty-olive"
            aria-label="Notifications"
          >
            <i className="ri-notification-3-line text-xl" />

            <span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-dusty-olive" />
          </button>

          {/* Profile */}
          <div className="flex items-center gap-3 border-l border-jet-black/10 pl-3 sm:pl-5">
            <div className="hidden text-right sm:block">
              <p className="max-w-[150px] truncate text-sm font-semibold text-jet-black">
                {traderName}
              </p>
              <p className="text-[11px] text-jet-black/45">Waste Handler</p>
            </div>

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-dusty-olive text-xs font-bold text-white">
              {traderInitials}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default TraderHeader;
