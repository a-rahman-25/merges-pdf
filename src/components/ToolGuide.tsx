import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, Lightbulb } from 'lucide-react';
import { useI18n } from '@/hooks/useI18n';
import { toolGuides, toolLinkNames } from '@/lib/tool-guides';

interface ToolGuideProps {
  /** Route of the tool, e.g. "/merge" */
  path: string;
}

/** Tool-specific how-to, tips and related tools (EN + AR). Shared with the prerender. */
const ToolGuide = ({ path }: ToolGuideProps) => {
  const { lang } = useI18n();
  const location = useLocation();
  const guide = toolGuides[path];
  if (!guide) return null;

  const isAr = lang === 'ar';
  const c = isAr ? guide.ar : guide.en;
  const onArUrl = location.pathname === '/ar' || location.pathname.startsWith('/ar/');
  const prefix = onArUrl ? '/ar' : '';

  return (
    <section className="mx-auto mt-14 max-w-2xl space-y-8" dir={isAr ? 'rtl' : 'ltr'} aria-labelledby="tool-guide-heading">
      <div>
        <h2 id="tool-guide-heading" className="font-display text-xl font-bold text-foreground md:text-2xl">
          {c.heading}
        </h2>
        <p className="mt-3 leading-7 text-muted-foreground">{c.intro}</p>
      </div>

      <ol className="space-y-3">
        {c.steps.map(([title, desc], i) => (
          <li key={title} className="flex gap-4 rounded-xl border border-border bg-card p-4">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 font-display text-sm font-bold text-primary">
              {i + 1}
            </span>
            <div>
              <p className="font-display font-semibold text-foreground">{title}</p>
              <p className="mt-1 text-sm leading-6 text-muted-foreground">{desc}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="rounded-xl bg-secondary p-5">
        <p className="flex items-center gap-2 font-display font-semibold text-foreground">
          <Lightbulb className="h-4 w-4 text-primary" /> {c.tipsHeading}
        </p>
        <ul className="mt-3 list-disc space-y-2 ps-5 text-sm leading-6 text-muted-foreground">
          {c.tips.map((tip) => (
            <li key={tip}>{tip}</li>
          ))}
        </ul>
      </div>

      <div>
        <p className="font-display text-sm font-semibold text-foreground">{isAr ? 'أدوات ذات صلة' : 'Related tools'}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {guide.related.map((r) => (
            <Link
              key={r}
              to={`${prefix}${r}`}
              className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-3 py-1.5 text-sm text-foreground transition-colors hover:border-primary/50 hover:text-primary"
            >
              {toolLinkNames[r] ? (isAr ? toolLinkNames[r].ar : toolLinkNames[r].en) : r}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ToolGuide;
