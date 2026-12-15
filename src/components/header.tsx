import Link from "next/link";
import { Menu, MessageCircle } from "lucide-react";
import Image from "next/image";
import { site } from "@/lib/site";
import SearchButton from "@/components/search-button";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.07] glass">
      <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between gap-4 px-5 lg:px-8">
        <Link href="/" className="flex shrink-0 items-center gap-3">
          <span className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-white/5">
            <Image src="/multizeno.webp" alt="MultiZeno logo" fill sizes="40px" className="object-contain" priority />
          </span>
          <span className="leading-tight">
            <span className="block text-[15px] font-bold tracking-wide">MultiZeno</span>
            <span className="block text-[10px] font-semibold uppercase tracking-[.2em] text-slate-500">Documentation</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 whitespace-nowrap text-[13px] font-medium text-slate-400 lg:flex">
          <Link className="transition hover:text-white" href="/docs/getting-started">Documentation</Link>
          <Link className="transition hover:text-white" href="/commands">Commands</Link>
          <Link className="transition hover:text-white" href="/features">Features</Link>
          <Link className="transition hover:text-white" href="/changelog">Changelog</Link>
          <Link className="transition hover:text-white" href="/support">Support</Link>
        </nav>

        <div className="ml-auto flex shrink-0 items-center justify-end gap-2">
          <div className="flex h-10 items-center"><SearchButton /></div>
          <Link href={site.dashboard} target="_blank" rel="noreferrer" className="hidden h-10 shrink-0 items-center justify-center whitespace-nowrap rounded-lg border border-white/10 px-4 text-xs font-semibold text-slate-200 transition hover:border-indigo-300/40 hover:bg-white/5 sm:inline-flex">
            Dashboard <span className="ml-2 text-indigo-300">↗</span>
          </Link>
          <Link href={site.discord} target="_blank" rel="noreferrer" aria-label="Join Discord" className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-indigo-500 text-white transition hover:bg-indigo-400 sm:flex">
            <MessageCircle size={17} />
          </Link>
          <details className="relative lg:hidden">
            <summary className="flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-lg border border-white/10 text-slate-200"><Menu size={19} /></summary>
            <div className="absolute right-0 top-12 w-56 rounded-xl border border-white/10 bg-[#0e1728] p-2 shadow-2xl">
              {[["Documentation", "/docs/getting-started"], ["Commands", "/commands"], ["Features", "/features"], ["Changelog", "/changelog"], ["Support", "/support"]].map(([label, href]) => <Link key={href} href={href} className="block rounded-lg px-3 py-2.5 text-sm text-slate-300 hover:bg-white/5 hover:text-white">{label}</Link>)}
              <Link href={site.dashboard} className="block rounded-lg px-3 py-2.5 text-sm text-indigo-200 hover:bg-white/5">Open dashboard ↗</Link>
              <Link href={site.discord} className="block rounded-lg px-3 py-2.5 text-sm text-indigo-200 hover:bg-white/5">Join Discord</Link>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
