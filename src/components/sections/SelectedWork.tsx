"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/content";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { fadeUp, viewportOnce } from "@/lib/motion";

export function SelectedWork() {
  return (
    <section id="work" className="bg-paper py-24 sm:py-32 lg:py-40">
      <Container>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Eyebrow bracket>Selected work</Eyebrow>
            <h2 className="mt-6 max-w-xl font-display text-[clamp(2.25rem,5vw,3.6rem)] leading-[1.05] text-ink">
              A few spaces we&apos;ve shaped recently.
            </h2>
          </div>
          <Button href="#contact" variant="ghost" className="link-underline">
            View all projects
          </Button>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-x-6 gap-y-14 lg:grid-cols-12">
          <ProjectCard project={projects[0]} className="lg:col-span-7" ratio="aspect-[16/11]" index={0} />
          <ProjectCard project={projects[1]} className="lg:col-span-5" ratio="aspect-[4/5]" index={1} />
          <ProjectCard project={projects[2]} className="lg:col-span-12" ratio="aspect-[16/8]" index={2} />
        </div>
      </Container>
    </section>
  );
}

function ProjectCard({
  project,
  className,
  ratio,
  index,
}: {
  project: (typeof projects)[number];
  className?: string;
  ratio: string;
  index: number;
}) {
  return (
    <motion.article
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      transition={{ delay: index * 0.05 }}
      className={className}
    >
      <a href="#contact" className="group block">
        <div className={`relative ${ratio} overflow-hidden rounded-[14px] bg-cream`}>
          <Image
            src={project.image}
            alt={`${project.title} — ${project.category} interior in ${project.location}`}
            fill
            sizes="(max-width: 1024px) 100vw, 60vw"
            className="object-cover transition-transform duration-[1100ms] ease-editorial group-hover:scale-[1.045]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/30 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          <span className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full bg-paper/90 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-label text-ink backdrop-blur">
            {project.category}
          </span>
          <span className="absolute bottom-4 right-4 flex h-11 w-11 translate-y-2 items-center justify-center rounded-full bg-paper text-ink opacity-0 transition-all duration-500 ease-editorial group-hover:translate-y-0 group-hover:opacity-100">
            <ArrowUpRight size={18} strokeWidth={1.75} />
          </span>
        </div>

        <div className="mt-5 flex items-start justify-between gap-4">
          <div>
            <h3 className="font-display text-2xl text-ink transition-colors group-hover:text-accent-deep sm:text-[28px]">
              {project.title}
            </h3>
            <p className="mt-1 text-[13px] text-muted">{project.location}</p>
          </div>
          <div className="flex shrink-0 gap-6 pt-1 text-right">
            <Meta label="Area" value={project.area} />
            <Meta label="Year" value={project.year} />
          </div>
        </div>
      </a>
    </motion.article>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[10px] uppercase tracking-label text-muted/70">{label}</p>
      <p className="mt-0.5 text-[13px] font-medium text-ink">{value}</p>
    </div>
  );
}
