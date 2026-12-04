export function NarrativeText({ text, highlights }: { text?: string; highlights?: string[] }) {
  if (!text || !highlights?.length) return text ?? null;

  const terms = [...highlights].sort((a, b) => b.length - a.length);
  const pattern = terms.map((term) => term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
  return text.split(new RegExp('(' + pattern + ')', 'g')).map((part, index) =>
    index % 2 ? <strong key={index}>{part}</strong> : part,
  );
}
