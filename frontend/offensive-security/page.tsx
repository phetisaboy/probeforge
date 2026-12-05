import Link from "next/link";

export default function OffensiveSecurityPage() {
  return (
    <main className="space-y-8">
      <section>
        <p className="text-sm text-blue-400 font-medium">
          PROBEFORGE / SECURITY OPERATIONS
        </p>

        <h1 className="text-3xl font-bold mt-2">
          Offensive Security
        </h1>

        <p className="text-gray-400 mt-2">
          Your workspace for authorised security assessments and bug bounty research.
        </p>
      </section>

      <section className="grid gap-5 md:grid-cols-2">
        <Link
          href="/red-team"
          className="block rounded-xl border border-gray-700 bg-gray-900 p-6 hover:border-blue-500 transition"
        >
          <h2 className="text-xl font-semibold">Red Team Assessments</h2>
          <p className="text-gray-400 mt-3">
            Manage authorised engagements, define scope, investigate assets,
            track security tests and validate findings.
          </p>
          <p className="text-blue-400 mt-5">Open workspace →</p>
        </Link>

        <div className="rounded-xl border border-gray-700 bg-gray-900 p-6">
          <h2 className="text-xl font-semibold">Bug Bounty Research</h2>
          <p className="text-gray-400 mt-3">
            Organise programme research, review scope and track potential
            vulnerabilities within programme rules.
          </p>
          <span className="inline-block mt-5 text-yellow-400 text-sm">
            Coming next
          </span>
        </div>
      </section>

      <section className="rounded-xl border border-gray-700 bg-gray-900 p-6">
        <h2 className="text-lg font-semibold mb-4">Operational workflow</h2>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            "Scope & Asset Discovery",
            "Reconnaissance",
            "Security Testing",
            "Vulnerability Validation",
            "Evidence Collection",
            "Findings & Reports",
          ].map((item) => (
            <div
              key={item}
              className="rounded-lg bg-gray-800 p-4 text-gray-300"
            >
              {item}
            </div>
          ))}
        </div>
      </section>

      <p className="text-sm text-gray-500">
        Only test systems you own or have explicit permission to assess.
      </p>
    </main>
  );
}