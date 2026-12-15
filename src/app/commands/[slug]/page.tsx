import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import DocShell from "@/components/doc-shell";
import commands from "@/lib/commands.json";
type Command = typeof commands[number];
export function generateStaticParams(){ return commands.map(c=>({slug:c.slug})); }

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params;
  const c = commands.find(x => x.slug === slug);

  return {
    title: c ? `/${c.name} command` : "Command",
    description: c?.description ?? "MultiZeno command reference",
    alternates: {
      canonical: `/commands/${encodeURIComponent(slug)}`
    }
  };
}
export default async function Page({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const c=commands.find(x=>x.slug===slug) as Command|undefined;if(!c)notFound();return <DocShell title={`/${c.name}`} eyebrow={`${c.category.toUpperCase()} COMMAND`} description={c.description}>
<div className="mb-6 rounded-xl border border-white/10 bg-white/[0.025] p-5"><p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Default access / permission metadata</p><p className="mt-2 text-sm text-slate-200">{c.permission}</p><p className="mt-3 text-xs leading-6 text-slate-500">This is the command's default registration permission or owner classification found in the source. The command may perform additional runtime checks. Discord server administrators can also restrict commands through Server Settings → Integrations.</p></div>
<h2>Usage</h2><p>Open the Discord slash-command picker, select <code>/{c.name}</code>, then complete the options shown by Discord. The exact option list is shown below when it was available in the source definition.</p>
{c.subcommands.length>0&&<><h2>Subcommands</h2><div className="space-y-2">{c.subcommands.map((x,i)=><div key={i} className="rounded-lg border border-white/10 p-3"><code>/{c.name} {x.name}</code><p className="!mb-0 !mt-1 !text-xs">{x.description}</p></div>)}</div></>}
<h2>Options</h2>{c.options.length>0?<div className="overflow-x-auto"><table><thead><tr><th>Option</th><th>Type</th><th>Required</th><th>Description</th></tr></thead><tbody>{c.options.map((o,i)=><tr key={i}><td><code>{o.name}</code></td><td>{o.type}</td><td>{o.required?"Yes":"No"}</td><td>{o.description}</td></tr>)}</tbody></table></div>:<p>The source extractor did not identify top-level options for this command. Check the slash-command picker in Discord for the registered option schema.</p>}
<h2>Permissions and troubleshooting</h2><ul><li>You need the permission listed above if Discord enforces it as the command's default permission.</li><li>The bot must have the relevant permissions in the target channel and server.</li><li>For moderation actions, the bot's highest role must be above the target member's highest role.</li><li>If the command is missing, check that the bot is in the server and that application commands are enabled.</li></ul>
<h2>Source file</h2><p><code>{c.source}</code></p><div className="mt-8 border-t border-white/10 pt-5"><Link href="/commands" className="text-sm text-indigo-200 hover:text-white">← Back to all commands</Link></div>
</DocShell>}
