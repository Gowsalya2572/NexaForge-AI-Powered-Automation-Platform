import React from "react";

const steps = [
  {
    title: "Collect",
    status: "Online",
    color: "bg-green-400",
  },
  {
    title: "Transform",
    status: "Running",
    color: "bg-forsythia",
  },
  {
    title: "Validate",
    status: "Verified",
    color: "bg-sky-400",
  },
  {
    title: "Deploy",
    status: "Completed",
    color: "bg-green-400",
  },
];

const PipelinePreview = () => {
  return (
    <div className="rounded-xl border border-forsythia/20 bg-noir/60 p-5">

      {/* Header */}
      <div className="mb-5 flex items-center justify-between">

        <h4 className="font-mono text-sm uppercase tracking-[0.18em] text-mint/70">
          Live Pipeline
        </h4>

        <span className="rounded-full bg-green-500/20 px-3 py-1 text-[11px] font-medium text-green-400">
          Healthy
        </span>

      </div>

      {/* Pipeline */}
      <div className="space-y-5">

        {steps.map((step, index) => (
          <div
            key={step.title}
            className="flex items-center gap-4"
          >

            {/* Circle */}
            <div
              className={`relative flex h-4 w-4 items-center justify-center rounded-full ${step.color}`}
            >
              <span
                className={`absolute h-4 w-4 rounded-full opacity-40 animate-ping ${step.color}`}
              />
            </div>

            {/* Line */}
            <div className="flex-1">

              <div className="flex items-center justify-between">

                <span className="text-sm font-medium text-arctic">
                  {step.title}
                </span>

                <span className="text-xs text-mint/60">
                  {step.status}
                </span>

              </div>

              {index !== steps.length - 1 && (
                <div className="mt-2 h-[2px] w-full overflow-hidden rounded-full bg-white/10">

                  <div className="h-full w-2/3 animate-pulse rounded-full bg-forsythia" />

                </div>
              )}

            </div>

          </div>
        ))}

      </div>

      {/* Bottom Stats */}
      <div className="mt-6 grid grid-cols-3 gap-3">

        <div className="rounded-lg border border-white/5 bg-white/5 p-3 text-center">
          <p className="font-mono text-lg font-bold text-forsythia">
            42
          </p>
          <p className="mt-1 text-[10px] uppercase tracking-widest text-mint/60">
            Jobs
          </p>
        </div>

        <div className="rounded-lg border border-white/5 bg-white/5 p-3 text-center">
          <p className="font-mono text-lg font-bold text-forsythia">
            98%
          </p>
          <p className="mt-1 text-[10px] uppercase tracking-widest text-mint/60">
            Success
          </p>
        </div>

        <div className="rounded-lg border border-white/5 bg-white/5 p-3 text-center">
          <p className="font-mono text-lg font-bold text-forsythia">
            1.8s
          </p>
          <p className="mt-1 text-[10px] uppercase tracking-widest text-mint/60">
            Avg Time
          </p>
        </div>

      </div>

    </div>
  );
};

export default React.memo(PipelinePreview);