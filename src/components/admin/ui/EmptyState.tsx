/** What an empty list says, with the one thing to do next. */
export function EmptyState({ title, text, action }: { title: string; text?: string; action?: React.ReactNode }) {
  return (
    <div className="border border-dashed border-line bg-white p-10 text-center">
      <p className="font-semibold">{title}</p>
      {text ? <p className="mt-1 text-ink/70">{text}</p> : null}
      {action ? <div className="mt-4 flex justify-center">{action}</div> : null}
    </div>
  );
}
