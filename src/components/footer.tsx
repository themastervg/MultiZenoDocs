import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, MessageCircle, Mail } from "lucide-react";
import { site } from "@/lib/site";

const groups = [
  { title: "PRODUCT", links: [["Documentation", "/docs/getting-started"], ["Getting started", "/docs/quick-start"], ["Commands", "/commands"], ["Features", "/features"], ["Changelog", "/changelog"]] },
  { title: "RESOURCES", links: [["FAQ", "/docs/faq"], ["Troubleshooting", "/docs/troubleshooting"], ["Support center", "/support"]] },
  { title: "COMMUNITY", links: [["Discord community", site.discord], ["Dashboard", site.dashboard], ["MR VG GAMES", site.website]] },
  { title: "INFORMATION", links: [["Privacy policy", "/privacy"], ["Terms of service", "/terms"], ["Contact support", `mailto:${site.email}`]] }
];

export default function Footer() {
  return <footer className="mt-24 border-t border-white/[0.08] bg-[#070b14]">
    <div className="mx-auto max-w-[1280px] px-5 pb-8 pt-14 lg:px-8">
      <div className="grid gap-12 border-b border-white/[0.08] pb-12 lg:grid-cols-[1.35fr_2fr]">
        <div className="max-w-sm">
          <Link href="/" className="flex items-center gap-3">
            <span className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-indigo-300/20 bg-indigo-400/10">
              <Image src="/multizeno.webp" alt="MultiZeno logo" fill sizes="44px" className="object-contain" />
            </span>
            <span><span className="block text-base font-bold">MultiZeno</span><span className="text-[10px] uppercase tracking-[.2em] text-slate-500">By MR VG GAMES</span></span>
          </Link>
          <p className="mt-5 text-sm leading-7 text-slate-400">The official documentation center for MultiZeno. Find setup instructions, explore verified commands and get help using the bot.</p>
          <p className="mt-4 text-xs text-slate-500">Built with care by <Link href={site.website} target="_blank" rel="noreferrer" className="text-slate-300 hover:text-white">MR VG GAMES <ArrowUpRight className="inline" size={12} /></Link></p>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {groups.map(group => <div key={group.title}><h3 className="mb-4 text-[10px] font-bold tracking-[.18em] text-slate-500">{group.title}</h3><ul className="space-y-3">{group.links.map(([label, href]) => <li key={label}><Link href={href} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noreferrer" : undefined} className="text-xs text-slate-400 transition hover:text-indigo-200">{label}</Link></li>)}</ul></div>)}
        </div>
      </div>
      <div className="flex flex-col gap-4 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} MR VG GAMES. All rights reserved.</p>
        <div className="flex items-center gap-4"><Link href={site.discord} target="_blank" rel="noreferrer" aria-label="Discord" className="hover:text-white"><MessageCircle size={16} /></Link><Link href={`mailto:${site.email}`} aria-label="Email support" className="hover:text-white"><Mail size={16} /></Link><span>MultiZeno Documentation</span></div>
      </div>
    </div>
  </footer>;
}
