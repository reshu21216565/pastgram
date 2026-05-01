import { notFound } from "next/navigation";
import { heroSites } from "@/content";
import { SiteIntroClient } from "./SiteIntroClient";

export function generateStaticParams() {
  return heroSites.map((b) => ({ siteId: b.site.id }));
}

export default function SitePage({
  params,
}: {
  params: { siteId: string };
}) {
  const bundle = heroSites.find((b) => b.site.id === params.siteId);
  if (!bundle) notFound();

  return (
    <main>
      <SiteIntroClient
        site={bundle.site}
        ancestors={bundle.ancestors}
      />
    </main>
  );
}
