import type { ReviewStatus } from "./reviewTypes";

interface ReviewStatusBadgeProps {
  status: ReviewStatus;
}

function ReviewStatusBadge({ status }: ReviewStatusBadgeProps) {
  const styles: Record<ReviewStatus, string> = {
    Pending: "bg-amber-50 text-amber-700",
    Approved: "bg-green-50 text-green-700",
    Rejected: "bg-red-50 text-red-700",
  };

  const icons: Record<ReviewStatus, string> = {
    Pending: "ri-time-line",
    Approved: "ri-checkbox-circle-line",
    Rejected: "ri-close-circle-line",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-bold ${styles[status]}`}
    >
      <i className={icons[status]} />
      {status}
    </span>
  );
}

export default ReviewStatusBadge;
