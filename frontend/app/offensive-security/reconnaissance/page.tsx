"use client";

import { useEffect, useMemo, useState } from "react";

type Asset = {
  id: string;
  value: string;
  type: string;
  scope: "In Scope" | "Out of Scope" | "Needs Review";
  technology: string;
  notes: string;
  createdAt: string;
};

const STORAGE_KEY = "probeforge-recon-assets";

export default function ReconnaissancePage() {
  const [assets, setAssets] = useState<Asset[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [value, setValue] = useState("");
  const [type, setType] = useState("Domain");
  const [scope, setScope] = useState<Asset["scope"]>("Needs Review");
  const [technology, setTechnology] = useState("");
  const [notes, setNotes] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) setAssets(JSON.parse(saved));
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(assets));
    }
  }, [assets, loaded]);

  const filteredAssets = useMemo(
    () =>
      assets.filter((asset) =>
        `${asset.value} ${asset.type} ${asset.technology}`
          .toLowerCase()
          .includes(search.toLowerCase())
      ),
    [assets, search]
  );

  const addAsset = () => {
    if (!value.trim()) return;

    const newAsset: Asset = {
      id: crypto.randomUUID(),
      value: value.trim(),
      type,
      scope,
      technology: technology.trim() || "Not identified",
      notes: notes.trim(),
      createdAt: new Date().toLocaleString(),
    };

    setAssets((current) => [newAsset, ...current]);
    setValue("");
    setTechnology("");
    setNotes("");
    setScope("Needs Review");
  };

  const deleteAsset = (id: string) => {
    setAssets((current) => current.filter((asset) => asset.id !== id));
  };

  const updateScope = (id: string, nextScope: Asset["scope"]) => {
    setAssets((current) =>
      current.map((asset) =>
        asset.id === id ? { ...asset, scope: nextScope } : asset
      )
    );
  };

  const inScope = assets.filter((asset) => asset.scope === "In Scope").length;
  const outScope = assets.filter(
    (asset) => asset.scope === "Out of Scope"
  ).length;
  const review = assets.filter(
    (asset) => asset.scope === "Needs Review"
  ).length;

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm text-blue-400">OFFENSIVE SECURITY / RECON</p>
        <h1 className="mt-2 text-3xl font-bold">Reconnaissance</h1>
        <p className="mt-2 text-sm text-slate-400">
          Organise discovered assets and verify their authorised scope before
          any testing begins.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Total Assets", count: assets.length },
          { label: "In Scope", count: inScope },
          { label: "Out of Scope", count: outScope },
          { label: "Needs Review", count: review },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-white/10 bg-white/[0.03] p-5"
          >
            <p className="text-sm text-slate-400">{item.label}</p>
            <p className="mt-3 text-3xl font-bold">{item.count}</p>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-amber-400/20 bg-amber-400/5 p-4">
        <p className="font-semibold text-amber-300">Scope verification required</p>
        <p className="mt-1 text-sm text-slate-400">
          Only add assets you are authorised to research. Keep uncertain assets
          marked Needs Review. PROBEFORGE will not treat them as approved targets.
        </p>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_1.4fr]">
        <section className="rounded-xl border border-white/10 bg-white/[0.03] p-5">
          <h2 className="text-lg font-semibold">Add an asset</h2>
          <p className="mt-1 text-sm text-slate-400">
            Record an asset belonging to an authorised assessment or programme.
          </p>

          <div className="mt-5 space-y-4">
            <div>
              <label className="mb-2 block text-sm text-slate-300">
                Asset / Hostname
              </label>
              <input
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder="example.com"
                className="w-full rounded-lg border border-white/10 bg-[#080d20] px-3 py-3 text-sm outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-slate-300">
                Asset type
              </label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="w-full rounded-lg border border-white/10 bg-[#080d20] px-3 py-3 text-sm"
              >
                <option>Domain</option>
                <option>Subdomain</option>
                <option>Web Application</option>
                <option>API</option>
                <option>IP Address</option>
                <option>Network Asset</option>
                <option>Other</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm text-slate-300">
                Authorisation status
              </label>
              <select
                value={scope}
                onChange={(e) =>
                  setScope(e.target.value as Asset["scope"])
                }
                className="w-full rounded-lg border border-white/10 bg-[#080d20] px-3 py-3 text-sm"
              >
                <option>Needs Review</option>
                <option>In Scope</option>
                <option>Out of Scope</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm text-slate-300">
                Known technology
              </label>
              <input
                value={technology}
                onChange={(e) => setTechnology(e.target.value)}
                placeholder="e.g. Next.js, Nginx, PostgreSQL"
                className="w-full rounded-lg border border-white/10 bg-[#080d20] px-3 py-3 text-sm outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-slate-300">
                Notes
              </label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Where was this asset identified?"
                rows={3}
                className="w-full rounded-lg border border-white/10 bg-[#080d20] px-3 py-3 text-sm outline-none focus:border-blue-500"
              />
            </div>

            <button
              onClick={addAsset}
              disabled={!value.trim()}
              className="w-full rounded-lg bg-blue-600 px-4 py-3 font-semibold transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Add Asset
            </button>
          </div>
        </section>

        <section className="rounded-xl border border-white/10 bg-white/[0.03] p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold">Asset inventory</h2>
              <p className="mt-1 text-sm text-slate-400">
                Your recorded reconnaissance assets
              </p>
            </div>
            <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs text-blue-300">
              {assets.length} assets
            </span>
          </div>

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search assets..."
            className="mt-5 w-full rounded-lg border border-white/10 bg-[#080d20] px-3 py-3 text-sm outline-none focus:border-blue-500"
          />

          <div className="mt-4 space-y-3">
            {filteredAssets.length === 0 ? (
              <div className="rounded-lg border border-dashed border-white/10 p-8 text-center">
                <p className="font-medium text-slate-300">No assets found</p>
                <p className="mt-2 text-sm text-slate-500">
                  Add an authorised asset to start building your inventory.
                </p>
              </div>
            ) : (
              filteredAssets.map((asset) => (
                <div
                  key={asset.id}
                  className="rounded-lg border border-white/10 bg-[#080d20] p-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="font-semibold">{asset.value}</p>
                      <p className="mt-1 text-xs text-slate-500">
                        {asset.type} · {asset.createdAt}
                      </p>
                    </div>
                    <button
                      onClick={() => deleteAsset(asset.id)}
                      className="text-xs text-red-400 hover:text-red-300"
                    >
                      Delete
                    </button>
                  </div>

                  <p className="mt-3 text-sm text-slate-400">
                    Technology: {asset.technology}
                  </p>

                  {asset.notes && (
                    <p className="mt-2 text-sm text-slate-500">{asset.notes}</p>
                  )}

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    <span
                      className={`rounded-full px-3 py-1 text-xs ${
                        asset.scope === "In Scope"
                          ? "bg-green-500/10 text-green-400"
                          : asset.scope === "Out of Scope"
                            ? "bg-red-500/10 text-red-400"
                            : "bg-amber-500/10 text-amber-300"
                      }`}
                    >
                      {asset.scope}
                    </span>

                    <select
                      value={asset.scope}
                      onChange={(e) =>
                        updateScope(
                          asset.id,
                          e.target.value as Asset["scope"]
                        )
                      }
                      className="rounded-lg border border-white/10 bg-[#111a32] px-2 py-2 text-xs"
                      aria-label={`Update scope for ${asset.value}`}
                    >
                      <option>Needs Review</option>
                      <option>In Scope</option>
                      <option>Out of Scope</option>
                    </select>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </div>
    </div>
  );
}