"use client";
import Link from "next/link";
import { ChevronRight, HelpCircle } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { useSchemeText } from "@/lib/useSchemeText";
import type { SchemeSummary } from "@/lib/schemes";
import { translateFertilizerText } from "@/lib/fertilizerTranslations";
import { DeadlineChip, LimitedChip, VERDICT_TEXT, VerdictBadge } from "./StatusBadge";

/** One scheme, in the fewest words that let a farmer decide whether to open it. */
export function SchemeCard({ scheme }: { scheme: SchemeSummary }) {
  const { tr, language } = useSchemeText();
  const { eligibility: el } = scheme;
  const showDeadline = ["open", "closing_soon", "opens_later"].includes(scheme.deadline.status);
  const needsAnswers = (el.status === "need_info" || el.status === "likely") && scheme.missing_info.length > 0;

  return (
    <Link href={`/app/schemes/${scheme.id}`} className="group block focus-visible:outline-none">
      <Card className="p-4 transition-shadow group-hover:shadow-md group-focus-visible:ring-2 group-focus-visible:ring-green-500 md:p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="text-lg font-bold leading-snug text-gray-900">{tr(scheme.short_name)}</h3>
            <p className="mt-1 text-base font-semibold leading-snug text-green-800">{tr(scheme.benefit_headline)}</p>
          </div>
          <ChevronRight className="mt-1 shrink-0 text-gray-300 transition-colors group-hover:text-green-600" size={22} aria-hidden />
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <VerdictBadge status={el.status} label={tr(VERDICT_TEXT[el.status])} />
          {scheme.availability !== "active" && <LimitedChip label={tr("Limited availability")} note={tr(scheme.status_note)} />}
          {showDeadline && <DeadlineChip deadline={scheme.deadline} label={tr(scheme.deadline.label)} />}
          {scheme.level === "state" && (
            <span className="rounded-full border border-purple-100 bg-purple-50 px-3 py-1.5 text-sm font-medium text-purple-700">
              {scheme.states.map((s) => translateFertilizerText(s, language)).join(", ")}
            </span>
          )}
        </div>

        {needsAnswers && (
          <p className="mt-3 flex items-center gap-1.5 text-sm font-medium text-amber-700">
            <HelpCircle size={16} aria-hidden />
            {scheme.missing_info.length === 1 ? tr("Answer 1 question") : tr("Answer {n} questions", { n: scheme.missing_info.length })}
          </p>
        )}
      </Card>
    </Link>
  );
}
