import Link from "next/link";

export default function OffensiveSecurityPage() {
  return (
    <main className="space-y-8">
      <section>
        <p className="text-sm font-medium text-blue-400">
          PROBEFORGE / SECURITY OPERATIONS
        </p>
        <h1 className="mt-2 text-3xl font-bold">Offensive Security</h1>
        <p className="mt-2 text-gray-400">
          Your central workspace for authorised security assessments and bug bounty research.
        </p>
      </section>

      <section className="grid gap-5 md:grid-cols-2">
        <Link
          href="/red-team"
          className="group rounded-xl border border-gray-800 bg-gray-900 p-6 transition hover:border-blue-500"
        >
          <div className="mb-5 text-3xl">⌘</div>
          <h2 className="text-xl font-semibold group-hover:text-blue-400">
            Red Team Assessments
          </h2>
          <p className="mt-3 text-sm leading-6 text-gray-400">
            Manage authorised engagements, define scope, organise assets,
            record testing and track validated findings.
          </p>
          <p className="mt-6 text-sm font-medium text-blue-400">
            Open Red Team Workspace →
          </p>
        </Link>

        <Link
          href="/offensive-security/bug-bounty"
          className="group rounded-xl border border-gray-800 bg-gray-900 p-6 transition hover:border-blue-500"
        >
          <div className="mb-5 text-3xl">◎</div>
          <h2 className="text-xl font-semibold group-hover:text-blue-400">
            Bug Bounty Research
          </h2>
          <p className="mt-3 text-sm leading-6 text-gray-400">
            Organise bounty programmes, review authorised scope and manage
            vulnerability research.
          </p>
          <p className="mt-6 text-sm font-medium text-blue-400">
            Open Bug Bounty Workspace →
          </p>
        </Link>
      </section>

      <section className="rounded-xl border border-gray-800 bg-gray-900 p-6">
        <h2 className="text-lg font-semibold">Security Operations</h2>
        <p className="mt-2 text-sm text-gray-400">
          Both workspaces will share the same operational capabilities.
        </p>

        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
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
              className="rounded-lg border border-gray-800 bg-gray-950 p-4 text-sm text-gray-300"
            >
              {item}
            </div>
          ))}
        </div>
      </section>

      <p className="text-xs text-gray-500">
        Only perform security testing on systems you own or have explicit
        permission to assess.
      </p>
    </main>
  );
}