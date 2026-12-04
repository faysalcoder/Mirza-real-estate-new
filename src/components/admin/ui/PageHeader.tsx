/** Title row of a dashboard screen: the page name, a one-line explanation, and its main actions. */
export function PageHeader({ title, intro, actions }: { title: string; intro?: string; actions?: React.ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="display text-[32px] tracking-[0.04em] text-ink">{title}</h1>
        {intro ? <p className="mt-1 max-w-2xl text-ink/70">{intro}</p> : null}
      </div>
      {actions ? <div className="flex gap-2">{actions}</div> : null}
    </div>
  );
}
