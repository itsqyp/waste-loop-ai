interface SellerHeaderProps {
  onMenuClick: () => void;
  sellerName: string;
}

function SellerHeader({ onMenuClick, sellerName }: SellerHeaderProps) {
  return (
    <header className="flex min-h-20 items-center justify-between border-b border-jet-black/10 bg-porcelain px-5 sm:px-8 lg:px-10">
      {/* Left */}
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="flex h-11 w-11 items-center justify-center border border-jet-black/15 text-2xl transition-colors hover:bg-dusty-olive hover:text-white"
          aria-label="Open navigation menu"
        >
          <i className="ri-menu-2-line" />
        </button>

        <div>
          <h1 className="text-lg font-bold sm:text-xl">Dashboard</h1>
          <p className="hidden text-xs text-jet-black/50 sm:block">
            Manage your factory waste operations
          </p>
        </div>
      </div>

      {/* Right */}
      <div className="flex items-center gap-4 sm:gap-6">
        <button
          className="relative text-2xl text-jet-black/70 transition-colors hover:text-dusty-olive"
          aria-label="Notifications"
        >
          <i className="ri-notification-3-line" />
          <span className="absolute right-0 top-0 h-2 w-2 rounded-full bg-dusty-olive" />
        </button>

        <div className="hidden h-9 border-l border-jet-black/15 sm:block" />

        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center bg-dusty-olive font-bold text-white">
            GT
          </div>

          <div className="hidden sm:block">
            <p className="text-sm font-semibold">{sellerName}</p>
            <p className="text-xs text-jet-black/50">Factory / Seller</p>
          </div>
        </div>
      </div>
    </header>
  );
}

export default SellerHeader;
