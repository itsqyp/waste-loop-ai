import transportData from "../../data/transportDashboard.json";

function TransportOverview() {
  const {
    transportPartner,
    statistics,
    newShipments,
    shipments,
    vehicles,
    recentActivity,
  } = transportData;

  const formatDate = (date: string) =>
    new Date(`${date}T00:00:00`).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  const getStatusStyle = (status: string) => {
    switch (status) {
      case "Delivered":
      case "Completed":
      case "Available":
        return "bg-dusty-olive/10 text-dusty-olive";

      case "In Transit":
        return "bg-blue-100 text-blue-700";

      case "Picked Up":
        return "bg-purple-100 text-purple-700";

      case "Awaiting Assignment":
      case "Unassigned":
        return "bg-amber-100 text-amber-700";

      case "On Delivery":
        return "bg-blue-100 text-blue-700";

      case "Maintenance":
        return "bg-red-100 text-red-600";

      default:
        return "bg-jet-black/5 text-jet-black/60";
    }
  };

  const activeShipments = shipments.filter(
    (shipment) =>
      shipment.status === "In Transit" || shipment.status === "Picked Up",
  );

  const availableVehicles = vehicles.filter(
    (vehicle) => vehicle.status === "Available",
  );

  const totalFleetCapacity = vehicles.reduce(
    (total, vehicle) => total + vehicle.capacityKg,
    0,
  );

  const availableCapacity = availableVehicles.reduce(
    (total, vehicle) => total + vehicle.capacityKg,
    0,
  );

  const getVehicleName = (vehicleId: string | null) => {
    if (!vehicleId) return "Not assigned";

    const vehicle = vehicles.find((item) => item.id === vehicleId);

    return vehicle ? vehicle.vehicleName : "Unknown vehicle";
  };

  return (
    <div className="space-y-7">
      {/* Welcome Banner */}
      <section className="relative overflow-hidden rounded-2xl bg-jet-black p-6 text-white shadow-sm sm:p-8">
        <div className="relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-white/75">
              <i className="ri-truck-line text-sm" />
              Transport Operations
            </span>

            <h2 className="mt-4 text-2xl font-bold sm:text-3xl">
              Welcome back, {transportPartner.name}
            </h2>

            <p className="mt-3 text-sm leading-6 text-white/60">
              Manage your transportation operations, coordinate pickups, assign
              vehicles, and deliver recycled materials safely and on time.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-white/60">
              <span className="flex items-center gap-2">
                <i className="ri-map-pin-line text-dusty-olive" />
                {transportPartner.location}
              </span>

              <span className="flex items-center gap-2">
                <i className="ri-phone-line text-dusty-olive" />
                {transportPartner.phone}
              </span>
            </div>
          </div>

          <div className="relative hidden h-36 w-36 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 md:flex">
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-dusty-olive/20">
              <i className="ri-truck-fill text-5xl text-dusty-olive" />
            </div>

            <span className="absolute right-1 top-5 h-3 w-3 rounded-full bg-dusty-olive ring-4 ring-jet-black" />
          </div>
        </div>

        <div className="pointer-events-none absolute -bottom-24 -right-12 h-64 w-64 rounded-full border-[30px] border-white/[0.03]" />
        <div className="pointer-events-none absolute -right-8 -top-24 h-64 w-64 rounded-full border-[30px] border-white/[0.03]" />
      </section>

      {/* Statistics Cards */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-jet-black">
              Operations Overview
            </h3>
            <p className="mt-1 text-xs text-jet-black/45">
              Your transportation performance at a glance
            </p>
          </div>

          <span className="hidden text-xs text-jet-black/40 sm:block">
            <i className="ri-refresh-line mr-1" />
            Demo data
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
          {statistics.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-jet-black/10 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:p-5"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-xs font-medium text-jet-black/50">
                    {item.title}
                  </p>

                  <h4 className="mt-3 text-2xl font-bold tabular-nums text-jet-black sm:text-3xl">
                    {item.value.toString().padStart(2, "0")}
                  </h4>
                </div>

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-dusty-olive/10 text-dusty-olive">
                  <i className={`${item.icon} text-xl`} />
                </div>
              </div>

              <p className="mt-3 text-[10px] leading-4 text-jet-black/45">
                {item.description}
              </p>

              <div className="mt-3 border-t border-jet-black/5 pt-3">
                <p className="flex items-center gap-1 text-[10px] font-semibold text-dusty-olive">
                  <i className="ri-arrow-up-line" />
                  {item.trend}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Incoming Requests and Active Deliveries */}
      <section className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        {/* Incoming Shipment Requests */}
        <div className="overflow-hidden rounded-2xl border border-jet-black/10 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-jet-black/5 px-5 py-5">
            <div>
              <h3 className="text-sm font-bold text-jet-black">
                Incoming Shipment Requests
              </h3>
              <p className="mt-1 text-xs text-jet-black/45">
                Orders waiting for vehicle assignment
              </p>
            </div>

            <span className="rounded-full bg-amber-100 px-3 py-1 text-[10px] font-bold text-amber-700">
              {newShipments.length} New
            </span>
          </div>

          <div className="divide-y divide-jet-black/5">
            {newShipments.slice(0, 4).map((shipment) => (
              <div
                key={shipment.id}
                className="p-5 transition hover:bg-porcelain/40"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-jet-black">
                      {shipment.id}
                    </p>

                    <p className="mt-1 truncate text-sm font-semibold text-jet-black">
                      {shipment.material}
                    </p>

                    <p className="mt-1 text-[10px] text-jet-black/45">
                      {shipment.buyer}
                    </p>
                  </div>

                  <span
                    className={`shrink-0 rounded-full px-2.5 py-1 text-[9px] font-semibold ${getStatusStyle(shipment.status)}`}
                  >
                    {shipment.status}
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div>
                    <p className="text-[10px] text-jet-black/40">
                      Shipment quantity
                    </p>
                    <p className="mt-1 text-xs font-bold text-jet-black">
                      {shipment.quantityKg.toLocaleString()} kg
                    </p>
                  </div>

                  <div>
                    <p className="text-[10px] text-jet-black/40">
                      Required delivery
                    </p>
                    <p className="mt-1 text-xs font-semibold text-jet-black">
                      {formatDate(shipment.requiredDeliveryDate)}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-2 border-t border-jet-black/5 pt-3 text-[10px] text-jet-black/50">
                  <i className="ri-map-pin-line text-dusty-olive" />
                  <span className="truncate">{shipment.pickupLocation}</span>
                  <i className="ri-arrow-right-line shrink-0" />
                  <span className="truncate">{shipment.deliveryLocation}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-jet-black/5 bg-porcelain/40 px-5 py-3">
            <p className="text-center text-[10px] font-semibold text-dusty-olive">
              Review all incoming requests from New Shipments
              <i className="ri-arrow-right-line ml-1" />
            </p>
          </div>
        </div>

        {/* Active Deliveries */}
        <div className="overflow-hidden rounded-2xl border border-jet-black/10 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-jet-black/5 px-5 py-5">
            <div>
              <h3 className="text-sm font-bold text-jet-black">
                Active Deliveries
              </h3>
              <p className="mt-1 text-xs text-jet-black/45">
                Shipments currently being handled
              </p>
            </div>

            <span className="rounded-full bg-blue-100 px-3 py-1 text-[10px] font-bold text-blue-700">
              {activeShipments.length} Active
            </span>
          </div>

          <div className="divide-y divide-jet-black/5">
            {activeShipments.length > 0 ? (
              activeShipments.slice(0, 4).map((shipment) => (
                <div
                  key={shipment.id}
                  className="p-5 transition hover:bg-porcelain/40"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-bold text-jet-black">
                        {shipment.id}
                      </p>
                      <p className="mt-1 text-sm font-semibold text-jet-black">
                        {shipment.material}
                      </p>
                    </div>

                    <span
                      className={`shrink-0 rounded-full px-2.5 py-1 text-[9px] font-semibold ${getStatusStyle(shipment.status)}`}
                    >
                      {shipment.status}
                    </span>
                  </div>

                  <div className="mt-4 space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-dusty-olive/10 text-dusty-olive">
                        <i className="ri-map-pin-line text-sm" />
                      </div>

                      <div className="min-w-0">
                        <p className="text-[10px] text-jet-black/40">Pickup</p>
                        <p className="mt-0.5 text-xs font-medium text-jet-black">
                          {shipment.pickupLocation}
                        </p>
                      </div>
                    </div>

                    <div className="ml-3.5 h-3 border-l border-dashed border-jet-black/20" />

                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-blue-700">
                        <i className="ri-flag-line text-sm" />
                      </div>

                      <div className="min-w-0">
                        <p className="text-[10px] text-jet-black/40">
                          Delivery destination
                        </p>
                        <p className="mt-0.5 text-xs font-medium text-jet-black">
                          {shipment.deliveryLocation}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-3 border-t border-jet-black/5 pt-3">
                    <div>
                      <p className="text-[10px] text-jet-black/40">Quantity</p>
                      <p className="mt-1 text-xs font-bold text-jet-black">
                        {shipment.quantityKg.toLocaleString()} kg
                      </p>
                    </div>

                    <div>
                      <p className="text-[10px] text-jet-black/40">
                        Estimated delivery
                      </p>
                      <p className="mt-1 text-xs font-bold text-jet-black">
                        {formatDate(shipment.estimatedDelivery)}
                      </p>
                    </div>
                  </div>

                  <div className="mt-3 flex items-center justify-between text-[10px] text-jet-black/45">
                    <span>
                      <i className="ri-user-line mr-1" />
                      {shipment.driver}
                    </span>

                    <span>
                      <i className="ri-truck-line mr-1" />
                      {getVehicleName(shipment.vehicleId)}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-8 text-center text-sm text-jet-black/45">
                No active deliveries right now.
              </div>
            )}
          </div>

          <div className="border-t border-jet-black/5 bg-porcelain/40 px-5 py-3">
            <p className="text-center text-[10px] font-semibold text-dusty-olive">
              Manage deliveries from My Shipments
              <i className="ri-arrow-right-line ml-1" />
            </p>
          </div>
        </div>
      </section>

      {/* Vehicle Availability and Recent Activity */}
      <section className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        {/* Vehicle Availability */}
        <div className="overflow-hidden rounded-2xl border border-jet-black/10 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-jet-black/5 px-5 py-5">
            <div>
              <h3 className="text-sm font-bold text-jet-black">
                Vehicle Availability
              </h3>
              <p className="mt-1 text-xs text-jet-black/45">
                Current fleet status and carrying capacity
              </p>
            </div>

            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-dusty-olive/10 text-dusty-olive">
              <i className="ri-truck-line text-lg" />
            </div>
          </div>

          {/* Capacity Summary */}
          <div className="grid grid-cols-2 gap-3 p-5">
            <div className="rounded-xl bg-porcelain/70 p-4">
              <p className="text-[10px] text-jet-black/45">
                Available vehicles
              </p>
              <p className="mt-2 text-xl font-bold text-dusty-olive">
                {availableVehicles.length}
                <span className="ml-1 text-xs font-medium text-jet-black/40">
                  / {vehicles.length}
                </span>
              </p>
            </div>

            <div className="rounded-xl bg-porcelain/70 p-4">
              <p className="text-[10px] text-jet-black/45">
                Available capacity
              </p>
              <p className="mt-2 text-xl font-bold text-jet-black">
                {availableCapacity.toLocaleString()}
                <span className="ml-1 text-xs font-medium text-jet-black/40">
                  kg
                </span>
              </p>
            </div>
          </div>

          <div className="px-5 pb-3">
            <div className="mb-2 flex justify-between text-[10px] text-jet-black/45">
              <span>Available fleet capacity</span>
              <span>
                {totalFleetCapacity > 0
                  ? Math.round((availableCapacity / totalFleetCapacity) * 100)
                  : 0}
                %
              </span>
            </div>

            <div className="h-2 overflow-hidden rounded-full bg-porcelain">
              <div
                className="h-full rounded-full bg-dusty-olive transition-all"
                style={{
                  width: `${
                    totalFleetCapacity > 0
                      ? (availableCapacity / totalFleetCapacity) * 100
                      : 0
                  }%`,
                }}
              />
            </div>
          </div>

          <div className="divide-y divide-jet-black/5">
            {vehicles.map((vehicle) => (
              <div
                key={vehicle.id}
                className="flex items-center justify-between gap-3 px-5 py-4 transition hover:bg-porcelain/40"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-porcelain text-jet-black/60">
                    <i className="ri-truck-line text-lg" />
                  </div>

                  <div className="min-w-0">
                    <p className="truncate text-xs font-bold text-jet-black">
                      {vehicle.vehicleName}
                    </p>
                    <p className="mt-1 truncate text-[10px] text-jet-black/45">
                      {vehicle.registrationNumber}
                    </p>
                    <p className="mt-1 text-[10px] text-jet-black/40">
                      Capacity: {vehicle.capacityKg.toLocaleString()} kg
                    </p>
                  </div>
                </div>

                <span
                  className={`shrink-0 rounded-full px-2.5 py-1 text-[9px] font-semibold ${getStatusStyle(vehicle.status)}`}
                >
                  {vehicle.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="overflow-hidden rounded-2xl border border-jet-black/10 bg-white shadow-sm">
          <div className="border-b border-jet-black/5 px-5 py-5">
            <h3 className="text-sm font-bold text-jet-black">
              Recent Activity
            </h3>
            <p className="mt-1 text-xs text-jet-black/45">
              Latest updates from your transport operations
            </p>
          </div>

          <div className="p-5">
            <div className="space-y-6">
              {recentActivity.map((activity, index) => (
                <div key={activity.id} className="relative flex gap-4">
                  {index !== recentActivity.length - 1 && (
                    <div className="absolute bottom-[-22px] left-[17px] top-10 w-px bg-jet-black/10" />
                  )}

                  <div className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-dusty-olive/10 text-dusty-olive">
                    <i className={`${activity.icon} text-lg`} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <p className="text-xs font-bold text-jet-black">
                        {activity.title}
                      </p>

                      <span className="text-[10px] text-jet-black/40">
                        {activity.time}
                      </span>
                    </div>

                    <p className="mt-1 text-xs leading-5 text-jet-black/55">
                      {activity.description}
                    </p>

                    <p className="mt-2 text-[10px] text-jet-black/40">
                      <i className="ri-calendar-line mr-1" />
                      {formatDate(activity.date)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-jet-black/5 bg-porcelain/40 px-5 py-3">
            <p className="text-center text-[10px] text-jet-black/40">
              Showing latest activity
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default TransportOverview;
