import type { Metadata } from "next";
import DocShell from "@/components/doc-shell";
export const metadata: Metadata = { title: "MultiZeno Changelog", description: "Read verified MultiZeno releases, improvements and bug fixes.", alternates: { canonical: "/changelog" } };
export default function Page() { return <DocShell title="Changelog" description="A history of MultiZeno updates, improvements and fixes.">
<div className="rounded-xl border border-white/10 bg-white/[0.025] p-5"><p className="!mt-0 !font-semibold !text-white">Release history will be added here</p><p className="!mb-0 !text-sm">Release notes will be published using verified Git history or confirmed release information. No release dates or version numbers are invented in this starter.</p></div>
</DocShell>; }