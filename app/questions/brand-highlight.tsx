export function BrandHighlight({ text, brand, former }: { text: string; brand?: string; former?: string }) {
  if (!brand) return text;
  const literal = [brand, ...(former ? [former] : [])].map(name => name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|");
  const parts = text.split(new RegExp(`(?<![\\p{L}\\p{N}_])(${literal})(?![\\p{L}\\p{N}_])`, "giu"));
  return parts.map((part, i) => i % 2 ? <mark className="q-brand-highlight" key={i}>{part}</mark> : part);
}
