"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AlertTriangle, CalendarClock, ChevronDown, HelpCircle, Landmark, MapPin, Search, Sprout, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/utils";
import { useSchemeText } from "@/lib/useSchemeText";
import { translateCrop } from "@/lib/schemesTranslations";
import { translateFertilizerText } from "@/lib/fertilizerTranslations";
import {
  describeError, fetchRecommendations, isAbort, searchSchemes,
  type Recommendations, type SchemeSummary,
} from "@/lib/schemes";
import { SchemeCard } from "@/components/schemes/SchemeCard";
import { AnswersPanel } from "@/components/schemes/AnswersPanel";

function SkeletonBlock({ className }: { className?: string }) {
  return <div className={cn("animate-pulse rounded-2xl bg-gray-200/70", className)} />;
}

function SectionTitle({ children, count }: { children: React.ReactNode; count?: number }) {
  return (
    <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-gray-900">
      {children}
      {count !== undefined && <span className="rounded-full bg-gray-100 px-2 py-0.5 text-sm font-semibold text-gray-600">{count}</span>}
    </h2>
  );
}

export default function SchemesPage() {
  const { tr, language } = useSchemeText();
  const [recs, setRecs] = useState<Recommendations | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);   // "" = failed without a server message
  const [reloadKey, setReloadKey] = useState(0);

  const [q, setQ] = useState("");
  const [found, setFound] = useState<{ q: string; items: SchemeSummary[] } | null>(null);
  const [searchError, setSearchError] = useState<string | null>(null);

  const [panelOpen, setPanelOpen] = useState(false);
  const [showNotEligible, setShowNotEligible] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  // Initial load (and "Try again"). The flag stops a late response from touching an unmounted page.
  useEffect(() => {
    let alive = true;
    fetchRecommendations()
      .then((r) => { if (alive) { setRecs(r); setError(null); } })
      .catch((e) => { if (alive) setError(describeError(e, "")); })
      .finally(() => { if (alive) setLoading(false); });
    return () => { alive = false; };
  }, [reloadKey]);

  const retry = () => { setLoading(true); setError(null); setReloadKey((k) => k + 1); };
  // After the farmer saves answers: refresh quietly, without blanking the page.
  const refreshQuietly = () => { fetchRecommendations().then(setRecs).catch(() => undefined); };

  // Debounced, cancellable search.
  const query = q.trim();
  const searching = query.length >= 2 && found?.q !== query && searchError === null;
  const results = query.length >= 2 && found?.q === query ? found.items : null;
  useEffect(() => {
    if (query.length < 2) return;
    const ctrl = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const items = await searchSchemes(query, ctrl.signal);
        setSearchError(null);
        setFound({ q: query, items });
      } catch (e) {
        if (!isAbort(e)) setSearchError(describeError(e, "Search failed. Please try again."));
      }
    }, 300);
    return () => { clearTimeout(timer); ctrl.abort(); };
  }, [query]);

  const openPanel = () => {
    setPanelOpen(true);
    setTimeout(() => panelRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
  };

  const ctx = recs?.profile.context;
  const nApply = recs?.recommended.length ?? 0;
  const closingSoon = (recs?.analysis.upcoming_deadlines ?? []).filter((d) => d.status === "closing_soon").slice(0, 2);
  const canAnswerMore = !!recs && (recs.need_info.length > 0 || recs.profile.completeness < 100);

  return (
    <div className="min-h-full bg-gradient-to-b from-green-50/60 via-white to-white">
      <div className="mx-auto max-w-4xl px-4 py-6 md:px-8 md:py-8">
        <header className="mb-5">
          <div className="mb-2 flex items-center gap-2">
            <div className="rounded-xl bg-green-100 p-2 text-green-700"><Landmark size={21} aria-hidden /></div>
            <span className="text-sm font-medium text-green-700">{tr("Government schemes")}</span>
          </div>
          <h1>{tr("Schemes for you")}</h1>
          <p className="mt-1.5 text-base text-gray-600">{tr("Money, loans and help you can get for your farm.")}</p>
        </header>

        {/* Search */}
        <div className="relative mb-6">
          <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} aria-hidden />
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={tr("Search a scheme: PM-KISAN, insurance, loan…")}
            aria-label={tr("Search schemes")}
            className="h-12 w-full rounded-2xl border border-gray-200 bg-white pl-11 pr-11 text-base shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          {q && (
            <button type="button" onClick={() => setQ("")} aria-label={tr("Clear search")}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-gray-400 hover:bg-gray-100">
              <X size={16} aria-hidden />
            </button>
          )}
        </div>

        {query.length >= 2 ? (
          <section aria-live="polite">
            {searching && <SkeletonBlock className="h-32" />}
            {searchError && <p className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{tr(searchError)}</p>}
            {results && results.length === 0 && !searching && (
              <Card className="p-6 text-center">
                <p className="font-semibold text-gray-900">{tr("No scheme matched your search.")}</p>
                <p className="mt-1 text-sm text-gray-500">{tr("Try words like insurance, loan, pension or drip.")}</p>
              </Card>
            )}
            {results && results.length > 0 && (
              <>
                <SectionTitle count={results.length}>{tr("Search results")}</SectionTitle>
                <div className="grid gap-3 md:grid-cols-2">{results.map((s) => <SchemeCard key={s.id} scheme={s} />)}</div>
              </>
            )}
          </section>
        ) : loading ? (
          <div className="space-y-4" aria-busy="true"><SkeletonBlock className="h-28" /><SkeletonBlock className="h-36" /><SkeletonBlock className="h-36" /></div>
        ) : error !== null ? (
          <Card className="p-6 text-center">
            <AlertTriangle className="mx-auto mb-2 text-red-500" aria-hidden />
            <p className="text-gray-800">{error ? tr(error) : tr("Could not load schemes. Please check your connection and try again.")}</p>
            <Button className="mt-4" onClick={retry}>{tr("Try again")}</Button>
          </Card>
        ) : recs && ctx ? (
          <div className="space-y-7">
            {/* One clear sentence + the facts we used */}
            <Card className="border-green-200 bg-green-50/60 p-5">
              <p className="text-xl font-bold leading-snug text-green-950 md:text-2xl">
                {nApply === 0 ? tr("We could not confirm any scheme for you yet.")
                  : nApply === 1 ? tr("1 scheme you can apply for")
                  : tr("{n} schemes you can apply for", { n: nApply })}
              </p>
              <div className="mt-3 flex flex-wrap gap-2 text-sm">
                {ctx.state && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-white px-3 py-1.5 text-gray-700">
                    <MapPin size={14} className="text-green-600" aria-hidden />
                    {[ctx.district, translateFertilizerText(ctx.state, language)].filter(Boolean).join(", ")}
                  </span>
                )}
                {ctx.crops.length > 0 && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-white px-3 py-1.5 text-gray-700">
                    <Sprout size={14} className="text-green-600" aria-hidden />
                    {ctx.crops.map((c) => translateCrop(c, language)).join(", ")}
                  </span>
                )}
                {ctx.land_acres !== null && (
                  <span className="rounded-full border border-gray-200 bg-white px-3 py-1.5 text-gray-700">
                    {ctx.land_acres} {tr("acres")}{ctx.land_class ? ` · ${tr(`${ctx.land_class.replace("_", "-")} farmer`)}` : ""}
                  </span>
                )}
              </div>
              {(!ctx.state || ctx.crops.length === 0) && (
                <p className="mt-3 text-sm text-amber-800">
                  {tr("Add your farm and location in Profile so we can find schemes for you.")}{" "}
                  <Link href="/app/profile" className="font-semibold underline">{tr("Go to Profile")}</Link>
                </p>
              )}
              {recs.warnings.map((w) => <p key={w} className="mt-3 flex items-center gap-2 text-sm text-amber-800"><AlertTriangle size={15} aria-hidden />{tr(w)}</p>)}
            </Card>

            {/* Only the urgent deadlines, nothing else */}
            {closingSoon.length > 0 && (
              <Card className="border-red-200 bg-red-50 p-4">
                <h2 className="mb-2 flex items-center gap-2 text-base font-bold text-red-800"><CalendarClock size={18} aria-hidden />{tr("Closing soon")}</h2>
                <ul className="space-y-1.5 text-base">
                  {closingSoon.map((d) => (
                    <li key={d.id}>
                      <Link href={`/app/schemes/${d.id}`} className="font-semibold text-red-900 underline">{tr(d.name)}</Link>
                      <span className="ml-2 text-red-800">{tr(d.label)}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            )}

            {recs.recommended.length > 0 && (
              <section>
                <SectionTitle count={recs.recommended.length}>{tr("Apply for these")}</SectionTitle>
                <div className="grid gap-3 md:grid-cols-2">{recs.recommended.map((s) => <SchemeCard key={s.id} scheme={s} />)}</div>
              </section>
            )}

            {recs.need_info.length > 0 && (
              <section>
                <SectionTitle count={recs.need_info.length}>{tr("You may also qualify")}</SectionTitle>
                <div className="grid gap-3 md:grid-cols-2">{recs.need_info.map((s) => <SchemeCard key={s.id} scheme={s} />)}</div>
              </section>
            )}

            {/* Questions: one clear button, the form opens only when asked */}
            <section ref={panelRef} className="scroll-mt-20 space-y-3">
              {canAnswerMore && !panelOpen && (
                <button type="button" onClick={openPanel}
                  className="flex w-full items-center gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-left text-base font-semibold text-amber-900 hover:bg-amber-100">
                  <HelpCircle size={22} className="shrink-0" aria-hidden />
                  <span className="flex-1">{tr("Answer a few questions to find more schemes")}</span>
                </button>
              )}
              {panelOpen && <AnswersPanel open onToggle={() => setPanelOpen(false)} onSaved={refreshQuietly} />}
            </section>

            {recs.not_eligible.length > 0 && (
              <section>
                <button type="button" onClick={() => setShowNotEligible((v) => !v)} aria-expanded={showNotEligible}
                  className="mb-3 flex items-center gap-2 text-xl font-bold text-gray-900">
                  {tr("Not for you right now")}
                  <span className="rounded-full bg-gray-100 px-2 py-0.5 text-sm font-semibold text-gray-600">{recs.not_eligible.length}</span>
                  <ChevronDown className={cn("text-gray-400 transition-transform", showNotEligible && "rotate-180")} size={20} aria-hidden />
                </button>
                {showNotEligible && <div className="grid gap-3 md:grid-cols-2">{recs.not_eligible.map((s) => <SchemeCard key={s.id} scheme={s} />)}</div>}
              </section>
            )}

            <p className="border-t border-gray-100 pt-4 text-xs leading-relaxed text-gray-500">{tr(recs.disclaimer)}</p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
