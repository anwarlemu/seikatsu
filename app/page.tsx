import Link from "next/link";
import { PageShell } from "@/components/page-shell";
import { siteDescription } from "@/lib/site";
import { versions } from "@/lib/versions";

export default function HomePage() {
  return (
    <PageShell background="#1a1a19">
      <nav className="hero">
        {versions.map((version) => (
          <Link key={version.slug} href={`/${version.slug}`}>
            {`${siteDescription} ${version.label}`}
          </Link>
        ))}
      </nav>
    </PageShell>
  );
}
