import { Check } from "lucide-react";

interface PricingCardProps {
  name: string;
  price: string;
  description: string;
  items: string[];
  featured?: boolean;
}

export function PricingCard({
  name,
  price,
  description,
  items,
  featured = false,
}: PricingCardProps) {
  return (
    <article
      className={`relative flex h-full flex-col rounded-xl border p-6 ${
        featured
          ? "border-signal-600 bg-ink-950 text-white shadow-lift"
          : "border-ink-200 bg-white text-ink-950 shadow-card"
      }`}
    >
      {featured ? (
        <span className="absolute right-4 top-4 rounded-full bg-signal-600 px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.12em] text-white">
          Best starting point
        </span>
      ) : null}
      <p
        className={`font-mono text-xs font-bold uppercase tracking-[0.14em] ${
          featured ? "text-signal-500" : "text-signal-700"
        }`}
      >
        {name}
      </p>
      <p className="mt-5 text-3xl font-bold tracking-[-0.04em]">{price}</p>
      <p
        className={`mt-3 min-h-12 text-sm leading-6 ${
          featured ? "text-ink-300" : "text-ink-500"
        }`}
      >
        {description}
      </p>
      <ul className="mt-6 space-y-3 border-t border-current/10 pt-5">
        {items.map((item) => (
          <li key={item} className="flex gap-2.5 text-sm">
            <Check
              className={`mt-0.5 h-4 w-4 shrink-0 ${
                featured ? "text-signal-500" : "text-mint-700"
              }`}
              strokeWidth={2.5}
            />
            {item}
          </li>
        ))}
      </ul>
    </article>
  );
}
