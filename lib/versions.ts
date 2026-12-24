import type { StaticImageData } from "next/image";
import airportCover from "@/public/images/airport-cover.jpg";
import cover from "@/public/images/cover.png";
import dekuCover from "@/public/images/deku-cover.jpg";
import jjkCover from "@/public/images/jjk-cover.jpg";
import nagatoroCover from "@/public/images/nagatoro-cover.jpg";

export type Version = {
  slug: string;
  label: string;
  background: string;
  cover: StaticImageData;
};

export const versions: Version[] = [
  { slug: "v1", label: "v1.0", background: "#1a1a19", cover },
  { slug: "v2", label: "v2.0", background: "#1a1a19", cover: jjkCover },
  { slug: "v3", label: "v3.0", background: "#34282c", cover: nagatoroCover },
  { slug: "v4", label: "v4.0", background: "#294961", cover: airportCover },
  { slug: "v5", label: "v5.0", background: "#151a17", cover: dekuCover },
];

export function findVersion(slug: string) {
  return versions.find((version) => version.slug === slug);
}
