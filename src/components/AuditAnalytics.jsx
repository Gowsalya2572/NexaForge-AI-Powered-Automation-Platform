import React from "react";

const progressData = [
  {
    title: "Search Index",
    value: 94,
    color: "bg-forsythia",
  },
  {
    title: "Audit Cache",
    value: 78,
    color: "bg-[#4ADE80]",
  },
  {
    title: "Security Scan",
    value: 100,
    color: "bg-[#38BDF8]",
  },
];

const recentLogs = [
  {
    id: "EVT-2048",
    status: "Verified",
    color: "bg-green-400",
  },
  {
    id: "EVT-2052",
    status: "Indexed",
    color: "bg-forsythia",
  },
  {
    id: "EVT-2056",
    status: "Archived",
    color: "bg-sky-400",
  },
];

const AuditAnalytics = () => {
  return (
    <div className="rounded-2xl border border-forsythia/20 bg-noir/60 p-5">

      {/* Header */}
      <div className="flex items-center justify-between">

        <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-mint/60">
            Audit Dashboard
          </p>

          <h4 className="mt-1 font-mono text-lg font-bold text-arctic">
            Live Monitoring
          </h4>
        </div>

        <div className="rounded-full bg-green-500/20 px-3 py-1 text-[11px] text-green-400">
          Secure
        </div>

      </div>

      {/* Top Metrics */}

      <div className="mt-6 grid grid-cols-2 gap-4">

        <div className="rounded-xl border border-white/5 bg-white/5 p-4">

          <p className="text-xs uppercase tracking-widest text-mint/60">
            Requests
          </p>

          <h3 className="mt-2 font-mono text-3xl font-bold text-forsythia">
            12.8K
          </h3>

        </div>

        <div className="rounded-xl border border-white/5 bg-white/5 p-4">

          <p className="text-xs uppercase tracking-widest text-mint/60">
            Success
          </p>

          <h3 className="mt-2 font-mono text-3xl font-bold text-[#4ADE80]">
            99.8%
          </h3>

        </div>

      </div>

      {/* Progress */}

      <div className="mt-6 space-y-4">

        {progressData.map((item) => (

          <div key={item.title}>

            <div className="mb-2 flex justify-between text-xs">

              <span className="text-mint/70">
                {item.title}
              </span>

              <span className="font-mono text-arctic">
                {item.value}%
              </span>

            </div>

            <div className="h-2 overflow-hidden rounded-full bg-white/10">

              <div
                className={`h-full rounded-full transition-all duration-500 ${item.color}`}
                style={{
                  width: `${item.value}%`,
                }}
              />

            </div>

          </div>

        ))}

      </div>

      {/* Recent Activity */}

      <div className="mt-6">

        <p className="mb-3 text-xs uppercase tracking-widest text-mint/60">
          Recent Logs
        </p>

        <div className="space-y-3">

          {recentLogs.map((log) => (

            <div
              key={log.id}
              className="flex items-center justify-between rounded-lg border border-white/5 bg-white/5 px-3 py-2"
            >

              <div className="flex items-center gap-3">

                <span
                  className={`h-2.5 w-2.5 rounded-full ${log.color} animate-pulse`}
                />

                <span className="font-mono text-xs text-arctic">
                  {log.id}
                </span>

              </div>

              <span className="text-xs text-mint/70">
                {log.status}
              </span>

            </div>

          ))}

        </div>

      </div>

      {/* Footer */}

      <div className="mt-6 rounded-xl border border-forsythia/20 bg-forsythia/10 p-4">

        <div className="flex items-center justify-between">

          <span className="text-xs uppercase tracking-widest text-mint/70">
            Average Lookup
          </span>

          <span className="font-mono text-xl font-bold text-forsythia">
            90ms
          </span>

        </div>

      </div>

    </div>
  );
};

export default React.memo(AuditAnalytics);