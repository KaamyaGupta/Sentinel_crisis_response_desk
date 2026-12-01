export function Timeline({
  items,
}: {
  items: { title: string; time: string; detail?: string }[];
}) {
  if (items.length === 0) {
    return <p className="text-sm text-ink-soft">No activity recorded yet.</p>;
  }

  return (
    <ol className="space-y-0">
      {items.map((item, index) => (
        <li key={`${item.title}-${item.time}-${index}`} className="flex gap-4">
          <div className="flex flex-col items-center">
            <span className="mt-1 size-2.5 rounded-full bg-teal" aria-hidden />
            {index < items.length - 1 ? <span className="w-px flex-1 bg-line" aria-hidden /> : null}
          </div>
          <div className="pb-6">
            <p className="text-sm font-medium text-navy">{item.title}</p>
            {item.detail ? <p className="mt-1 text-sm text-ink-soft">{item.detail}</p> : null}
            <time className="mt-1 block font-mono text-xs text-ink-soft">{item.time}</time>
          </div>
        </li>
      ))}
    </ol>
  );
}
