interface ShipmentStatusBadgeProps {
  status: string;
}

function ShipmentStatusBadge({ status }: ShipmentStatusBadgeProps) {
  const getStyle = () => {
    switch (status) {
      case "Delivered":
      case "Completed":
        return "bg-dusty-olive/10 text-dusty-olive";

      case "In Transit":
        return "bg-blue-100 text-blue-700";

      case "Picked Up":
        return "bg-purple-100 text-purple-700";

      case "Assigned":
      case "Scheduled":
        return "bg-indigo-100 text-indigo-700";

      case "Awaiting Assignment":
        return "bg-amber-100 text-amber-700";

      default:
        return "bg-jet-black/5 text-jet-black/60";
    }
  };

  return (
    <span
      className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-semibold ${getStyle()}`}
    >
      {status}
    </span>
  );
}

export default ShipmentStatusBadge;
