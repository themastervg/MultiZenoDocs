import Link from "next/link";
import { ChevronRight, CircleHelp } from "lucide-react";
import { navigation } from "@/lib/site";

export default function DocShell({ title, description, eyebrow = "DOCUMENTATION", children }: { title: string; description: string; eyebrow?: string; children: React.ReactNode }) {
  return <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-5 py-10 lg:grid-cols-[230px_minmax(0,760px)_190px] lg:px-8 lg:py-14">
    <aside className="hidden lg:block">
      <div className="sticky top-28 space-y-8">
        {navigation.map(group => <div key={group.title}>
          <p className="mb-3 text-[10px] font-bold tracking-[.18em] text-slate-500">{group.title}</p>
          <nav className="space-y-1">{group.items.map(item => <Link key={item.href} href={item.href} className="block rounded-lg px-3 py-2 text-[13px] text-slate-400 transition hover:bg-white/[0.04] hover:text-white">{item.label}</Link>)}</nav>
        </div>)}
      </div>
    </aside>
    <main className="min-w-0">
      <div className="mb-8 flex items-center gap-2 text-xs text-slate-500"><Link href="/" className="hover:text-white">Home</Link><ChevronRight size={13}/><span className="text-slate-300">{eyebrow}</span></div>
      <div className="mb-9 border-b border-white/[0.08] pb-8">
        <p className="mb-3 text-[10px] font-bold tracking-[.2em] text-indigo-300">{eyebrow}</p>
        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">{title}</h1>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400">{description}</p>
      </div>
      <article className="prose-doc">{children}</article>
    </main>
    <aside className="hidden xl:block">
      <div className="sticky top-28 rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
        <p className="mb-3 text-[10px] font-bold tracking-[.16em] text-slate-500">ON THIS PAGE</p>
        <p className="text-xs text-slate-500">Use the page headings to navigate this guide.</p>
        <div className="mt-5 border-t border-white/[0.07] pt-4"><Link href="/support" className="flex items-center gap-2 text-xs text-slate-400 hover:text-indigo-200"><CircleHelp size={14}/> Need help?</Link></div>
      </div>
    </aside>
  </div>;
}