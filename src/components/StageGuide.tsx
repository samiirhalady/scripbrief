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
    <Card className="border-stone-200 bg-white">
      <CardContent className="p-5">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="outline" className="border-teal-200 bg-[#F0FDFA] text-[#134E4A]">{stageLabel}</Badge>
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900">
            <Info className="h-4 w-4 text-[#0D9488]" />
            {goal}
          </span>
        </div>
        <ol className="mt-3 grid gap-2 text-xs text-slate-600 md:grid-cols-3">
          {steps.map((step, i) => (
            <li key={i} className="flex items-start gap-2 rounded-md border border-stone-200/70 bg-[#FAF8F5] p-2.5">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#134E4A] text-[11px] font-semibold text-white">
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
