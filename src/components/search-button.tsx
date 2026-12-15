 "use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, X } from "lucide-react";
import { searchItems } from "@/lib/site";

export default function SearchButton() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return searchItems.slice(0, 5);
    return searchItems.filter(item => `${item.title} ${item.description} ${item.category}`.toLowerCase().includes(q));
  }, [query]);

  return <>
    <button onClick={() => setOpen(true)} className="inline-flex h-10 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-white/10 px-3 text-slate-400 transition hover:border-indigo-300/30 hover:text-white" aria-label="Search documentation">
      <Search size={16}/><span className="hidden text-xs sm:inline">Search</span><kbd className="hidden rounded border border-white/10 px-1.5 py-0.5 text-[10px] text-slate-500 md:inline">Ctrl K</kbd>
    </button>
    {open && <div className="fixed inset-0 z-[100] flex items-start justify-center bg-black/70 px-4 pt-[12vh] backdrop-blur-sm" onMouseDown={e => { if (e.target === e.currentTarget) setOpen(false); }}>
      <div className="w-full max-w-xl overflow-hidden rounded-2xl border border-white/10 bg-[#0d1728] shadow-2xl">
        <div className="flex items-center gap-3 border-b border-white/10 px-4">
          <Search size={18} className="text-indigo-300"/>
          <input autoFocus value={query} onChange={e => setQuery(e.target.value)} onKeyDown={e => { if (e.key === "Escape") setOpen(false); }} placeholder="Search documentation..." className="h-14 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-slate-500"/>
          <button onClick={() => setOpen(false)} aria-label="Close search" className="rounded-md p-2 text-slate-500 hover:bg-white/5 hover:text-white"><X size={17}/></button>
        </div>
        <div className="max-h-[55vh] overflow-y-auto p-2">
          {results.length ? results.map(item => <Link key={item.href} href={item.href} onClick={() => {setOpen(false);setQuery("");}} className="block rounded-xl px-3 py-3 hover:bg-white/[0.06]">
            <span className="flex items-center justify-between"><span className="text-sm font-semibold text-slate-100">{item.title}</span><span className="text-[10px] uppercase tracking-wider text-indigo-300">{item.category}</span></span>
            <span className="mt-1 block text-xs leading-5 text-slate-400">{item.description}</span>
          </Link>) : <p className="px-4 py-8 text-center text-sm text-slate-500">No matching documentation found.</p>}
        </div>
        <div className="border-t border-white/10 px-4 py-3 text-[10px] text-slate-500">Search the MultiZeno documentation</div>
      </div>
    </div>}
  </>;
}