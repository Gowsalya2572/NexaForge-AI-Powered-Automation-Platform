import React from "react";

const steps = [
  {
    title: "Lead Form",
    subtitle: "Name + Phone",
    status: "Received",
    color: "bg-blue-400",
  },
  {
    title: "AI Validation",
    subtitle: "Verify Details",
    status: "Running",
    color: "bg-forsythia",
  },
  {
    title: "Duplicate Check",
    subtitle: "Database Scan",
    status: "Checking",
    color: "bg-purple-400",
  },
  {
    title: "AI Decision",
    subtitle: "Qualified Lead",
    status: "Success",
    color: "bg-green-400",
  },
  {
    title: "CRM Database",
    subtitle: "Customer Saved",
    status: "Completed",
    color: "bg-green-500",
  },
];

const WorkflowBuilder = () => {
  return (
    <section className="py-28 bg-noir">

      <div className="mx-auto max-w-6xl">

        <div className="text-center">

          <p className="text-forsythia uppercase tracking-[0.25em] text-sm">
            AI Workflow Builder
          </p>

          <h2 className="mt-4 font-mono text-5xl text-arctic font-bold">
            How NexaForge Automates Every Lead
          </h2>

          <p className="mt-5 text-mint/70 max-w-2xl mx-auto">
            Every customer request is automatically validated,
            processed, qualified and stored without manual work.
          </p>

        </div>

        <div className="mt-20 flex flex-col items-center">

          {steps.map((step, index) => (

            <React.Fragment key={step.title}>

              <div className="gradient-border w-full max-w-md rounded-2xl bg-noir/60 border border-white/10 p-5 backdrop-blur">

                <div className="flex justify-between items-center">

                  <div>

                    <h3 className="text-xl font-bold text-arctic">
                      {step.title}
                    </h3>

                    <p className="text-sm text-mint/60 mt-1">
                      {step.subtitle}
                    </p>

                  </div>

                  <span
                    className={`h-4 w-4 rounded-full ${step.color} animate-pulse`}
                  />

                </div>

                <div className="mt-5 flex justify-between">

                  <span className="text-xs uppercase text-mint/60">
                    Status
                  </span>

                  <span className="rounded-full bg-white/5 px-3 py-1 text-xs text-forsythia">
                    {step.status}
                  </span>

                </div>

              </div>

              {index !== steps.length - 1 && (

                <div className="flex flex-col items-center py-3">

                  <div className="h-12 w-[2px] bg-forsythia/40 relative">

                    <div className="absolute top-0 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-forsythia animate-ping"></div>

                  </div>

                  <svg
                    className="text-forsythia"
                    width="20"
                    height="20"
                    fill="none"
                  >
                    <path
                      d="M10 0v16M10 16l-5-5M10 16l5-5"
                      stroke="currentColor"
                      strokeWidth="2"
                    />
                  </svg>

                </div>

              )}

            </React.Fragment>

          ))}

        </div>

        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6">

          <div className="rounded-xl bg-white/5 p-5 text-center">
            <h3 className="font-mono text-3xl text-forsythia">1.2s</h3>
            <p className="text-xs uppercase mt-2 text-mint/60">
              Avg Processing
            </p>
          </div>

          <div className="rounded-xl bg-white/5 p-5 text-center">
            <h3 className="font-mono text-3xl text-forsythia">99.8%</h3>
            <p className="text-xs uppercase mt-2 text-mint/60">
              Accuracy
            </p>
          </div>

          <div className="rounded-xl bg-white/5 p-5 text-center">
            <h3 className="font-mono text-3xl text-forsythia">24K</h3>
            <p className="text-xs uppercase mt-2 text-mint/60">
              Leads Today
            </p>
          </div>

          <div className="rounded-xl bg-white/5 p-5 text-center">
            <h3 className="font-mono text-3xl text-forsythia">98%</h3>
            <p className="text-xs uppercase mt-2 text-mint/60">
              Success Rate
            </p>
          </div>

        </div>

      </div>

    </section>
  );
};

export default WorkflowBuilder;