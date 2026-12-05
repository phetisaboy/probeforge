
const activities = [
  {
    title: "Welcome to PROBEFORGE",
    description: "Your security workstation is ready to be configured.",
    time: "Just now",
    type: "SYSTEM",
  },
  {
    title: "Development environment",
    description: "Frontend foundation initialized successfully.",
    time: "Today",
    type: "PROJECT",
  },
  {
    title: "Security workspace",
    description: "Your investigations and engagements will appear here.",
    time: "Waiting",
    type: "WORKSPACE",
  },
];

const stats = [
  { label: "Active Engagements", value: "00", icon: "◎" },
  { label: "CTF Challenges Solved", value: "00", icon: "⚑" },
  { label: "Research Findings", value: "00", icon: "◇" },
  { label: "Lab Sessions", value: "00", icon: "⌘" },
];

export default function Home() {
  return (
    <div className="mx-auto max-w-[1400px] p-5 md:p-9">
      <div className="mb-9">
        <p className="mb-2 text-xs font-semibold tracking-[0.2em] text-blue-400">
          YOUR SECURITY WORKSPACE
        </p>

        <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
          Welcome to <span className="text-blue-500">PROBEFORGE.</span>
        </h1>

        <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400">
          Your environment for security assessments, practical learning,
          CTF challenges and AI-assisted security research.
        </p>
      </div>

      {/* Workspace statistics */}
      <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-white/[0.08] bg-[#0D1424] p-5"
          >
            <div className="mb-5 flex items-center justify-between">
              <p className="text-xs text-slate-400">{stat.label}</p>
              <span className="text-lg text-blue-400">{stat.icon}</span>
            </div>

            <p className="text-3xl font-bold tabular-nums">
              {stat.value}
            </p>

            <p className="mt-2 text-[10px] text-slate-500">
              No activity recorded yet
            </p>
          </div>
        ))}
      </div>

      {/* Copilot and development status */}
      <div className="mb-8 grid gap-5 xl:grid-cols-[1.5fr_1fr]">
        <div className="relative overflow-hidden rounded-2xl border border-blue-500/20 bg-gradient-to-br from-[#102653] via-[#0D1932] to-[#0D1424] p-7 md:p-9">
          <div className="relative z-10 max-w-xl">
            <span className="rounded-full border border-blue-400/30 bg-blue-400/10 px-3 py-1 text-[10px] font-semibold tracking-wider text-blue-300">
              AI SECURITY COPILOT
            </span>

            <h3 className="mt-5 text-2xl font-bold md:text-3xl">
              Your investigations.
              <br />
              Your intelligence.
            </h3>

            <p className="mt-3 max-w-md text-sm leading-6 text-slate-300">
              An AI assistant designed to help explain security findings,
              interpret investigation results and support your research.
            </p>

            <div className="mt-6 inline-flex rounded-lg border border-blue-400/20 bg-blue-500/15 px-4 py-2.5 text-xs font-semibold text-blue-200">
              COPILOT · COMING IN DEVELOPMENT
            </div>
          </div>

          <div className="pointer-events-none absolute -right-10 -top-16 h-64 w-64 rounded-full border border-blue-400/10" />
          <div className="pointer-events-none absolute -right-1 -top-7 h-48 w-48 rounded-full border border-blue-400/10" />
        </div>

        <div className="rounded-2xl border border-white/[0.08] bg-[#0D1424] p-6">
          <p className="text-xs font-semibold tracking-wider text-slate-400">
            DEVELOPMENT STATUS
          </p>

          <h3 className="mt-4 text-xl font-bold">
            Building the foundation
          </h3>

          <p className="mt-2 text-sm leading-6 text-slate-400">
            PROBEFORGE is currently in its initial development stage.
          </p>

          <div className="mt-6 space-y-4">
            {[
              ["Frontend foundation", "In progress"],
              ["Backend services", "Pending"],
              ["Database integration", "Pending"],
            ].map(([name, status]) => (
              <div
                key={name}
                className="flex items-center justify-between gap-3"
              >
                <span className="text-xs text-slate-300">{name}</span>
                <span className="text-[10px] text-blue-400">{status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent activity */}
      <div className="rounded-2xl border border-white/[0.08] bg-[#0D1424] p-6">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h3 className="font-semibold">Recent Activity</h3>
            <p className="mt-1 text-xs text-slate-500">
              Updates from your workspace
            </p>
          </div>

          <span className="text-xs text-slate-500">Latest</span>
        </div>

        <div className="divide-y divide-white/[0.06]">
          {activities.map((activity) => (
            <div
              key={activity.title}
              className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-center"
            >
              <div>
                <p className="text-sm font-medium">{activity.title}</p>
                <p className="mt-1 text-xs text-slate-400">
                  {activity.description}
                </p>
              </div>

              <div className="flex items-center gap-4">
                <span className="rounded-md border border-white/[0.08] px-2 py-1 text-[9px] tracking-wider text-slate-400">
                  {activity.type}
                </span>

                <span className="text-[10px] text-slate-500">
                  {activity.time}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <footer className="mt-10 flex flex-col justify-between gap-2 border-t border-white/[0.07] pt-5 text-[10px] text-slate-500 sm:flex-row">
        <p>PROBEFORGE © 2026</p>
        <p>Investigate. Test. Validate. Document.</p>
      </footer>
    </div>
  );
}
