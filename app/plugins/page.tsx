"use client";

import { useState, useEffect, useMemo } from "react";

type NpmPackage = {
  package: {
    name: string;
    version: string;
    description: string;
    date: string;
    links: { npm: string; repository?: string };
    publisher: { username: string };
    keywords?: string[];
  };
  score: { detail: { popularity: number } };
};

export default function PluginsPage() {
  const [packages, setPackages] = useState<NpmPackage[]>([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState<"date" | "name" | "popularity">("date");
  const [order, setOrder] = useState<"asc" | "desc">("desc");

  useEffect(() => {
    const fetchPlugins = async () => {
      try {
        const res = await fetch(
          "https://registry.npmjs.org/-/v1/search?text=keywords:milkee-plugin&size=100",
        );
        const data = await res.json();
        setPackages(data.objects);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchPlugins();
  }, []);

  const sortedPackages = useMemo(() => {
    const sorted = [...packages].sort((a, b) => {
      let valA: string | number, valB: string | number;
      if (sortBy === "date") {
        valA = new Date(a.package.date).getTime();
        valB = new Date(b.package.date).getTime();
      } else if (sortBy === "name") {
        valA = a.package.name;
        valB = b.package.name;
        return order === "asc"
          ? valA.localeCompare(valB)
          : valB.localeCompare(valA);
      } else {
        valA = a.score.detail.popularity;
        valB = b.score.detail.popularity;
      }
      return order === "asc" ? valA - valB : valB - valA;
    });
    return sorted;
  }, [packages, sortBy, order]);

  return (
    <main className="max-w-4xl mx-auto p-6">
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-bold text-coffee-dark mb-2">
          Plugin Library
        </h1>
        <p className="text-coffee-light">
          Extend Milkee with community packages.
        </p>
      </div>

      <div className="bg-milk-cream p-4 rounded-xl shadow-sm border border-milk-dark flex flex-wrap gap-4 items-center justify-between mb-8">
        <div className="flex gap-4 items-center">
          <label className="font-bold text-coffee text-sm uppercase tracking-wide">
            Sort By:
          </label>
          <select
            value={sortBy}
            onChange={(e) =>
              setSortBy(e.target.value as "date" | "name" | "popularity")
            }
            className="bg-white border border-milk-dark text-coffee rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-coffee-light"
          >
            <option value="date">Recently Updated</option>
            <option value="name">Name (A-Z)</option>
            <option value="popularity">Popularity</option>
          </select>
        </div>

        <div className="flex gap-4 items-center">
          <label className="font-bold text-coffee text-sm uppercase tracking-wide">
            Order:
          </label>
          <div className="flex bg-white rounded border border-milk-dark overflow-hidden">
            <button
              onClick={() => setOrder("asc")}
              className={`px-3 py-2 ${order === "asc" ? "bg-coffee text-milk" : "text-coffee hover:bg-milk-cream"}`}
            >
              Asc ↑
            </button>
            <button
              onClick={() => setOrder("desc")}
              className={`px-3 py-2 ${order === "desc" ? "bg-coffee text-milk" : "text-coffee hover:bg-milk-cream"}`}
            >
              Desc ↓
            </button>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-20 text-coffee-light animate-pulse">
          Brewing list... ☕
        </div>
      ) : (
        <div className="grid gap-4">
          {sortedPackages.map((pkg) => (
            <div
              key={pkg.package.name}
              className="bg-white border border-milk-dark p-6 rounded-xl hover:shadow-lg transition-shadow duration-200 flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4"
            >
              <div>
                <div className="flex items-baseline gap-3 mb-1">
                  <a
                    href={pkg.package.links.npm}
                    target="_blank"
                    rel="noreferrer"
                    className="text-2xl font-bold text-coffee hover:underline decoration-coffee-light decoration-2"
                  >
                    {pkg.package.name}
                  </a>
                  <span className="bg-milk-cream text-coffee-light text-xs px-2 py-1 rounded-full font-mono">
                    v{pkg.package.version}
                  </span>
                </div>
                <p className="text-coffee mb-3">{pkg.package.description}</p>
                <div className="flex flex-wrap gap-2 text-sm text-coffee-light">
                  <span className="flex items-center gap-1">
                    👤 {pkg.package.publisher.username}
                  </span>
                  <span className="flex items-center gap-1">
                    📅 {new Date(pkg.package.date).toLocaleDateString()}
                  </span>
                </div>
              </div>

              <a
                href={pkg.package.links.npm}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 bg-coffee text-milk rounded-lg text-sm font-bold hover:bg-coffee-light transition self-start sm:self-center shrink-0"
              >
                View on npm
              </a>
            </div>
          ))}

          {sortedPackages.length === 0 && (
            <p className="text-center text-coffee-light py-10">
              No plugins found.
            </p>
          )}
        </div>
      )}
    </main>
  );
}
