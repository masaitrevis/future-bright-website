import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowDown, Mail, MessageCircle } from "lucide-react";
import { profiles } from "../profiles";
import { contactEmail } from "@/lib/contactEmail";

type Props = { params: { slug: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return profiles.map(({ slug }) => ({ slug }));
}

function profileFor(slug: string) {
  const profile = profiles.find((item) => item.slug === slug);
  if (!profile) notFound();
  return profile;
}

export function generateMetadata({ params }: Props): Metadata {
  const { name, intro, photo, slug } = profileFor(params.slug);
  const url = "/subsidiaries/" + slug;
  return {
    title: name,
    description: intro,
    alternates: { canonical: url },
    openGraph: { title: name, description: intro, url, images: [photo] },
    twitter: { card: "summary_large_image", title: name, description: intro, images: [photo] },
  };
}

export default function SubsidiaryPage({ params }: Props) {
  const site = profileFor(params.slug);
  const subject = encodeURIComponent(site.name + " enquiry");
  const message = encodeURIComponent("Hello, I would like to enquire about " + site.name + ".");
  return (
    <article className="pt-16 md:pt-20">
      <section className="relative isolate overflow-hidden text-white" style={{ backgroundColor: site.ink }}>
        <div className="absolute inset-x-0 top-0 -z-10 h-64 md:inset-y-0 md:left-[30%] md:h-full">
          <img src={site.photo} alt="" loading="eager"
            className="h-full w-full object-cover" style={{ objectPosition: site.position }} />
          <div className="absolute inset-0 md:hidden" style={{
            background: `linear-gradient(0deg, ${site.ink}, transparent 70%)`,
          }} />
          <div className="absolute inset-0 hidden md:block" style={{
            background: `linear-gradient(90deg, ${site.ink}, ${site.ink}e8 15%, ${site.ink}8f 41%, transparent 79%)`,
          }} />
        </div>
        <div className="mx-auto max-w-7xl px-5 pt-44 pb-12 sm:px-8 md:py-20 lg:py-24">
          <div className="md:w-[60%] lg:w-[57%]">
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] leading-5" style={{ color: site.accent }}>
              <span className="h-px w-9 shrink-0 bg-current" />{site.category}
            </p>
            <h1 className="mt-5 font-display text-[2.6rem] sm:text-5xl lg:text-7xl font-semibold !leading-[1.08] tracking-tight text-balance">
              {site.name}
            </h1>
            <p className="mt-5 max-w-lg text-base sm:text-lg leading-relaxed text-white/95">{site.intro}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
              <Link href={`/contact?interest=${site.interest}#enquiry`}
                className="inline-flex items-center gap-3 rounded-lg px-5 py-3.5 text-sm font-semibold hover:brightness-105"
                style={{ backgroundColor: site.accent, color: site.ink }}>
                {site.action} <ArrowRight size={17} />
              </Link>
              <a href="#contact" className="inline-flex items-center gap-2 py-2 text-sm font-semibold hover:underline">
                Contact us <ArrowDown size={16} />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:py-16" style={{ color: site.ink }}>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold">{site.heading}</h2>
        <div className="mt-8 grid gap-8 md:grid-cols-3 lg:gap-12">
          {site.services.map(([Icon, title, description]) => (
            <div key={title} className="border-t border-slate-200 pt-6">
              <Icon size={28} strokeWidth={1.6} aria-hidden="true" />
              <h3 className="mt-4 text-xl font-semibold">{title}</h3>
              <p className="mt-2 text-base leading-7 text-slate-600">{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="scroll-mt-20" style={{ backgroundColor: site.ink + "0c", color: site.ink }}>
        <div className="mx-auto flex max-w-7xl flex-col gap-7 px-5 py-12 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:py-16">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-balance">{site.prompt}</h2>
            <p className="mt-4 leading-7 text-slate-600">{site.guidance}</p>
          </div>
          <div className="flex flex-col items-start gap-5">
            <a className="inline-flex items-center gap-3 rounded-lg px-5 py-3.5 text-sm font-semibold text-white hover:brightness-125"
              href={`https://wa.me/254720938031?text=${message}`} target="_blank" rel="noopener noreferrer"
              style={{ backgroundColor: site.ink }}>
              <MessageCircle size={19} /> Chat on WhatsApp
            </a>
            <a href={`mailto:${contactEmail}?subject=${subject}`} className="inline-flex items-center gap-2 text-sm font-medium hover:underline">
              <Mail size={17} /> {contactEmail}
            </a>
          </div>
        </div>
      </section>
      <div className="mx-auto max-w-7xl px-5 py-6 sm:px-8">
        <Link className="inline-flex items-center gap-2 text-sm font-semibold text-navy-700 hover:underline" href="/subsidiaries">
          <ArrowLeft size={16} /> All subsidiaries
        </Link>
      </div>
    </article>
  );
}
