import Link from "next/link";
import { ArrowRight, ExternalLink, type LucideIcon } from "lucide-react";

type Subsidiary = {
  title: string;
  desc: string;
  href: string;
  external: boolean;
  highlight?: boolean;
  image?: string;
  icon: LucideIcon | null;
  color: string;
  iconColor: string;
};

export default function SubsidiaryCard({ subsidiary: s }: { subsidiary: Subsidiary }) {
  const Icon = s.icon;
  const Indicator = s.external ? ExternalLink : ArrowRight;
  return (
    <Link
      href={s.href}
      target={s.external ? "_blank" : undefined}
      rel={s.external ? "noopener noreferrer" : undefined}
      aria-label={`Visit ${s.title}${s.external ? " (opens in a new tab)" : ""}`}
      className={`group relative flex flex-col bg-white border rounded-xl p-6 md:p-8 hover:shadow-lg transition-shadow focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy-700 ${
        s.highlight ? "border-gold-400 shadow-md" : "border-navy-100 hover:border-gold-400"
      }`}
    >
      {s.highlight && (
        <span className="absolute top-4 right-4 inline-flex items-center gap-1 text-xs font-semibold bg-gold-100 text-gold-700 px-2 py-1 rounded-full">
          <ExternalLink size={12} aria-hidden="true" />
          Visit Site
        </span>
      )}
      {Icon && (
        <div className={`w-12 h-12 rounded-lg ${s.color} flex items-center justify-center mb-4`}>
          <Icon size={24} className={s.iconColor} aria-hidden="true" />
        </div>
      )}
      {s.image && (
        <div className="mb-4 h-20 flex items-center justify-start">
          <img src={s.image} alt="" className="h-full w-auto object-contain" />
        </div>
      )}
      <h3 className="font-display text-lg font-semibold text-navy-900 mb-2">{s.title}</h3>
      <p className="text-sm text-navy-600 leading-relaxed mb-4 flex-grow">{s.desc}</p>
      <span className="inline-flex items-center gap-1 text-sm font-semibold text-gold-700 group-hover:underline group-focus-visible:underline">
        Visit Website <Indicator size={14} aria-hidden="true" />
      </span>
    </Link>
  );
}
