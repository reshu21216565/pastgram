import { notFound } from "next/navigation";
import { heroSites } from "@/content";
import { FeedClient } from "./FeedClient";

export function generateStaticParams() {
  return heroSites.map((b) => ({ siteId: b.site.id }));
}

export default function SiteFeedPage({
  params,
}: {
  params: { siteId: string };
}) {
  const bundle = heroSites.find((b) => b.site.id === params.siteId);
  if (!bundle) notFound();

  return (
    <main className="min-h-[100svh]">
      <FeedClient
        site={bundle.site}
        ancestors={bundle.ancestors}
        posts={bundle.posts}
        stories={bundle.stories}
      />
    </main>
  );
}
