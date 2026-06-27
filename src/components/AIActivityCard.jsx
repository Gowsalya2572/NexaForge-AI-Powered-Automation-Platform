import React from "react";

const chartBars = [45, 80, 65, 95, 72, 88, 60];

const AIActivityCard = () => {
  return (
    <aside className="gradient-border md:row-span-3 flex h-full flex-col rounded-2xl border border-white/5 bg-noir/70 p-6 backdrop-blur-xl">

      {/* Header */}
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-mint/60">
          AI Activity
        </p>

        <h3 className="mt-2 font-mono text-2xl font-bold text-arctic">
          Live Platform
        </h3>

        <p className="mt-2 text-sm text-mint/70">
          Enterprise automation performance
        </p>
      </div>

      {/* Live Status */}
      <div className="mt-6 rounded-xl border border-forsythia/20 bg-forsythia/10 p-4">

        <div className="flex items-center justify-between">

          <span className="text-xs uppercase tracking-widest text-mint/70">
            System Status
          </span>

          <span className="rounded-full bg-green-500/20 px-2 py-1 text-[10px] text-green-400">
            Operational
          </span>

        </div>

        <div className="mt-4 flex items-center gap-3">

          <div className="h-3 w-3 rounded-full bg-green-400 animate-pulse"></div>

          <div className="h-2 flex-1 rounded-full bg-white/10">

            <div className="h-full w-[98%] rounded-full bg-green-400"></div>

          </div>

        </div>

      </div>

      {/* Weekly Activity */}

      <div className="mt-8 rounded-xl border border-white/5 bg-white/5 p-5">

        <div className="flex items-center justify-between">

          <div>
            <p className="text-xs uppercase tracking-widest text-mint/60">
              Weekly Activity
            </p>

            <h4 className="mt-1 font-mono text-lg text-arctic">
              AI Requests
            </h4>
          </div>

          <span className="rounded-full bg-forsythia/10 px-3 py-1 text-xs text-forsythia">
            +24%
          </span>

        </div>

        {/* Empty Bar Chart */}

        <div className="mt-8 flex h-40 items-end justify-between gap-3">

          {chartBars.map((bar, index) => (

            <div
              key={index}
              className="group flex flex-1 flex-col items-center"
            >

              {/* Chart Bar */}

              <div
                className="
          relative
          flex
          h-32
          w-full
          items-end
          overflow-hidden
          rounded-lg
          border
          border-white/10
          bg-white/[0.03]
          transition-all
          duration-300
          hover:-translate-y-1
          hover:border-forsythia/60
          hover:shadow-[0_0_20px_rgba(255,200,1,0.25)]
        "
              >

                {/* Filled Value */}

                <div
                  className="
            absolute
            bottom-0
            left-0
            w-full
            rounded-t-lg
            bg-gradient-to-t
            from-[#FF9932]
            via-[#FFC801]
            to-[#FFE58A]
            transition-all
            duration-500
            group-hover:brightness-110
          "
                  style={{
                    height: `${bar}%`,
                  }}
                />

                {/* Shine Animation */}

                <div
                  className="
            absolute
            inset-0
            -translate-x-full
            bg-gradient-to-r
            from-transparent
            via-white/20
            to-transparent
            transition-transform
            duration-700
            group-hover:translate-x-full
          "
                />

                {/* Percentage Tooltip */}

                <div
                  className="
            absolute
            -top-7
            left-1/2
            -translate-x-1/2
            rounded-md
            bg-noir
            px-2
            py-1
            text-[10px]
            font-medium
            text-forsythia
            opacity-0
            transition-all
            duration-300
            group-hover:-translate-y-1
            group-hover:opacity-100
          "
                >
                  {bar}%
                </div>

              </div>

              {/* Day Label */}

              <span
                className="
          mt-2
          text-[10px]
          text-mint/50
          transition-colors
          duration-300
          group-hover:text-forsythia
        "
              >
                {["M", "T", "W", "T", "F", "S", "S"][index]}
              </span>

            </div>

          ))}

        </div>

      </div>

      <div className="mt-6 grid grid-cols-2 gap-4">

        {[
          ["148", "Agents"],
          ["18K", "Jobs"],
          ["1.8M", "API Calls"],
          ["42ms", "Latency"],
        ].map(([value, label], i) => (
          <div
            key={label}
            className="rounded-xl border border-white/5 bg-white/5 p-4"
          >
            <p className="text-xs uppercase tracking-widest text-mint/60">
              {label}
            </p>

            <h3
              className={`mt-2 font-mono text-3xl font-bold ${i === 3
                  ? "text-green-400"
                  : "text-forsythia"
                }`}
            >
              {value}
            </h3>
          </div>
        ))}

      </div>
      {/* Bottom Card */}


      <div className="mt-6 rounded-xl border border-forsythia/20 bg-forsythia/5 p-5">

        <div className="flex items-center justify-between">

          <div>

            <p className="text-xs uppercase tracking-widest text-mint/60">
              AI Accuracy
            </p>

            <h2 className="mt-2 font-mono text-4xl font-bold text-forsythia">
              99.6%
            </h2>

            <p className="mt-2 text-sm text-mint/60">
              Models operating normally
            </p>

          </div>

          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-green-500/15">

            <div className="h-3 w-3 rounded-full bg-green-400 animate-pulse" />

          </div>

        </div>

      </div>

      {/* <div className="mt-auto rounded-xl border border-forsythia/20 bg-noir/80 p-4">

        <div className="flex items-center justify-between">

          <div>

            <p className="text-xs uppercase tracking-widest text-mint/60">
              AI Accuracy
            </p>

            <h2 className="mt-2 font-mono text-4xl font-bold text-forsythia">
              99.6%
            </h2>

          </div>

          <div className="flex h-20 w-20 items-center justify-center rounded-full border-4 border-forsythia text-xl font-bold text-forsythia">
            AI
          </div>

        </div>

      </div> */}

    </aside>
  );
};

export default React.memo(AIActivityCard);