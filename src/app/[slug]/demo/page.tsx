import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

import { FEATURED_PROJECTS } from "@/data/projects";

const siteUrl = "https://shivakrishna.vercel.app";

export function generateStaticParams() {
  return FEATURED_PROJECTS.map(({ id }) => ({ slug: id }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const project = FEATURED_PROJECTS.find(({ id }) => id === params.slug);
  if (!project) return {};

  const title = `${project.name} demo | Shiva Krishna`;
  const description = `${project.short} Watch a product demo of ${project.name}, a ${project.category} project by Shiva Krishna.`;
  const thumbnail = new URL(project.screenshots[0].src, siteUrl).toString();
  const video = new URL(project.videoUrl, siteUrl).toString();

  return {
    title,
    description,
    alternates: { canonical: `/${project.id}/demo` },
    openGraph: {
      type: "video.other",
      url: `/${project.id}/demo`,
      title,
      description,
      videos: [{ url: video, type: "video/mp4" }],
      images: [{ url: thumbnail, alt: `${project.name} product demo` }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [thumbnail],
    },
  };
}

export default function ProjectDemoPage({ params }: { params: { slug: string } }) {
  const project = FEATURED_PROJECTS.find(({ id }) => id === params.slug);
  if (!project) notFound();

  const videoUrl = new URL(project.videoUrl, siteUrl).toString();
  const thumbnailUrl = new URL(project.screenshots[0].src, siteUrl).toString();
  const videoSchema = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: `${project.name} product demo`,
    description: project.description,
    thumbnailUrl,
    contentUrl: videoUrl,
    embedUrl: `${siteUrl}/${project.id}/demo`,
    creator: { "@type": "Person", name: "Shiva Krishna", url: siteUrl },
  };

  return (
    <div className="project-demo-page">
      <header className="project-demo-topbar">
        <Link href="/#work" className="project-demo-back">
          <ArrowLeft size={16} aria-hidden="true" /> Portfolio
        </Link>
        <span>SHIVA KRISHNA <i /> PRODUCT DEMO</span>
      </header>

      <main className="project-demo-main">
        <div className="project-demo-heading">
          <Image src={project.logo} alt="" width={38} height={38} priority />
          <div>
            <p>{project.category}</p>
            <h1>{project.name}</h1>
          </div>
          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="project-demo-live">
            Live product <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>

        <div className="project-demo-video-frame">
          <video
            className="project-demo-video"
            controls
            playsInline
            preload="metadata"
            poster={project.screenshots[0].src}
            aria-label={`${project.name} product demo video`}
          >
            <source src={project.videoUrl} type="video/mp4" />
            Your browser does not support embedded video. <a href={project.videoUrl}>Open the video directly</a>.
          </video>
        </div>
      </main>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(videoSchema).replace(/</g, "\\u003c") }}
      />
    </div>
  );
}
