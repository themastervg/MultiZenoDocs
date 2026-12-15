import type { Metadata } from "next";
import Link from "next/link";
import DocShell from "@/components/doc-shell";
import commands from "@/lib/commands.json";
export const metadata: Metadata = { title: "All Commands", description: "Complete source-derived MultiZeno Discord bot slash command reference.", alternates: { canonical: "/commands" } };
const groups = ["Community", "Moderation", "Owner"];
export default function Page() { return <DocShell title="Command reference" description={`Browse ${commands.length} command files discovered in the supplied MultiZeno source archive. Each reference includes the registered name, source description, permission information and options where they could be extracted.`}>
<div className="mb-7 rounded-xl border border-indigo-300/20 bg-indigo-400/[0.06] p-4 text-sm text-indigo-100">This reference is generated from the supplied bot source archive. A command's actual access can also depend on checks inside its execute handler, Discord role hierarchy and channel overwrites.</div>
<div className="mb-8 grid grid-cols-3 gap-3">{groups.map(g=><div key={g} className="rounded-xl border border-white/10 bg-white/[0.025] p-4"><p className="text-xs text-slate-400">{g}</p><p className="mt-1 text-2xl font-bold text-white">{commands.filter(c=>c.category===g).length}</p></div>)}</div>
{groups.map(group=><section key={group} className="mb-10"><h2>{group} commands</h2><div className="grid gap-3 sm:grid-cols-2">{commands.filter(c=>c.category===group).map(c=><Link key={c.slug} href={`/commands/${encodeURIComponent(c.slug)}`} className="rounded-xl border border-white/10 bg-white/[0.02] p-4 transition hover:border-indigo-300/30 hover:bg-white/[0.04]"><div className="flex items-center justify-between gap-3"><code className="text-sm text-indigo-200">/{c.name}</code><span className="text-[10px] uppercase tracking-wider text-slate-500">{c.category}</span></div><p className="mt-2 text-xs leading-6 text-slate-400">{c.description}</p><p className="mt-3 text-[11px] text-slate-500">Permission: {c.permission}</p></Link>)}</div></section>)}
</DocShell>; }
