import type { ActivityItem } from "./overviewTypes";

interface RecentActivityProps {
  activities: ActivityItem[];
}

function RecentActivity({ activities }: RecentActivityProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(`${dateString}T00:00:00`);

    return date.toLocaleDateString("en-BD", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <section className="rounded-2xl border border-jet-black/5 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-base font-bold text-jet-black">
            Recent Activity
          </h3>
          <p className="mt-1 text-xs text-jet-black/45">
            Latest administrative actions
          </p>
        </div>

        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-porcelain text-dusty-olive">
          <i className="ri-history-line text-lg" />
        </div>
      </div>

      {activities.length === 0 ? (
        <div className="py-10 text-center">
          <i className="ri-inbox-line text-3xl text-jet-black/20" />
          <p className="mt-2 text-sm text-jet-black/45">
            No recent activity available.
          </p>
        </div>
      ) : (
        <div className="mt-6 space-y-5">
          {activities.map((activity, index) => (
            <div key={activity.id} className="flex gap-3">
              <div className="flex flex-col items-center">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-dusty-olive/10 text-dusty-olive">
                  <i className={`${activity.icon} text-lg`} />
                </div>

                {index !== activities.length - 1 && (
                  <div className="mt-2 h-full min-h-5 w-px bg-jet-black/10" />
                )}
              </div>

              <div className="min-w-0 flex-1 pb-2">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <p className="text-sm font-bold text-jet-black">
                    {activity.title}
                  </p>

                  <span className="whitespace-nowrap text-[10px] text-jet-black/40">
                    {formatDate(activity.date)}
                  </span>
                </div>

                <p className="mt-1 text-xs leading-relaxed text-jet-black/50">
                  {activity.description}
                </p>

                <p className="mt-2 text-[10px] font-medium text-dusty-olive">
                  {activity.time}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default RecentActivity;
