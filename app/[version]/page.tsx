import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/page-shell";
import { Player } from "@/components/player";
import { siteDescription, siteTitle } from "@/lib/site";
import { findVersion, versions } from "@/lib/versions";

type VersionPageProps = {
  params: Promise<{ version: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return versions.map(({ slug }) => ({ version: slug }));
}

export async function generateMetadata({ params }: VersionPageProps): Promise<Metadata> {
  const version = findVersion((await params).version);
  return version ? { title: `${siteTitle} ${version.label}` } : {};
}

export default async function VersionPage({ params }: VersionPageProps) {
  const version = findVersion((await params).version);
  if (!version) notFound();

  return (
    <PageShell background={version.background}>
      <Player
        src={`/audio/${version.slug}.mp3`}
        name={`${siteDescription} ${version.label}`}
        cover={version.cover}
      />
      <p className="corner bottom-left">
        <Link href="/">{siteDescription}</Link>
      </p>
      <p className="corner bottom-right">{version.label}</p>
    </PageShell>
  );
}
