import type { ImpactStatistic } from "./overviewTypes";

interface ImpactStatsProps {
  statistics: ImpactStatistic[];
}

function ImpactStats({ statistics }: ImpactStatsProps) {
  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {statistics.map((stat) => (
        <article
          key={stat.id}
          className="rounded-2xl border border-jet-black/5 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
        >
          <div className="flex items-start justify-between">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-dusty-olive/10 text-dusty-olive">
              <i className={`${stat.icon} text-xl`} />
            </div>

            <span
              className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${
                stat.trendType === "positive"
                  ? "bg-green-50 text-green-700"
                  : "bg-amber-50 text-amber-700"
              }`}
            >
              {stat.trend}
            </span>
          </div>

          <div className="mt-5">
            <p className="text-sm font-medium text-jet-black/50">
              {stat.title}
            </p>

            <h3 className="mt-1 text-2xl font-bold tracking-tight text-jet-black">
              {stat.value}
            </h3>

            <p className="mt-2 text-xs text-jet-black/40">{stat.description}</p>
          </div>
        </article>
      ))}
    </section>
  );
}

export default ImpactStats;
