import type { LucideIcon } from 'lucide-react';

interface HighlightStripProps {
  features: { title: string; description: string; icon: LucideIcon }[];
}

export default function HighlightStrip({ features }: HighlightStripProps) {
  return (
    <section id="stories" className="border-y border-slate-200 bg-white">
      <div className="max-w-content grid gap-6 py-8 md:grid-cols-3">
        {features.map((feature) => {
          const Icon = feature.icon;
          return (
            <div key={feature.title} className="flex items-start gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-soft text-brand">
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wide">{feature.title}</h3>
                <p className="mt-1 text-sm text-slate-600">{feature.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
