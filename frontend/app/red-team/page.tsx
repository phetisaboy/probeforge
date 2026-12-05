
"use client";

import { useEffect, useMemo, useState } from "react";

type Asset = {
  id: string;
  name: string;
  type: string;
  status: string;
};

type Note = {
  id: string;
  title: string;
  content: string;
  category: string;
  asset?: string;
  source?: string;
  confidence?: string;
  createdAt?: string;
};

type Test = {
  id: string;
  name: string;
  status: string;
  result: string;
};

type Finding = {
  id: string;
  title: string;
  severity: string;
  status: string;
  description: string;
};

type Engagement = {
  id: string;
  name: string;
  organization: string;
  scope: string;
  status: string;
  createdAt: string;
  assets: Asset[];
  notes: Note[];
  tests: Test[];
  findings: Finding[];
};

const emptyEngagements: Engagement[] = [];

const tabs = [
  "Overview",
  "Engagements",
  "Scope & Assets",
  "Reconnaissance",
  "Security Testing",
  "Findings",
];

const inputClass =
  "w-full rounded-lg border border-white/10 bg-[#080D1B] px-3 py-3 text-sm text-white outline-none placeholder:text-slate-600 focus:border-blue-500";

const cardClass =
  "rounded-xl border border-white/[0.08] bg-[#0D1424] p-5";

function makeId() {
  return crypto.randomUUID();
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <label className="text-xs font-medium text-slate-300">
        {label}
      </label>
      {children}
    </div>
  );
}

function EmptyState({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="flex min-h-44 flex-col items-center justify-center rounded-xl border border-dashed border-white/10 bg-[#080D1B] p-6 text-center">
      <span className="text-3xl text-slate-600">â—‡</span>
      <h3 className="mt-3 text-sm font-semibold text-white">
        {title}
      </h3>
      <p className="mt-2 max-w-md text-xs leading-5 text-slate-500">
        {description}
      </p>
    </div>
  );
}

