import { useEffect, useMemo, useState } from "react";
import { Badge } from "../components/Badge";
import { Card } from "../components/Card";
import { fetchCurrentFwi } from "../lib/api";
import type { FwiCurrentResponse } from "../lib/types";

function ratingToSeverity(rating: FwiCurrentResponse["rating"]) {
  if (rating === "critical" || rating === "advisory" || rating === "test") {
    return rating;
  }
  return "unknown" as const;
}

export function HomePage() {
  const [data, setData] = useState<FwiCurrentResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    fetchCurrentFwi()
      .then((d) => {
        if (!mounted) return;
        setData(d);
        setError(null);
      })
      .catch((e: unknown) => {
        if (!mounted) return;
        setError(e instanceof Error ? e.message : "Failed to load FWI");
      })
      .finally(() => {
        if (!mounted) return;
        setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  const severity = useMemo(
    () => (data ? ratingToSeverity(data.rating) : "unknown"),
    [data]
  );

  return (
    <div className="grid gap-5 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <Card
          title="Current Fire Weather Index (FWI)"
          subtitle="Shown for your current region (prototype: backend returns mock data)."
          right={<Badge severity={severity} />}
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-900/5">
              <div className="text-xs font-semibold uppercase tracking-wide text-slate-600">
                Region
              </div>
              <div className="mt-1 text-lg font-semibold">
                {loading ? "Loading…" : data?.region ?? "—"}
              </div>
            </div>
            <div className="rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-900/5">
              <div className="text-xs font-semibold uppercase tracking-wide text-slate-600">
                FWI score
              </div>
              <div className="mt-1 text-3xl font-bold">
                {loading ? "…" : data?.fwi ?? "—"}
              </div>
              <div className="mt-1 text-xs text-slate-600">
                {error ? (
                  <span className="font-semibold text-red-700">{error}</span>
                ) : data?.updatedAt ? (
                  <>Updated {new Date(data.updatedAt).toLocaleString()}</>
                ) : (
                  "—"
                )}
              </div>
            </div>
          </div>

          <div className="mt-4 rounded-2xl bg-white p-4 ring-1 ring-slate-900/5">
            <div className="text-sm font-semibold">What this will become</div>
            <div className="mt-1 text-sm text-slate-600">
              The backend will ingest transmitter CSV data (433 MHz), compute the
              official Canadian FWI components, and return a region-specific
              score and severity band for display here.
            </div>
          </div>
        </Card>
      </div>

      <div className="lg:col-span-1">
        <Card title="Quick actions" subtitle="Prototype UI helpers.">
          <div className="grid gap-3">
            <a
              href="/news"
              className="rounded-2xl bg-sky-600 px-4 py-3 text-sm font-semibold text-white shadow-soft transition hover:bg-sky-700"
            >
              View Neighborhood Wildfire News
            </a>
            <a
              href="/articles"
              className="rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-slate-900 ring-1 ring-slate-900/10 transition hover:bg-slate-50"
            >
              Browse Articles
            </a>
            <div className="rounded-2xl bg-slate-50 px-4 py-3 text-xs text-slate-600 ring-1 ring-slate-900/5">
              Tip: in dev, the frontend proxies <code>/api</code> calls to the
              backend on port 5174.
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

