
"use client";

import { useEffect, useState } from "react";

type Programme = {
  id: number;
  name: string;
  platform: string;
  url: string;
  scope: string;
  exclusions: string;
  notes: string;
  status: "Active" | "Paused" | "Completed";
};

const STORAGE_KEY = "probeforge-bug-bounty";

const emptyForm = {
  name: "",
  platform: "HackerOne",
  url: "",
  scope: "",
  exclusions: "",
  notes: "",
  status: "Active" as Programme["status"],
};

export default function BugBountyPage() {
  const [programmes, setProgrammes] = useState<Programme[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [search, setSearch] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setProgrammes(JSON.parse(saved));
    } catch {
      console.error("Could not load saved bug bounty programmes.");
    } finally {
      setLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (loaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(programmes));
    }
  }, [programmes, loaded]);

  function updateField(
    field: keyof typeof emptyForm,
    value: string
  ) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function openNewForm() {
    setEditingId(null);
    setForm(emptyForm);
    setShowForm(true);
  }

  function openEditForm(programme: Programme) {
    setEditingId(programme.id);
    setForm({
      name: programme.name,
      platform: programme.platform,
      url: programme.url,
      scope: programme.scope,
      exclusions: programme.exclusions,
      notes: programme.notes,
      status: programme.status,
    });
    setShowForm(true);
  }

  function saveProgramme(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (editingId !== null) {
      setProgrammes((current) =>
        current.map((item) =>
          item.id === editingId ? { ...item, ...form } : item
        )
      );
    } else {
      const programme: Programme = {
        id: Date.now(),
        ...form,
      };
      setProgrammes((current) => [...current, programme]);
    }

    setForm(emptyForm);
    setEditingId(null);
    setShowForm(false);
  }

  function deleteProgramme(id: number) {
    if (!window.confirm("Delete this programme?")) return;
    setProgrammes((current) => current.filter((item) => item.id !== id));
  }

  const filteredProgrammes = programmes.filter((item) =>
    `${item.name} ${item.platform} ${item.status}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const activeCount = programmes.filter((p) => p.status === "Active").length;
  const pausedCount = programmes.filter((p) => p.status === "Paused").length;

  return (
    <main className="space-y-8">
      <section className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-blue-400">
            OFFENSIVE SECURITY / RESEARCH
          </p>
          <h1 className="mt-2 text-3xl font-bold">Bug Bounty Research</h1>
          <p className="mt-2 text-gray-400">
            Organise programmes, manage scope and track your security research.
          </p>
        </div>

        <button
          onClick={openNewForm}
          className="rounded-lg bg-blue-600 px-5 py-3 font-medium hover:bg-blue-500"
        >
          + Add programme
        </button>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-gray-800 bg-gray-900 p-5">
          <p className="text-sm text-gray-400">Total programmes</p>
          <p className="mt-2 text-3xl font-bold">{programmes.length}</p>
        </div>
        <div className="rounded-xl border border-gray-800 bg-gray-900 p-5">
          <p className="text-sm text-gray-400">Active</p>
          <p className="mt-2 text-3xl font-bold text-green-400">{activeCount}</p>
        </div>
        <div className="rounded-xl border border-gray-800 bg-gray-900 p-5">
          <p className="text-sm text-gray-400">Paused</p>
          <p className="mt-2 text-3xl font-bold text-yellow-400">{pausedCount}</p>
        </div>
      </section>

      {showForm && (
        <form
          onSubmit={saveProgramme}
          className="space-y-5 rounded-xl border border-gray-800 bg-gray-900 p-6"
        >
          <div>
            <h2 className="text-xl font-semibold">
              {editingId !== null ? "Edit programme" : "New programme"}
            </h2>
            <p className="mt-1 text-sm text-gray-400">
              Record the programme information and its published testing rules.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <label className="block text-sm text-gray-300">
              Programme name
              <input
                required
                value={form.name}
                onChange={(e) => updateField("name", e.target.value)}
                placeholder="Programme name"
                className="mt-2 w-full rounded-lg border border-gray-700 bg-gray-950 p-3"
              />
            </label>

            <label className="block text-sm text-gray-300">
              Platform
              <select
                value={form.platform}
                onChange={(e) => updateField("platform", e.target.value)}
                className="mt-2 w-full rounded-lg border border-gray-700 bg-gray-950 p-3"
              >
                <option>HackerOne</option>
                <option>Bugcrowd</option>
                <option>Intigriti</option>
                <option>YesWeHack</option>
                <option>Private programme</option>
                <option>Other</option>
              </select>
            </label>

            <label className="block text-sm text-gray-300 md:col-span-2">
              Programme URL
              <input
                type="url"
                value={form.url}
                onChange={(e) => updateField("url", e.target.value)}
                placeholder="https://..."
                className="mt-2 w-full rounded-lg border border-gray-700 bg-gray-950 p-3"
              />
            </label>

            <label className="block text-sm text-gray-300">
              In-scope assets
              <textarea
                required
                rows={5}
                value={form.scope}
                onChange={(e) => updateField("scope", e.target.value)}
                placeholder="Record only assets explicitly listed as in scope."
                className="mt-2 w-full rounded-lg border border-gray-700 bg-gray-950 p-3"
              />
            </label>

            <label className="block text-sm text-gray-300">
              Out-of-scope assets
              <textarea
                rows={5}
                value={form.exclusions}
                onChange={(e) => updateField("exclusions", e.target.value)}
                placeholder="Record excluded assets and restrictions."
                className="mt-2 w-full rounded-lg border border-gray-700 bg-gray-950 p-3"
              />
            </label>

            <label className="block text-sm text-gray-300">
              Research status
              <select
                value={form.status}
                onChange={(e) => updateField("status", e.target.value)}
                className="mt-2 w-full rounded-lg border border-gray-700 bg-gray-950 p-3"
              >
                <option>Active</option>
                <option>Paused</option>
                <option>Completed</option>
              </select>
            </label>

            <label className="block text-sm text-gray-300">
              Research notes
              <textarea
                rows={3}
                value={form.notes}
                onChange={(e) => updateField("notes", e.target.value)}
                placeholder="Programme rules, restrictions and reminders."
                className="mt-2 w-full rounded-lg border border-gray-700 bg-gray-950 p-3"
              />
            </label>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="submit"
              className="rounded-lg bg-blue-600 px-5 py-3 font-medium hover:bg-blue-500"
            >
              {editingId !== null ? "Save changes" : "Create programme"}
            </button>
            <button
              type="button"
              onClick={() => {
                setShowForm(false);
                setEditingId(null);
                setForm(emptyForm);
              }}
              className="rounded-lg border border-gray-700 px-5 py-3"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-semibold">Your programmes</h2>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search programmes..."
            className="rounded-lg border border-gray-700 bg-gray-900 px-4 py-2"
          />
        </div>

        {!loaded ? (
          <p className="text-sm text-gray-400">Loading saved programmes...</p>
        ) : filteredProgrammes.length === 0 ? (
          <div className="rounded-xl border border-dashed border-gray-700 p-10 text-center">
            <h3 className="text-lg font-medium">No programmes found</h3>
            <p className="mt-2 text-sm text-gray-400">
              Add a programme or change your search.
            </p>
          </div>
        ) : (
          filteredProgrammes.map((programme) => (
            <article
              key={programme.id}
              className="space-y-5 rounded-xl border border-gray-800 bg-gray-900 p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h3 className="text-lg font-semibold">{programme.name}</h3>
                  <p className="mt-1 text-sm text-gray-400">{programme.platform}</p>
                  {programme.url && (
                    <a
                      href={programme.url}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2 block break-all text-sm text-blue-400 hover:underline"
                    >
                      Open programme page ↗
                    </a>
                  )}
                </div>

                <span className="rounded-full bg-gray-800 px-3 py-1 text-xs text-gray-300">
                  {programme.status}
                </span>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-lg bg-gray-950 p-4">
                  <h4 className="text-sm font-medium text-green-400">In scope</h4>
                  <p className="mt-2 whitespace-pre-wrap text-sm text-gray-400">
                    {programme.scope}
                  </p>
                </div>
                <div className="rounded-lg bg-gray-950 p-4">
                  <h4 className="text-sm font-medium text-red-400">Out of scope</h4>
                  <p className="mt-2 whitespace-pre-wrap text-sm text-gray-400">
                    {programme.exclusions || "No exclusions recorded."}
                  </p>
                </div>
              </div>

              {programme.notes && (
                <div>
                  <h4 className="text-sm font-medium text-gray-300">Research notes</h4>
                  <p className="mt-2 whitespace-pre-wrap text-sm text-gray-400">
                    {programme.notes}
                  </p>
                </div>
              )}

              <div className="flex flex-wrap gap-4 border-t border-gray-800 pt-4">
                <button
                  onClick={() => openEditForm(programme)}
                  className="text-sm text-blue-400 hover:text-blue-300"
                >
                  Edit programme
                </button>
                <button
                  onClick={() => deleteProgramme(programme.id)}
                  className="text-sm text-red-400 hover:text-red-300"
                >
                  Delete programme
                </button>
              </div>
            </article>
          ))
        )}
      </section>

      <p className="text-xs text-gray-500">
        Programme data is stored in this browser for now. Always verify the
        current programme scope and rules on its official platform before testing.
      </p>
    </main>
  );
}
