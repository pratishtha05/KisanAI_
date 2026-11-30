"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  AlertTriangle, ArrowLeft, Building2, CalendarClock, CheckCircle2, ChevronDown, ExternalLink,
  FileText, Gift, HelpCircle, Phone, XCircle,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/utils";
import { useSchemeText } from "@/lib/useSchemeText";
import { formatSchemeDate } from "@/lib/schemesTranslations";
import { describeError, fetchScheme, type MissingInfo, type RuleResult, type SchemeDetail } from "@/lib/schemes";
import { AnswersPanel } from "@/components/schemes/AnswersPanel";
import { DeadlineChip, LimitedChip, VERDICT_TEXT, VerdictBadge } from "@/components/schemes/StatusBadge";

function Section({ title, icon, children }: { title: string; icon?: React.ReactNode; children: React.ReactNode }) {
  return (
    <Card className="p-4 md:p-6">
      <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-gray-900">{icon}{title}</h2>
      {children}
    </Card>
  );
}

function Bullets({ items, dot = "bg-green-500" }: { items: string[]; dot?: string }) {
  return (
    <ul className="space-y-2.5 text-base text-gray-800">
      {items.map((d) => (
        <li key={d} className="flex gap-2.5"><span className={cn("mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full", dot)} aria-hidden />{d}</li>
      ))}
    </ul>
  );
}

