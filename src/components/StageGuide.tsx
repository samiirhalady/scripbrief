import { Info } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';

interface StageGuideProps {
  stageLabel: string;
  goal: string;
  steps: string[];
}

export function StageGuide({ stageLabel, goal, steps }: StageGuideProps) {
  return (
    <Card className="border-teal-200 bg-gradient-to-r from-[#F0FDFA] via-white to-[#FFFBEB]">
      <CardContent className="p-5">
        <div className="flex flex-wrap items-center gap-2">
          <Badge className="border-amber-300 bg-amber-100 text-amber-900">{stageLabel}</Badge>
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#134E4A]">
            <Info className="h-4 w-4 text-[#0D9488]" />
            {goal}
          </span>
        </div>
        <ol className="mt-3 grid gap-2 text-xs text-slate-700 md:grid-cols-3">
          {steps.map((step, i) => (
            <li
              key={i}
              className="flex items-start gap-2.5 rounded-md border border-teal-100 bg-white/90 p-2.5 shadow-sm"
            >
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#D97706] text-[11px] font-bold text-white">
                {i + 1}
              </span>
              <span className="leading-relaxed">{step}</span>
            </li>
          ))}
        </ol>
      </CardContent>
    </Card>
  );
}
