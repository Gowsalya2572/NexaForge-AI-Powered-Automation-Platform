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

      {/* Mini Chart */}

      <div className="mt-8 rounded-xl border border-white/5 bg-white/5 p-4">

  <div className="flex items-center justify-between">
    <p className="text-xs uppercase tracking-widest text-mint/60">
      Weekly Activity
    </p>

    <span className="font-mono text-forsythia">
      +24%
    </span>
  </div>

  <div className="mt-6 flex h-40 items-end gap-3">

    {chartBars.map((bar, index) => (

      <div
        key={index}
        className="flex flex-1 flex-col items-center justify-end"
      >

        <div
          className="w-full rounded-t-lg bg-gradient-to-t from-[#FF9932] to-[#FFC801] transition duration-300 hover:scale-y-110"
          style={{
            height: `${bar}%`,
          }}
        />

        <span className="mt-2 text-[10px] text-mint/50">
          {["M","T","W","T","F","S","S"][index]}
        </span>

      </div>

    ))}

  </div>

</div>

      {/* Statistics */}

<div className="mt-8 grid grid-cols-2 gap-4">

  <div className="rounded-xl bg-white/5 p-4">
    <p className="text-xs text-mint/60">Agents</p>
    <h3 className="mt-2 font-mono text-3xl text-forsythia">
      148
    </h3>
  </div>

  <div className="rounded-xl bg-white/5 p-4">
    <p className="text-xs text-mint/60">Jobs</p>
    <h3 className="mt-2 font-mono text-3xl text-forsythia">
      18K
    </h3>
  </div>

  <div className="rounded-xl bg-white/5 p-4">
    <p className="text-xs text-mint/60">API Calls</p>
    <h3 className="mt-2 font-mono text-3xl text-forsythia">
      1.8M
    </h3>
  </div>

  <div className="rounded-xl bg-white/5 p-4">
    <p className="text-xs text-mint/60">Latency</p>
    <h3 className="mt-2 font-mono text-3xl text-green-400">
      42ms
    </h3>
  </div>

</div>



<div className="mt-8 rounded-xl border border-forsythia/20 bg-white/5 p-4 mb-2">

  <div className="flex items-center justify-between">

    <p className="text-xs uppercase tracking-widest text-mint/60">
      Processing Trend
    </p>

    <span className="text-green-400 text-xs">
      ▲ Stable
    </span>

  </div>

  <div className="mt-5 flex items-end gap-2 h-24">

    {[40,60,55,70,65,85,92].map((v,i)=>(

      <div
        key={i}
        className="flex-1 rounded-full bg-forsythia transition-all duration-300"
        style={{
          height:`${v}%`
        }}
      />

    ))}

  </div>

</div>
      {/* Bottom Card */}


      <div className="mt-auto rounded-xl border border-forsythia/20 bg-noir/80 p-4">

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

      </div>

    </aside>
  );
};

export default React.memo(AIActivityCard);