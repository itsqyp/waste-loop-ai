import type { TransactionSummaryData } from "./overviewTypes";

interface TransactionSummaryProps {
  summary: TransactionSummaryData;
}

function TransactionSummary({ summary }: TransactionSummaryProps) {
  const transactionStatuses = [
    {
      label: "Completed",
      value: summary.completed,
      icon: "ri-checkbox-circle-line",
      color: "text-green-700",
      background: "bg-green-50",
    },
    {
      label: "Pending",
      value: summary.pending,
      icon: "ri-time-line",
      color: "text-amber-700",
      background: "bg-amber-50",
    },
    {
      label: "Cancelled",
      value: summary.cancelled,
      icon: "ri-close-circle-line",
      color: "text-red-700",
      background: "bg-red-50",
    },
    {
      label: "Disputed",
      value: summary.disputed,
      icon: "ri-error-warning-line",
      color: "text-purple-700",
      background: "bg-purple-50",
    },
  ];

  const totalTransactions =
    summary.completed + summary.pending + summary.cancelled + summary.disputed;

  const formattedValue = new Intl.NumberFormat("en-BD", {
    style: "currency",
    currency: "BDT",
    maximumFractionDigits: 0,
  }).format(summary.totalValue);

  return (
    <section className="rounded-2xl border border-jet-black/5 bg-white p-5 shadow-sm sm:p-6">
      <div>
        <h3 className="text-base font-bold text-jet-black">
          Transaction Summary
        </h3>
        <p className="mt-1 text-xs text-jet-black/45">
          Overview of platform transactions
        </p>
      </div>

      <div className="mt-6 rounded-xl bg-porcelain p-4">
        <p className="text-xs font-medium text-jet-black/45">
          Total Transaction Value
        </p>

        <h4 className="mt-2 text-2xl font-bold text-jet-black">
          {formattedValue}
        </h4>

        <p className="mt-1 text-xs text-jet-black/40">
          Across all recorded transaction statuses
        </p>
      </div>

      <div className="mt-5">
        <div className="mb-3 flex items-center justify-between">
          <p className="text-sm font-bold text-jet-black">Transaction Status</p>
          <p className="text-xs text-jet-black/45">
            {totalTransactions.toLocaleString()} records
          </p>
        </div>

        <div className="space-y-3">
          {transactionStatuses.map((status) => (
            <div
              key={status.label}
              className="flex items-center justify-between rounded-xl border border-jet-black/5 p-3"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-lg ${status.background} ${status.color}`}
                >
                  <i className={`${status.icon} text-lg`} />
                </div>

                <span className="text-sm font-medium text-jet-black/70">
                  {status.label}
                </span>
              </div>

              <span className="text-sm font-bold text-jet-black">
                {status.value.toLocaleString()}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TransactionSummary;
