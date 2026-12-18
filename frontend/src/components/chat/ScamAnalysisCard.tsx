import { AlertTriangle, CheckCircle2, Shield } from 'lucide-react';
import type { ScamAnalysisResult } from '../../types';
import { RiskBadge } from '../ui/RiskBadge';

export function ScamAnalysisCard({
  analysis,
}: {
  analysis: ScamAnalysisResult;
}) {
  return (
    <div className="space-y-4 rounded-xl border border-white/10 bg-[#131B2B] p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
            Scam & Phishing Assessment
          </p>
        </div>
        <RiskBadge level={analysis.riskLevel} />
      </div>

      <div>
        <h3 className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
          Explanation
        </h3>
        <p className="mt-1.5 text-[14px] leading-relaxed text-[#F1F5F9]">
          {analysis.riskExplanation}
        </p>
      </div>

      <div>
        <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
          <AlertTriangle
            className="h-3.5 w-3.5 text-amber-300"
            aria-hidden="true"
          />
          <span>Warning Signs</span>
        </h3>
        {analysis.warningSigns.length === 0 ? (
          <p className="mt-1.5 text-xs text-[#94A3B8]">
            No obvious phishing or scam markers were detected in this excerpt.
          </p>
        ) : (
          <ul className="mt-2 space-y-1.5">
            {analysis.warningSigns.map((sign, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2 text-[13.5px] leading-relaxed text-[#E2E8F0]"
              >
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-300"
                />
                <span>{sign}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div>
        <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
          <CheckCircle2
            className="h-3.5 w-3.5 text-[#42D9E8]"
            aria-hidden="true"
          />
          <span>Recommended Actions</span>
        </h3>
        <ul className="mt-2 space-y-1.5">
          {analysis.recommendedActions.map((action, idx) => (
            <li
              key={idx}
              className="flex items-start gap-2 text-[13.5px] leading-relaxed text-[#E2E8F0]"
            >
              <span
                aria-hidden="true"
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#42D9E8]"
              />
              <span>{action}</span>
            </li>
          ))}
        </ul>
      </div>

      {analysis.safetyPrecautions.length > 0 && (
        <div>
          <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
            <Shield
              className="h-3.5 w-3.5 text-[#8B7CFF]"
              aria-hidden="true"
            />
            <span>Safety Precautions</span>
          </h3>
          <ul className="mt-2 space-y-1.5">
            {analysis.safetyPrecautions.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2 text-xs leading-relaxed text-[#94A3B8]"
              >
                <span
                  aria-hidden="true"
                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8B7CFF]"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <p className="border-t border-white/[0.08] pt-2.5 text-[11px] leading-relaxed text-[#64748B]">
        {analysis.disclaimer}
      </p>
    </div>
  );
}