export default function SchemeDetailPage() {
  const { tr, language } = useSchemeText();
  const params = useParams<{ id: string }>();
  const id = Array.isArray(params.id) ? params.id[0] : params.id;

  const [scheme, setScheme] = useState<SchemeDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<{ text: string; notFound: boolean } | null>(null);
  const [reloadKey, setReloadKey] = useState(0);
  const [panelOpen, setPanelOpen] = useState(false);
  const [highlight, setHighlight] = useState<string[]>([]);
  const [have, setHave] = useState<Record<string, boolean>>({});

  useEffect(() => {
    let alive = true;
    fetchScheme(id)
      .then((s) => { if (alive) { setScheme(s); setError(null); } })
      .catch((e) => {
        if (!alive) return;
        const notFound = (e as { response?: { status?: number } })?.response?.status === 404;
        setError({ notFound, text: notFound ? "" : describeError(e, "") });
      })
      .finally(() => { if (alive) setLoading(false); });
    return () => { alive = false; };
  }, [id, reloadKey]);

  const retry = () => { setLoading(true); setError(null); setReloadKey((k) => k + 1); };
  const refreshQuietly = () => { fetchScheme(id).then(setScheme).catch(() => undefined); };

  const ask = (a: MissingInfo | null) => {
    if (!a) return null;
    if (a.kind === "question") {
      return (
        <button type="button" className="mt-1 text-base font-semibold text-green-700 underline"
          onClick={() => { setHighlight([a.field]); setPanelOpen(true); }}>
          {tr("Answer this question")}
        </button>
      );
    }
    return <Link href="/app/profile" className="mt-1 inline-block text-base font-semibold text-green-700 underline">{tr(a.label)}</Link>;
  };

  // One line per condition: a tick, a cross or a question mark. The long explanations are left out on purpose.
  const renderRule = (r: RuleResult) => (
    <li key={r.id} className="flex gap-3">
      {r.result === "pass" && <CheckCircle2 size={22} className="mt-0.5 shrink-0 text-green-600" aria-label={tr("Met")} />}
      {r.result === "fail" && <XCircle size={22} className="mt-0.5 shrink-0 text-red-600" aria-label={tr("Not met")} />}
      {r.result === "unknown" && <HelpCircle size={22} className="mt-0.5 shrink-0 text-amber-600" aria-label={tr("Need more information")} />}
      <div className="min-w-0">
        <p className={cn("text-base font-medium", r.result === "fail" ? "text-red-800" : "text-gray-900")}>{tr(r.label)}</p>
        {r.result === "unknown" && ask(r.ask)}
      </div>
    </li>
  );

  if (loading) {
    return <div className="mx-auto max-w-3xl space-y-4 px-4 py-8" aria-busy="true">{[0, 1, 2].map((i) => <div key={i} className="h-40 animate-pulse rounded-2xl bg-gray-200/70" />)}</div>;
  }
  if (error || !scheme) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-8">
        <Link href="/app/schemes" className="mb-4 inline-flex items-center gap-1.5 text-base font-medium text-green-700"><ArrowLeft size={18} aria-hidden />{tr("All schemes")}</Link>
        <Card className="p-6 text-center">
          <AlertTriangle className="mx-auto mb-2 text-red-500" aria-hidden />
          <p>{error?.notFound ? tr("We could not find that scheme.") : error?.text ? tr(error.text) : tr("Could not load this scheme. Please try again.")}</p>
          {!error?.notFound && <Button className="mt-4" onClick={retry}>{tr("Try again")}</Button>}
        </Card>
      </div>
    );
  }

  const deciding = scheme.rules.filter((r) => r.kind === "eligibility");
  const prereq = scheme.rules.filter((r) => r.kind === "prerequisite" && r.result !== "pass");
  const el = scheme.eligibility;
  const verdictText: Record<string, string> = {
    eligible: "You meet every condition we can check. Confirm the points under “Check with the office” below.",
    likely: "You meet the conditions we could check so far. A few answers are still missing.",
    need_info: "We cannot tell yet. Answer the questions marked below.",
    not_eligible: "At least one condition is not met. If an answer is wrong, you can change it.",
  };
  const confirmItems = [...scheme.verify, ...scheme.caveats];

  return (
    <div className="min-h-full bg-gradient-to-b from-green-50/60 via-white to-white">
      <div className="mx-auto max-w-3xl space-y-4 px-4 py-6 md:px-8 md:py-8">
        <Link href="/app/schemes" className="inline-flex items-center gap-1.5 text-base font-medium text-green-700 hover:underline">
          <ArrowLeft size={18} aria-hidden />{tr("All schemes")}
        </Link>

        <header>
          <h1>{tr(scheme.short_name)}</h1>
          <p className="mt-1 text-sm text-gray-500">{tr(scheme.name)}</p>
          <p className="mt-3 text-lg font-semibold leading-snug text-green-800 md:text-xl">{tr(scheme.benefit_headline)}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <VerdictBadge status={el.status} label={tr(VERDICT_TEXT[el.status])} />
            {scheme.availability !== "active" && <LimitedChip label={tr("Limited availability")} />}
            {["open", "closing_soon", "opens_later", "closed"].includes(scheme.deadline.status) && (
              <DeadlineChip deadline={scheme.deadline} label={tr(scheme.deadline.label)} />
            )}
          </div>
        </header>

        {scheme.status_note && (
          <p className="flex gap-2 rounded-2xl border border-orange-200 bg-orange-50 p-4 text-base text-orange-900">
            <AlertTriangle size={20} className="mt-0.5 shrink-0" aria-hidden />{tr(scheme.status_note)}
          </p>
        )}

        {/* 1. Can I get this? */}
        <Section title={tr("Can I get this?")}>
          <p className="mb-4 text-base text-gray-700">{tr(verdictText[el.status])}</p>
          <ul className="space-y-3">{deciding.map(renderRule)}</ul>
          {prereq.length > 0 && (
            <div className="mt-5 border-t border-gray-100 pt-4">
              <h3 className="mb-2 text-base font-bold text-gray-800">{tr("Get these ready first")}</h3>
              <ul className="space-y-3">{prereq.map(renderRule)}</ul>
            </div>
          )}
          <div className="mt-5">
            <Button variant="secondary" size="sm" onClick={() => { setHighlight([]); setPanelOpen((o) => !o); }}>
              {tr("Update my answers")}
            </Button>
          </div>
        </Section>

        {panelOpen && <AnswersPanel open onToggle={() => setPanelOpen(false)} highlight={highlight} onSaved={refreshQuietly} />}

        {/* 2. What you get */}
        <Section title={tr("What you get")} icon={<Gift size={22} className="text-green-700" aria-hidden />}>
          <Bullets items={[...(scheme.benefits.details ?? []), ...scheme.benefit_tiers].map((d) => tr(d))} />
        </Section>

        {/* 3. When */}
        <Section title={tr("When to apply")} icon={<CalendarClock size={22} className="text-amber-600" aria-hidden />}>
          <p className="text-lg font-semibold text-gray-900">{tr(scheme.deadline.label)}</p>
          {scheme.deadline.text && <p className="mt-1 text-base text-gray-700">{tr(scheme.deadline.text)}</p>}
          {scheme.deadline.approximate && <p className="mt-2 text-sm text-gray-500">{tr("Dates marked “around” are typical dates. Your state sets its own.")}</p>}
        </Section>

        {/* 4. Documents */}
        <Section title={tr("Documents to carry")} icon={<FileText size={22} className="text-green-700" aria-hidden />}>
          <p className="mb-2 text-sm text-gray-500">{tr("Tick each one when you have it")}</p>
          <ul className="space-y-1.5">
            {scheme.documents.map((d) => (
              <li key={d.name}>
                <label className="flex cursor-pointer items-start gap-3 rounded-xl p-2 hover:bg-gray-50">
                  <input type="checkbox" checked={!!have[d.name]} onChange={(e) => setHave((h) => ({ ...h, [d.name]: e.target.checked }))}
                    className="mt-1 h-5 w-5 accent-green-600" />
                  <span className="text-base">
                    <span className={cn("font-medium text-gray-900", have[d.name] && "text-gray-400 line-through")}>{tr(d.name)}</span>
                    <span className={cn("ml-2 rounded-full px-2 py-0.5 text-xs", d.required ? "bg-red-50 text-red-700" : "bg-gray-100 text-gray-600")}>
                      {d.required ? tr("Required") : tr("If applicable")}
                    </span>
                    {d.note && <span className="block text-sm text-gray-500">{tr(d.note)}</span>}
                  </span>
                </label>
              </li>
            ))}
          </ul>
        </Section>

        {/* 5. How to apply */}
        <Section title={tr("How to apply")} icon={<Building2 size={22} className="text-green-700" aria-hidden />}>
          <ol className="space-y-3.5">
            {scheme.how_to_apply.steps.map((s, i) => (
              <li key={s} className="flex gap-3 text-base text-gray-800">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-green-100 text-sm font-bold text-green-800">{i + 1}</span>
                <span>{tr(s)}</span>
              </li>
            ))}
          </ol>

          {(scheme.how_to_apply.online.length > 0 || scheme.official_url) && (
            <div className="mt-6">
              <h3 className="mb-2 text-base font-bold text-gray-800">{tr("Apply online")}</h3>
              <div className="flex flex-wrap gap-2">
                {scheme.how_to_apply.online.map((l) => (
                  <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-green-200 bg-green-50 px-4 py-2.5 text-base font-medium text-green-800 hover:bg-green-100">
                    {tr(l.label)}<ExternalLink size={15} aria-hidden />
                  </a>
                ))}
                {scheme.how_to_apply.online.length === 0 && scheme.official_url && (
                  <a href={scheme.official_url} target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-green-200 bg-green-50 px-4 py-2.5 text-base font-medium text-green-800 hover:bg-green-100">
                    {tr("Official website")}<ExternalLink size={15} aria-hidden />
                  </a>
                )}
              </div>
            </div>
          )}

          {scheme.how_to_apply.offline.length > 0 && (
            <div className="mt-6">
              <h3 className="mb-2 text-base font-bold text-gray-800">{tr("Go in person")}</h3>
              <Bullets items={scheme.how_to_apply.offline.map((o) => tr(o))} dot="bg-gray-400" />
            </div>
          )}

          {scheme.helpline.length > 0 && (
            <div className="mt-6">
              <h3 className="mb-2 text-base font-bold text-gray-800">{tr("Call for help")}</h3>
              <div className="flex flex-wrap gap-2">
                {scheme.helpline.map((h) => (
                  <a key={h.number} href={`tel:${h.number.replace(/[^0-9+]/g, "")}`}
                    className="inline-flex items-center gap-2 rounded-xl border border-gray-300 px-4 py-2.5 text-base font-medium text-gray-900 hover:bg-gray-50">
                    <Phone size={17} className="text-green-700" aria-hidden />{tr(h.label)}: {h.number}
                  </a>
                ))}
              </div>
            </div>
          )}
        </Section>

        {/* 6. Fine print, folded away */}
        {confirmItems.length > 0 && (
          <Card className="p-0">
            <details className="group">
              <summary className="flex cursor-pointer list-none items-center gap-2 p-4 text-lg font-bold text-gray-900 md:p-6">
                <AlertTriangle size={20} className="text-amber-600" aria-hidden />
                <span className="flex-1">{tr("Check with the office")}</span>
                <ChevronDown size={20} className="text-gray-400 transition-transform group-open:rotate-180" aria-hidden />
              </summary>
              <div className="px-4 pb-4 md:px-6 md:pb-6">
                <Bullets items={confirmItems.map((v) => tr(v))} dot="bg-amber-500" />
              </div>
            </details>
          </Card>
        )}

        <footer className="space-y-2 pb-4 text-xs leading-relaxed text-gray-500">
          <p>{tr(scheme.disclaimer)}</p>
          <p>
            {tr("Information last checked")}: {formatSchemeDate(scheme.last_verified, language)}.{" "}
            {scheme.official_url && (
              <a href={scheme.official_url} target="_blank" rel="noopener noreferrer" className="underline">{tr("Official website")}</a>
            )}
          </p>
        </footer>
      </div>
    </div>
  );
}