export default function Page() {
  const [engagements, setEngagements] =
    useState<Engagement[]>(emptyEngagements);

  const [loaded, setLoaded] = useState(false);
  const [activeTab, setActiveTab] = useState("Overview");
  const [selectedId, setSelectedId] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const [showEngagementForm, setShowEngagementForm] =
    useState(false);
  const [editingId, setEditingId] = useState("");

  const [name, setName] = useState("");
  const [organization, setOrganization] = useState("");
  const [scope, setScope] = useState("");
  const [authorized, setAuthorized] = useState(false);

  const [assetName, setAssetName] = useState("");
  const [assetType, setAssetType] = useState("Domain");

  const [noteTitle, setNoteTitle] = useState("");
  const [noteContent, setNoteContent] = useState("");
  const [noteCategory, setNoteCategory] = useState("General");
  const [noteAsset, setNoteAsset] = useState("");
  const [noteSource, setNoteSource] = useState("");
  const [noteConfidence, setNoteConfidence] = useState("Unverified");
  const [noteSearch, setNoteSearch] = useState("");

  const [testName, setTestName] = useState("");
  const [testResult, setTestResult] = useState("");

  const [findingTitle, setFindingTitle] = useState("");
  const [findingDescription, setFindingDescription] = useState("");
  const [findingSeverity, setFindingSeverity] = useState("Medium");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("probeforge-red-team");

      if (saved) {
        const parsed = JSON.parse(saved);

        if (Array.isArray(parsed)) {
          setEngagements(parsed);
        }
      }
    } catch {
      console.error("Could not load saved engagements.");
    }

    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;

    localStorage.setItem(
      "probeforge-red-team",
      JSON.stringify(engagements)
    );
  }, [engagements, loaded]);

  const selected = engagements.find(
    (item) => item.id === selectedId
  );

  const filteredEngagements = useMemo(() => {
    return engagements.filter((item) => {
      const matchesSearch =
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.organization.toLowerCase().includes(search.toLowerCase());

      const matchesFilter =
        filter === "All" || item.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [engagements, search, filter]);

  const totalAssets = engagements.reduce(
    (total, item) => total + item.assets.length,
    0
  );

  const totalFindings = engagements.reduce(
    (total, item) => total + item.findings.length,
    0
  );

  const totalTests = engagements.reduce(
    (total, item) => total + item.tests.length,
    0
  );

  function resetEngagementForm() {
    setName("");
    setOrganization("");
    setScope("");
    setAuthorized(false);
    setEditingId("");
    setShowEngagementForm(false);
  }

  function saveEngagement(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!name.trim() || !organization.trim() ||
        !scope.trim() || !authorized) {
      return;
    }

    if (editingId) {
      setEngagements((previous) =>
        previous.map((item) =>
          item.id === editingId
            ? {
                ...item,
                name,
                organization,
                scope,
              }
            : item
        )
      );
    } else {
      const engagement: Engagement = {
        id: makeId(),
        name: name.trim(),
        organization: organization.trim(),
        scope: scope.trim(),
        status: "Active",
        createdAt: new Date().toLocaleDateString(),
        assets: [],
        notes: [],
        tests: [],
        findings: [],
      };

      setEngagements((previous) => [
        engagement,
        ...previous,
      ]);

      setSelectedId(engagement.id);
    }

    resetEngagementForm();
    setActiveTab("Engagements");
  }

  function editEngagement(item: Engagement) {
    setEditingId(item.id);
    setName(item.name);
    setOrganization(item.organization);
    setScope(item.scope);
    setAuthorized(true);
    setShowEngagementForm(true);
    setActiveTab("Engagements");
  }

  function deleteEngagement(id: string) {
    const confirmed = window.confirm(
      "Delete this engagement and all its associated records?"
    );

    if (!confirmed) return;

    setEngagements((previous) =>
      previous.filter((item) => item.id !== id)
    );

    if (selectedId === id) setSelectedId("");
  }

  function updateSelected(
    updater: (item: Engagement) => Engagement
  ) {
    if (!selectedId) return;

    setEngagements((previous) =>
      previous.map((item) =>
        item.id === selectedId ? updater(item) : item
      )
    );
  }

  function addAsset(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!assetName.trim()) return;

    updateSelected((item) => ({
      ...item,
      assets: [
        ...item.assets,
        {
          id: makeId(),
          name: assetName.trim(),
          type: assetType,
          status: "Discovered",
        },
      ],
    }));

    setAssetName("");
  }

  function addNote(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!noteTitle.trim() || !noteContent.trim()) return;

    updateSelected((item) => ({
      ...item,
      notes: [
        ...item.notes,
        {
          id: makeId(),
          title: noteTitle.trim(),
          content: noteContent.trim(),
          category: noteCategory,
        },
      ],
    }));

    setNoteTitle("");
    setNoteContent("");
  }

  function addTest(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!testName.trim()) return;

    updateSelected((item) => ({
      ...item,
      tests: [
        ...item.tests,
        {
          id: makeId(),
          name: testName.trim(),
          status: "Planned",
          result: testResult.trim(),
        },
      ],
    }));

    setTestName("");
    setTestResult("");
  }

  function addFinding(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!findingTitle.trim() || !findingDescription.trim()) return;

    updateSelected((item) => ({
      ...item,
      findings: [
        ...item.findings,
        {
          id: makeId(),
          title: findingTitle.trim(),
          severity: findingSeverity,
          status: "Open",
          description: findingDescription.trim(),
        },
      ],
    }));

    setFindingTitle("");
    setFindingDescription("");
  }

  function removeRecord(
    field: "assets" | "notes" | "tests" | "findings",
    id: string
  ) {
    updateSelected((item) => ({
      ...item,
      [field]: item[field].filter((record) => record.id !== id),
    }));
  }

  function updateTestStatus(id: string, status: string) {
    updateSelected((item) => ({
      ...item,
      tests: item.tests.map((test) =>
        test.id === id ? { ...test, status } : test
      ),
    }));
  }

  function updateFindingStatus(id: string, status: string) {
    updateSelected((item) => ({
      ...item,
      findings: item.findings.map((finding) =>
        finding.id === id ? { ...finding, status } : finding
      ),
    }));
  }

  const stats = [
    {
      label: "Total Engagements",
      value: engagements.length,
      icon: "â—Ž",
    },
    {
      label: "Authorized Assets",
      value: totalAssets,
      icon: "âŒ–",
    },
    {
      label: "Tests Recorded",
      value: totalTests,
      icon: "âŒ˜",
    },
    {
      label: "Research Findings",
      value: totalFindings,
      icon: "â—‡",
    },
  ];

  return (
    <div className="mx-auto max-w-[1500px] space-y-8 p-5 md:p-9">

      <section className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-blue-400">
            SECURITY OPERATIONS
          </p>
          <h1 className="mt-2 text-3xl font-bold">
            Red Team Workspace
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400">
            Manage authorized security engagements, organize
            reconnaissance, track assets and document findings.
          </p>
        </div>

        <button
          onClick={() => {
            resetEngagementForm();
            setShowEngagementForm(true);
            setActiveTab("Engagements");
          }}
          className="rounded-lg bg-blue-600 px-5 py-3 text-xs font-semibold text-white hover:bg-blue-500"
        >
          + New Engagement
        </button>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => (
          <div key={item.label} className={cardClass}>
            <div className="flex items-center justify-between">
              <p className="text-xs text-slate-400">{item.label}</p>
              <span className="text-xl text-blue-400">{item.icon}</span>
            </div>
            <p className="mt-5 text-3xl font-bold tabular-nums">
              {String(item.value).padStart(2, "0")}
            </p>
            <p className="mt-2 text-[10px] text-slate-500">
              Workspace records
            </p>
          </div>
        ))}
      </section>

      <nav className="flex gap-2 overflow-x-auto border-b border-white/[0.08] pb-3">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`shrink-0 rounded-lg px-4 py-3 text-xs font-medium transition ${
              activeTab === tab
                ? "bg-blue-600/15 text-blue-400"
                : "text-slate-400 hover:bg-white/5 hover:text-white"
            }`}
          >
            {tab}
          </button>
        ))}
      </nav>

      {showEngagementForm && (
        <section className={cardClass}>
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="font-semibold">
                {editingId ? "Edit Engagement" : "Create Engagement"}
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Define the project and its authorized boundaries.
              </p>
            </div>
            <button
              onClick={resetEngagementForm}
              className="text-xs text-slate-400 hover:text-white"
            >
              Close
            </button>
          </div>

          <form onSubmit={saveEngagement} className="grid gap-5 md:grid-cols-2">
            <Field label="Engagement Name">
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Website Security Assessment"
                className={inputClass}
              />
            </Field>

            <Field label="Organization">
              <input
                required
                value={organization}
                onChange={(e) => setOrganization(e.target.value)}
                placeholder="Organization name"
                className={inputClass}
              />
            </Field>

            <div className="md:col-span-2">
              <Field label="Authorized Scope">
                <textarea
                  required
                  rows={4}
                  value={scope}
                  onChange={(e) => setScope(e.target.value)}
                  placeholder="List the domains, IP ranges and systems explicitly authorized for assessment."
                  className={inputClass}
                />
              </Field>
            </div>

            <label className="flex items-start gap-3 text-xs leading-5 text-slate-400 md:col-span-2">
              <input
                type="checkbox"
                checked={authorized}
                onChange={(e) => setAuthorized(e.target.checked)}
                className="mt-1 accent-blue-500"
              />
              I confirm that I have permission to assess the assets
              listed in this engagement scope.
            </label>

            <div className="flex gap-3 md:col-span-2">
              <button
                type="submit"
                disabled={!authorized}
                className="rounded-lg bg-blue-600 px-5 py-3 text-xs font-semibold text-white disabled:opacity-40"
              >
                {editingId ? "Save Changes" : "Create Engagement"}
              </button>

              <button
                type="button"
                onClick={resetEngagementForm}
                className="rounded-lg border border-white/10 px-5 py-3 text-xs text-slate-300"
              >
                Cancel
              </button>
            </div>
          </form>
        </section>
      )}

      {activeTab === "Overview" && (
        <section className="grid gap-5 xl:grid-cols-[1.4fr_1fr]">
          <div className={cardClass}>
            <h2 className="font-semibold">Assessment Workflow</h2>
            <p className="mt-1 text-xs text-slate-500">
              Your security assessment process
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {[
                ["01", "Engagement Setup", "Create the assessment"],
                ["02", "Scope Definition", "Define authorized boundaries"],
                ["03", "Reconnaissance", "Organize research"],
                ["04", "Attack Surface", "Track discovered assets"],
                ["05", "Security Testing", "Record test activities"],
                ["06", "Evidence & Findings", "Document and validate findings"],
                ["07", "Reporting", "Prepare assessment reports"],
              ].map(([number, title, description]) => (
                <div
                  key={number}
                  className="rounded-xl border border-white/[0.07] bg-[#080D1B] p-4"
                >
                  <span className="text-xs font-bold text-blue-400">
                    STEP {number}
                  </span>
                  <h3 className="mt-3 text-sm font-semibold">{title}</h3>
                  <p className="mt-2 text-xs text-slate-500">
                    {description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className={cardClass}>
            <h2 className="font-semibold">Recent Engagements</h2>
            <p className="mt-1 text-xs text-slate-500">
              Your latest assessment projects
            </p>

            <div className="mt-5 space-y-3">
              {engagements.slice(0, 5).map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setSelectedId(item.id);
                    setActiveTab("Engagements");
                  }}
                  className="w-full rounded-lg border border-white/[0.07] bg-[#080D1B] p-4 text-left hover:border-blue-500/30"
                >
                  <p className="text-sm font-semibold">{item.name}</p>
                  <p className="mt-1 text-xs text-slate-500">
                    {item.organization}
                  </p>
                </button>
              ))}

              {engagements.length === 0 && (
                <EmptyState
                  title="No engagements yet"
                  description="Create an engagement to begin organizing your assessment."
                />
              )}
            </div>
          </div>
        </section>
      )}

      {activeTab === "Engagements" && (
        <section className={cardClass}>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div>
              <h2 className="font-semibold">Engagement Management</h2>
              <p className="mt-1 text-xs text-slate-500">
                Create, review, edit and manage assessments.
              </p>
            </div>

            <button
              onClick={() => {
                resetEngagementForm();
                setShowEngagementForm(true);
              }}
              className="rounded-lg bg-blue-600 px-4 py-3 text-xs font-semibold text-white"
            >
              + Create Engagement
            </button>
          </div>

          <div className="mt-5 grid gap-3 md:grid-cols-[1fr_180px]">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search engagements..."
              className={inputClass}
            />

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className={inputClass}
            >
              <option>All</option>
              <option>Active</option>
              <option>Completed</option>
              <option>Paused</option>
            </select>
          </div>

          <div className="mt-5 space-y-3">
            {filteredEngagements.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-white/[0.08] bg-[#080D1B] p-5"
              >
                <div className="flex flex-col justify-between gap-4 md:flex-row">
                  <div>
                    <h3 className="font-semibold">{item.name}</h3>
                    <p className="mt-1 text-xs text-slate-400">
                      {item.organization}
                    </p>
                    <p className="mt-3 text-xs text-slate-500">
                      Created: {item.createdAt}
                    </p>
                  </div>

                  <span className="h-fit rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1.5 text-[10px] text-blue-400">
                    {item.status}
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap gap-2 border-t border-white/[0.07] pt-4">
                  <button
                    onClick={() => {
                      setSelectedId(item.id);
                      setActiveTab("Scope & Assets");
                    }}
                    className="rounded-lg bg-blue-600/15 px-3 py-2 text-xs text-blue-400"
                  >
                    Open Workspace
                  </button>

                  <button
                    onClick={() => editEngagement(item)}
                    className="rounded-lg border border-white/10 px-3 py-2 text-xs text-slate-300"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => {
                      setEngagements((previous) =>
                        previous.map((entry) =>
                          entry.id === item.id
                            ? {
                                ...entry,
                                status:
                                  entry.status === "Active"
                                    ? "Paused"
                                    : "Active",
                              }
                            : entry
                        )
                      );
                    }}
                    className="rounded-lg border border-white/10 px-3 py-2 text-xs text-slate-300"
                  >
                    {item.status === "Active" ? "Pause" : "Activate"}
                  </button>

                  <button
                    onClick={() => deleteEngagement(item.id)}
                    className="rounded-lg border border-red-500/20 px-3 py-2 text-xs text-red-400 hover:bg-red-500/10"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}

            {filteredEngagements.length === 0 && (
              <EmptyState
                title="No matching engagements"
                description="Create a new engagement or change your search and filter."
              />
            )}
          </div>
        </section>
      )}

      {activeTab === "Scope & Assets" && (
        <section className={cardClass}>
          <h2 className="font-semibold">Scope & Attack Surface</h2>
          <p className="mt-1 text-xs text-slate-500">
            Manage authorized assets for an engagement.
          </p>

          {!selected ? (
            <div className="mt-5">
              <EmptyState
                title="Select an engagement"
                description="Open an engagement from Engagement Management before adding its assets."
              />
            </div>
          ) : (
            <>
              <div className="mt-5 rounded-lg border border-blue-500/20 bg-blue-500/5 p-4">
                <p className="text-xs text-blue-400">
                  CURRENT ENGAGEMENT
                </p>
                <p className="mt-2 font-semibold">{selected.name}</p>
                <p className="mt-2 text-xs leading-5 text-slate-400">
                  {selected.scope}
                </p>
              </div>

              <form onSubmit={addAsset} className="mt-6 grid gap-3 md:grid-cols-[1fr_180px_auto]">
                <input
                  required
                  value={assetName}
                  onChange={(e) => setAssetName(e.target.value)}
                  placeholder="Authorized domain, IP or asset"
                  className={inputClass}
                />

                <select
                  value={assetType}
                  onChange={(e) => setAssetType(e.target.value)}
                  className={inputClass}
                >
                  <option>Domain</option>
                  <option>IP Address</option>
                  <option>Web Application</option>
                  <option>API</option>
                  <option>Network Asset</option>
                  <option>Other</option>
                </select>

                <button className="rounded-lg bg-blue-600 px-4 py-3 text-xs font-semibold text-white">
                  Add Asset
                </button>
              </form>

              <div className="mt-6 space-y-3">
                {selected.assets.map((asset) => (
                  <div key={asset.id} className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-white/10 bg-[#080D1B] p-4">
                    <div>
                      <p className="text-sm font-medium">{asset.name}</p>
                      <p className="mt-1 text-xs text-slate-500">{asset.type}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-blue-400">{asset.status}</span>
                      <button onClick={() => removeRecord("assets", asset.id)} className="text-xs text-red-400">Remove</button>
                    </div>
                  </div>
                ))}

                {selected.assets.length === 0 && (
                  <EmptyState
                    title="No assets recorded"
                    description="Add an asset that falls within the explicitly authorized scope."
                  />
                )}
              </div>
            </>
          )}
        </section>
      )}

      {activeTab === "Reconnaissance" && (
  <section className={cardClass}>
    <h2 className="font-semibold">Reconnaissance Workspace</h2>
    <p className="mt-1 text-xs text-slate-500">
      Organise asset-linked research and record verifiable observations.
    </p>

    {!selected ? (
      <div className="mt-5">
        <EmptyState title="Select an engagement" description="Choose an engagement before recording research." />
      </div>
    ) : (
      <>
        <div className="mt-5 rounded-lg border border-blue-500/20 bg-blue-500/5 p-4">
          <p className="text-xs text-blue-400">ACTIVE ENGAGEMENT</p>
          <p className="mt-2 font-semibold">{selected.name}</p>
          <p className="mt-1 text-xs text-slate-400">{selected.assets.length} recorded assets</p>
        </div>

        <form onSubmit={addNote} className="mt-6 grid gap-4 md:grid-cols-2">
          <Field label="Observation Title">
            <input required value={noteTitle} onChange={e => setNoteTitle(e.target.value)} placeholder="e.g. DNS configuration observed" className={inputClass} />
          </Field>

          <Field label="Research Category">
            <select value={noteCategory} onChange={e => setNoteCategory(e.target.value)} className={inputClass}>
              <option>General</option>
              <option>DNS</option>
              <option>Technology</option>
              <option>HTTP</option>
              <option>Web Application</option>
              <option>Infrastructure</option>
              <option>Other</option>
            </select>
          </Field>

          <Field label="Related Asset">
            <select value={noteAsset} onChange={e => setNoteAsset(e.target.value)} className={inputClass}>
              <option value="">Not linked to an asset</option>
              {selected.assets.map(asset => <option key={asset.id} value={asset.name}>{asset.name}</option>)}
            </select>
          </Field>

          <Field label="Evidence Source">
            <input value={noteSource} onChange={e => setNoteSource(e.target.value)} placeholder="e.g. Official documentation or lab result" className={inputClass} />
          </Field>

          <Field label="Confidence">
            <select value={noteConfidence} onChange={e => setNoteConfidence(e.target.value)} className={inputClass}>
              <option>Unverified</option>
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>
          </Field>

          <div className="md:col-span-2">
            <Field label="Observation Details">
              <textarea required rows={4} value={noteContent} onChange={e => setNoteContent(e.target.value)} placeholder="Record what you observed, how it was obtained and any relevant context..." className={inputClass} />
            </Field>
          </div>

          <div className="md:col-span-2">
            <button className="rounded-lg bg-blue-600 px-5 py-3 text-xs font-semibold text-white">Save Research Observation</button>
          </div>
        </form>

        <div className="mt-8 border-t border-white/10 pt-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-semibold">Research History</h3>
            <span className="text-xs text-slate-500">{selected.notes.length} observations</span>
          </div>

          <input value={noteSearch} onChange={e => setNoteSearch(e.target.value)} placeholder="Search research history..." className={`${inputClass} mt-4`} />

          <div className="mt-4 space-y-3">
            {selected.notes.filter(note => `${note.title} ${note.content} ${note.category} ${note.asset || ""}`.toLowerCase().includes(noteSearch.toLowerCase())).map(note => (
              <div key={note.id} className="rounded-lg border border-white/10 bg-[#080D1B] p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="text-sm font-semibold">{note.title}</h3>
                  <button onClick={() => removeRecord("notes", note.id)} className="text-xs text-red-400">Delete</button>
                </div>
                <div className="mt-3 flex flex-wrap gap-2 text-xs">
                  <span className="rounded bg-blue-500/10 px-2 py-1 text-blue-400">{note.category}</span>
                  <span className="rounded bg-white/5 px-2 py-1 text-slate-300">{note.confidence || "Legacy observation"}</span>
                </div>
                <p className="mt-3 text-xs text-slate-400">Asset: {note.asset || "Not linked"}</p>
                <p className="mt-1 text-xs text-slate-500">Source: {note.source || "Not recorded"}</p>
                <p className="mt-1 text-xs text-slate-500">Recorded: {note.createdAt || "Previously saved"}</p>
                <p className="mt-3 whitespace-pre-wrap text-xs leading-6 text-slate-300">{note.content}</p>
              </div>
            ))}
            {selected.notes.length === 0 && <EmptyState title="No research yet" description="Save your first observation to begin building research history." />}
          </div>
        </div>
      </>
    )}
  </section>
)}{activeTab === "Security Testing" && (
        <section className={cardClass}>
          <h2 className="font-semibold">Security Testing Tracker</h2>
          <p className="mt-1 text-xs text-slate-500">
            Organize and document authorized security test cases.
          </p>

          {!selected ? (
            <div className="mt-5">
              <EmptyState
                title="Select an engagement"
                description="Choose an engagement before recording testing activities."
              />
            </div>
          ) : (
            <>
              <div className="mt-5 rounded-lg border border-white/10 bg-[#080D1B] p-4">
                <p className="text-xs text-blue-400">CURRENT ENGAGEMENT</p>
                <p className="mt-2 text-sm font-semibold">{selected.name}</p>
              </div>

              <form onSubmit={addTest} className="mt-5 space-y-4">
                <Field label="Test Case">
                  <input
                    required
                    value={testName}
                    onChange={(e) => setTestName(e.target.value)}
                    placeholder="e.g. Access control review"
                    className={inputClass}
                  />
                </Field>

                <Field label="Testing Notes">
                  <textarea
                    rows={3}
                    value={testResult}
                    onChange={(e) => setTestResult(e.target.value)}
                    placeholder="Record the objective and observations..."
                    className={inputClass}
                  />
                </Field>

                <button className="rounded-lg bg-blue-600 px-5 py-3 text-xs font-semibold text-white">
                  Add Test Case
                </button>
              </form>

              <div className="mt-7 space-y-3">
                {selected.tests.map((test) => (
                  <div key={test.id} className="rounded-lg border border-white/10 bg-[#080D1B] p-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <h3 className="text-sm font-semibold">{test.name}</h3>
                      <button onClick={() => removeRecord("tests", test.id)} className="text-xs text-red-400">Delete</button>
                    </div>
                    <select
                      value={test.status}
                      onChange={(e) => updateTestStatus(test.id, e.target.value)}
                      className={`${inputClass} mt-3 max-w-xs`}
                    >
                      <option>Planned</option>
                      <option>In Progress</option>
                      <option>Completed</option>
                      <option>Blocked</option>
                    </select>
                    {test.result && (
                      <p className="mt-3 text-xs leading-5 text-slate-400">{test.result}</p>
                    )}
                  </div>
                ))}

                {selected.tests.length === 0 && (
                  <EmptyState
                    title="No test cases"
                    description="Add an authorized test case to track your assessment work."
                  />
                )}
              </div>
            </>
          )}
        </section>
      )}

      {activeTab === "Findings" && (
        <section className={cardClass}>
          <h2 className="font-semibold">Evidence & Findings</h2>
          <p className="mt-1 text-xs text-slate-500">
            Document, classify and validate assessment findings.
          </p>

          {!selected ? (
            <div className="mt-5">
              <EmptyState
                title="Select an engagement"
                description="Choose an engagement before documenting findings."
              />
            </div>
          ) : (
            <>
              <div className="mt-5 rounded-lg border border-white/10 bg-[#080D1B] p-4">
                <p className="text-xs text-blue-400">CURRENT ENGAGEMENT</p>
                <p className="mt-2 text-sm font-semibold">{selected.name}</p>
              </div>

              <form onSubmit={addFinding} className="mt-5 space-y-4">
                <Field label="Finding Title">
                  <input
                    required
                    value={findingTitle}
                    onChange={(e) => setFindingTitle(e.target.value)}
                    placeholder="Finding title"
                    className={inputClass}
                  />
                </Field>

                <Field label="Severity">
                  <select
                    value={findingSeverity}
                    onChange={(e) => setFindingSeverity(e.target.value)}
                    className={inputClass}
                  >
                    <option>Critical</option>
                    <option>High</option>
                    <option>Medium</option>
                    <option>Low</option>
                    <option>Informational</option>
                  </select>
                </Field>

                <Field label="Description & Evidence Reference">
                  <textarea
                    required
                    rows={4}
                    value={findingDescription}
                    onChange={(e) => setFindingDescription(e.target.value)}
                    placeholder="Describe the observation and reference any securely stored supporting evidence..."
                    className={inputClass}
                  />
                </Field>

                <button className="rounded-lg bg-blue-600 px-5 py-3 text-xs font-semibold text-white">
                  Record Finding
                </button>
              </form>

              <div className="mt-7 space-y-3">
                {selected.findings.map((finding) => (
                  <div key={finding.id} className="rounded-lg border border-white/10 bg-[#080D1B] p-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <h3 className="text-sm font-semibold">{finding.title}</h3>
                      <button onClick={() => removeRecord("findings", finding.id)} className="text-xs text-red-400">Delete</button>
                    </div>
                    <div className="mt-3 flex flex-wrap items-center gap-3">
                      <span className="text-xs text-blue-400">{finding.severity}</span>
                      <select
                        value={finding.status}
                        onChange={(e) => updateFindingStatus(finding.id, e.target.value)}
                        className="rounded-lg border border-white/10 bg-[#0D1424] px-3 py-2 text-xs text-white"
                      >
                        <option>Open</option>
                        <option>Under Review</option>
                        <option>Validated</option>
                        <option>Resolved</option>
                        <option>False Positive</option>
                      </select>
                    </div>
                    <p className="mt-3 whitespace-pre-wrap text-xs leading-6 text-slate-400">{finding.description}</p>
                  </div>
                ))}

                {selected.findings.length === 0 && (
                  <EmptyState
                    title="No findings recorded"
                    description="Validated assessment observations will appear here."
                  />
                )}
              </div>
            </>
          )}
        </section>
      )}

      <footer className="border-t border-white/[0.07] pt-5 text-[10px] text-slate-500">
        PROBEFORGE Â· RED TEAM OPERATIONS Â· AUTHORIZED ASSESSMENTS ONLY
      </footer>
    </div>
  );
}
