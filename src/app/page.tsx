import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpen, Bot, Command, LifeBuoy, ShieldCheck, SlidersHorizontal, Sparkles, Terminal, Users } from "lucide-react";
import { site } from "@/lib/site";
import SearchButton from "@/components/search-button";

export const metadata: Metadata = {
  title: "MultiZeno Discord Bot Documentation",
  description:
    "Explore the official MultiZeno Discord bot documentation. Learn how to invite the bot, configure permissions, use commands and manage available features.",
  alternates: {
    canonical: "/"
  },
  openGraph: {
    type: "website",
    url: "https://docs.mrvggames.com/",
    title: "MultiZeno Discord Bot Documentation",
    description:
      "Official MultiZeno documentation, command references, setup guides and support."
  }
};

const cards = [
  { icon: BookOpen, title: "Getting started", text: "Learn what MultiZeno is and how to add it to your Discord server.", href: "/docs/getting-started", label: "START HERE" },
  { icon: Command, title: "Command reference", text: "Explore the official command directory and learn how commands work.", href: "/commands", label: "COMMANDS" },
  { icon: SlidersHorizontal, title: "Features", text: "Understand the features available in the current MultiZeno release.", href: "/features", label: "CAPABILITIES" },
  { icon: ShieldCheck, title: "Permissions", text: "Understand Discord permissions and what the bot needs to operate.", href: "/docs/permissions", label: "CONFIGURATION" },
  { icon: LifeBuoy, title: "Troubleshooting", text: "Find guidance for common setup and usage problems.", href: "/docs/troubleshooting", label: "HELP" },
  { icon: Users, title: "Community support", text: "Connect with the MultiZeno community and ask for assistance.", href: "/support", label: "COMMUNITY" }
];

export default function Home() {
  const jsonLd = { "@context": "https://schema.org", "@type": "WebSite", name: "MultiZeno Documentation", url: site.url, description: site.description };
  return <div className="relative overflow-hidden">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}/>
    <div className="site-grid pointer-events-none absolute inset-x-0 top-0 h-[720px]"/>
    <div className="pointer-events-none absolute left-1/2 top-[-260px] h-[620px] w-[850px] -translate-x-1/2 rounded-full bg-indigo-500/[0.12] blur-[120px]"/>
    <section className="relative mx-auto max-w-[1180px] px-5 pb-20 pt-24 text-center sm:pt-32">
      <div className="mx-auto mb-7 inline-flex items-center gap-2 rounded-full border border-indigo-300/20 bg-indigo-400/[0.08] px-3 py-1.5 text-[10px] font-bold tracking-[.18em] text-indigo-200"><Sparkles size={13}/> OFFICIAL MULTIZENO DOCUMENTATION</div>
      <h1 className="mx-auto max-w-4xl text-5xl font-bold leading-[1.08] tracking-[-.055em] text-white sm:text-6xl lg:text-[76px]">Everything you need to <span className="gradient-text">know about MultiZeno.</span></h1>
      <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">Your central place to learn how to invite MultiZeno, understand its commands, explore available features and get help with your Discord server.</p>
      <div className="mx-auto mt-9 flex max-w-xl flex-col justify-center gap-3 sm:flex-row">
        <Link href="/docs/quick-start" className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-500 px-6 py-3.5 text-sm font-semibold text-white shadow-glow transition hover:bg-indigo-400">Get started <ArrowRight size={16}/></Link>
        <Link href="/commands" className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-6 py-3.5 text-sm font-semibold text-slate-200 transition hover:border-white/20 hover:bg-white/[0.07]">Explore commands <Terminal size={16}/></Link>
      </div>
      <div className="mx-auto mt-8 max-w-xl"><SearchButton/></div>
      <div className="mx-auto mt-16 grid max-w-3xl grid-cols-3 gap-3 text-left">
        {[["01","Invite","Add MultiZeno to your server"],["02","Configure","Review permissions and setup"],["03","Explore","Learn the available commands"]].map(([n,t,d]) => <div key={n} className="rounded-xl border border-white/[0.08] bg-[#0d1626]/75 p-4 sm:p-5"><span className="text-[10px] font-bold tracking-widest text-indigo-300">{n}</span><p className="mt-3 text-sm font-semibold text-white">{t}</p><p className="mt-1 text-[11px] leading-5 text-slate-500">{d}</p></div>)}
      </div>
    </section>
    <section className="relative mx-auto max-w-[1180px] px-5 pb-24">
      <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end"><div><p className="text-[10px] font-bold tracking-[.2em] text-indigo-300">EXPLORE THE DOCS</p><h2 className="mt-3 text-3xl font-bold tracking-tight text-white">Find what you need.</h2></div><p className="max-w-md text-sm leading-6 text-slate-500">Clear guides and references to help you get the most out of the features that are actually available in MultiZeno.</p></div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map(card => <Link key={card.href} href={card.href} className="card-hover group rounded-2xl border border-white/[0.08] bg-[#0d1626]/75 p-6">
          <div className="flex items-center justify-between"><span className="flex h-11 w-11 items-center justify-center rounded-xl border border-indigo-300/15 bg-indigo-400/[0.08] text-indigo-200"><card.icon size={20}/></span><span className="text-[9px] font-bold tracking-[.16em] text-slate-600">{card.label}</span></div>
          <h3 className="mt-6 text-lg font-semibold text-white">{card.title}</h3><p className="mt-2 min-h-[52px] text-sm leading-6 text-slate-400">{card.text}</p><span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-indigo-200">Explore guide <ArrowRight size={14} className="transition group-hover:translate-x-1"/></span>
        </Link>)}
      </div>
    </section>
    <section className="mx-auto max-w-[1180px] px-5 pb-24">
      <div className="relative overflow-hidden rounded-3xl border border-indigo-300/15 bg-gradient-to-br from-[#151e38] via-[#101a2d] to-[#0d1726] p-8 sm:p-12">
        <div className="pointer-events-none absolute -right-20 -top-28 h-80 w-80 rounded-full bg-indigo-500/15 blur-[90px]"/>
        <div className="relative max-w-2xl"><div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-400/10 text-indigo-200"><Bot size={24}/></div><p className="text-[10px] font-bold tracking-[.2em] text-indigo-300">MULTIZENO COMMUNITY</p><h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">Need a hand? We're here to help.</h2><p className="mt-4 text-sm leading-7 text-slate-400">Join the official community to ask questions, share suggestions and report problems. You can also visit the dashboard to manage the options currently available to your server.</p><div className="mt-7 flex flex-wrap gap-3"><Link href={site.discord} target="_blank" className="inline-flex items-center gap-2 rounded-xl bg-indigo-500 px-5 py-3 text-xs font-semibold text-white hover:bg-indigo-400">Join Discord <ArrowUpRight size={14}/></Link><Link href={site.dashboard} target="_blank" className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-5 py-3 text-xs font-semibold text-slate-200 hover:bg-white/5">Open dashboard <ArrowUpRight size={14}/></Link><Link href="/support" className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-5 py-3 text-xs font-semibold text-slate-200 hover:bg-white/5">Support center <ArrowRight size={14}/></Link></div></div>
      </div>
    </section>
  </div>;
}