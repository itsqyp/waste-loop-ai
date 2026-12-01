interface TransportHeaderProps {
  onMenuClick: () => void;
  partnerName: string;
  partnerInitials: string;
  pageTitle: string;
}

function TransportHeader({
  onMenuClick,
  partnerName,
  partnerInitials,
  pageTitle,
}: TransportHeaderProps) {
  return (
    <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-jet-black/10 bg-white/90 px-4 backdrop-blur-md sm:px-6 lg:px-8">
      <div className="flex min-w-0 items-center gap-4">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open navigation menu"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-jet-black/10 text-jet-black transition hover:border-dusty-olive hover:bg-porcelain hover:text-dusty-olive"
        >
          <i className="ri-menu-2-line text-xl" />
        </button>

        <div className="min-w-0">
          <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-jet-black/40">
            Transport Partner
          </p>
          <h1 className="mt-1 truncate text-lg font-bold text-jet-black sm:text-xl">
            {pageTitle}
          </h1>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-3 sm:gap-4">
        <div className="hidden text-right sm:block">
          <p className="max-w-[180px] truncate text-xs font-bold text-jet-black">
            {partnerName}
          </p>
          <p className="mt-1 text-[10px] text-jet-black/45">
            Transport Partner
          </p>
        </div>

        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-dusty-olive text-xs font-bold text-white ring-4 ring-dusty-olive/10">
          {partnerInitials}
        </div>
      </div>
    </header>
  );
}

export default TransportHeader;
