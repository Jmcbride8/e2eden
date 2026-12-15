import React from "react";
import { motion } from "framer-motion";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { MapPin } from "lucide-react";
import SaltonSeaInfrastructure from "@/components/roadmap/SaltonSeaInfrastructure";
import GlobalTransformation from "@/components/roadmap/GlobalTransformation";

// ─── Static narrative acts ────────────────────────────────────────────────────
const chapters = [
  {
    id: "legacy",
    act: "ACT I",
    label: "The cooling physics is proven",
    title: "Decades of Seawater Greenhouse Innovation",
    description:
      "Decades of Seawater Greenhouse projects show that saline water can cool protected crops in dry climates. E2Eden is building on that work to ask a different question: how much net freshwater can the same principle save in open or semi-open fields?",
    projects: "seawater_greenhouse",
  },
  {
    id: "deployment",
    act: "ACT II · PHASES 1–3",
    label: "Proof of concept to commercial deployment",
    title: "From One Field Test to Commercial Farms",
    description:
      "Three connected steps, each one earning the next: a small instrumented trial, an independently measured pilot, then a working commercial offer to growers.",
    phases: [
      { stage: "PHASE 1 · PROOF OF CONCEPT", phase: "R&D" },
      { stage: "PHASE 2 · AT-SCALE PILOT", phase: "US Commercialization" },
      {
        stage: "PHASE 3 · COMMERCIALIZATION",
        card: {
          title: "Commercial Deployment Across the Southwest",
          description:
            "Sales would start with heat-sensitive specialty crops, where a longer growing window, better quality or an extra harvest could justify the investment. Larger-acreage field crops follow once the model works commercially and a conservation payment mechanism exists.",
          image:
            "https://media.base44.com/images/public/6993b7c68cee7955d3266d09/92d3ade08_generated_image.png",
        },
      },
    ],
  },
  {
    id: "regional",
    act: "ACT III",
    label: "Regional terraforming & restoration",
    title: "Pacific-to-Salton Sea: A Regional Water System",
    description:
      "Act II would test one component. Act III asks whether the pieces can be combined into a water system for an entire region — ocean intake, conveyance tunnels, receiving works, farm cooling and salt management working as one. This is the most ambitious step in the roadmap: a terraforming and restoration concept that is neither approved nor yet economic. E2Eden’s 2023 proposal outlines the concept for further evaluation.",
    component: SaltonSeaInfrastructure,
  },
  {
    id: "global",
    act: "ACT IV",
    label: "Going global",
    title: "Global Transformation",
    description:
      "If a regional system can be built and operated here, the same combination of technologies could be studied basin by basin elsewhere. Act IV is the long horizon: assembling the final systems into something that could be deployed worldwide, wherever water, ecology and local agreement make the case.",
    component: GlobalTransformation,
  },
];

const CONNECTORS = [
  "E2Eden reconfigures for the US",
  "From farms to a regional system",
  "From one basin to the globe",
];

// ─── Cards ────────────────────────────────────────────────────────────────────
function CardShell({ stage, title, location, description, image, imageAlt }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-border/[0.15] bg-muted/5">
      {image && (
        <img
          src={image}
          alt={imageAlt || title}
          loading="lazy"
          decoding="async"
          className="aspect-[16/10] w-full object-cover"
        />
      )}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        {stage && (
          <p className="mb-3 text-[11px] font-semibold tracking-[0.14em] text-secondary/60">{stage}</p>
        )}
        <h3 className="mb-2 text-lg font-semibold leading-snug text-background">{title}</h3>
        {location && (
          <div className="mb-3 flex items-center gap-1.5 text-secondary/60">
            <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
            <span className="text-xs">{location}</span>
          </div>
        )}
        {description && (
          <p className="text-sm leading-relaxed text-secondary/75">{description}</p>
        )}
      </div>
    </article>
  );
}

function ProjectCard({ project, stage }) {
  const statusLabel = project.status === "completed"
    ? "COMPLETED"
    : project.status === "active" ? "IN PROGRESS" : "PLANNED";

  return (
    <CardShell
      stage={stage ?? `${statusLabel}${project.year ? ` · ${project.year}` : ""}`}
      title={project.name}
      location={project.location}
      description={project.description}
      image={project.hero_image}
      imageAlt={project.name}
    />
  );
}

function PhaseCard({ stage, card }) {
  return (
    <CardShell
      stage={stage}
      title={card.title}
      description={card.description}
      image={card.image}
      imageAlt={card.title}
    />
  );
}

// ─── Chapter Section ──────────────────────────────────────────────────────────
function ChapterSection({ chapter, projects }) {
  const Body = chapter.component;
  const phaseNames = chapter.phases?.map((phase) => phase.phase).filter(Boolean) ?? [];

  const chapterProjects = chapter.projects === "seawater_greenhouse"
    ? projects.filter((p) => p.company === "Seawater Greenhouse")
    : phaseNames.length
      ? projects.filter(
          (p) =>
            (p.company === "E2Eden" || !p.company) &&
            phaseNames.includes(p.phase) &&
            p.category !== "Visionary"
        )
      : [];

  const cards = chapter.phases
    ? chapter.phases
        .map((phase) => {
          if (phase.card) return { key: phase.stage, stage: phase.stage, card: phase.card };
          const project = chapterProjects.find((p) => p.phase === phase.phase);
          return project ? { key: project.id, stage: phase.stage, project } : null;
        })
        .filter(Boolean)
    : [...chapterProjects]
        .sort((a, b) => (a.sort_order ?? 999) - (b.sort_order ?? 999) || (a.year || "").localeCompare(b.year || ""))
        .map((project) => ({ key: project.id, project }));

  return (
    <section aria-labelledby={`roadmap-${chapter.id}`}>
      <header className="mb-7 sm:mb-9">
        <p className="mb-3 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-xs">
          <span className="font-semibold tracking-[0.16em] text-secondary/[0.85]">{chapter.act}</span>
          <span className="text-secondary/60">{chapter.label}</span>
        </p>
        <h2 id={`roadmap-${chapter.id}`} className="mb-3 text-2xl font-semibold leading-tight tracking-tight text-background sm:text-4xl">
          {chapter.title}
        </h2>
        <p className="text-pretty text-base leading-relaxed text-secondary/75 sm:text-lg">{chapter.description}</p>
      </header>

      {cards.length > 0 && (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {cards.map((item) =>
            item.card
              ? <PhaseCard key={item.key} stage={item.stage} card={item.card} />
              : <ProjectCard key={item.key} project={item.project} stage={item.stage} />
          )}
        </div>
      )}

      {Body && <Body />}
    </section>
  );
}

// ─── Chapter Transition ───────────────────────────────────────────────────────
function Connector({ label }) {
  return (
    <div className="flex items-center gap-4 py-10 sm:py-14">
      <span className="shrink-0 text-xs text-secondary/60">{label}</span>
      <div className="h-px flex-1 bg-border/20" aria-hidden="true" />
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function Roadmap() {
  const { data: projects = [] } = useQuery({
    queryKey: ["projects"],
    queryFn: () => base44.entities.Project.list("sort_order"),
  });

  return (
    <div className="min-h-screen bg-foreground">
      <div className="mx-auto max-w-6xl px-6 pb-24 pt-32 sm:px-8 sm:pt-40">

        {/* Hero Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-10 border-b border-border/20 pb-8 sm:mb-12 sm:pb-12"
        >
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-amber-400">The Story So Far</p>
          <h1 className="mb-5 max-w-4xl text-balance text-4xl font-semibold leading-[1.08] tracking-tight text-background sm:text-6xl">
            From a Single Field to a Restored Region
          </h1>
          <p className="text-pretty text-base leading-relaxed text-secondary/75 sm:text-lg">
            Thirty years of greenhouse innovation laid the foundation. Our roadmap begins with open-field research and looks toward a future of thriving farms, resilient water systems and restored desert ecosystems.
          </p>
        </motion.div>

        <section className="mb-16">
          <h2 className="text-3xl font-semibold text-background mb-4">Beyond containment. Toward restoration.</h2>
          <p className="text-secondary/75 mb-8">Protecting communities from environmental damage is essential. Our longer-term ambition is to help create the conditions for ecological and economic renewal.</p>
          <div className="grid sm:grid-cols-3 gap-5">
            {[
              ["01", "Suppression", "Control dust and reduce immediate harm from exposed lakebeds.", "https://cdn.prod.website-files.com/61fcb39f40aa4c2166e85c08/62002f2161292b7ca034e907_Salton_Sea_space_7.PNG", "Satellite view of the Salton Sea", "Salton Sea"],
              ["02", "Mitigation", "Stabilize water systems and protect existing communities and habitats.", "https://media.base44.com/images/public/6993b7c68cee7955d3266d09/957ea08d6_generated_image.png", "Concept illustration of shoreline habitat and water infrastructure", "Concept illustration"],
              ["03", "Restoration", "Explore pathways to healthier ecosystems, productive agriculture and renewed regional investment.", "https://media.base44.com/images/public/6993b7c68cee7955d3266d09/92d3ade08_generated_image.png", "Concept illustration of productive desert agriculture", "Future vision"]
            ].map(([number, title, body, image, alt, caption]) => (
              <div key={number} className="overflow-hidden rounded-xl border border-border/20">
                <div className="relative aspect-[16/10] bg-muted/10">
                  <img src={image} alt={alt} loading="lazy" decoding="async" className="h-full w-full object-cover" />
                  <span className="absolute bottom-2 right-2 rounded bg-black/70 px-2 py-1 text-[10px] text-white">{caption}</span>
                </div>
                <div className="p-6">
                <p className="text-amber-400 text-xs font-semibold mb-3">{number}</p>
                <h3 className="text-xl font-semibold text-background mb-3">{title}</h3>
                <p className="text-secondary/75 text-sm leading-relaxed">{body}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Narrative Acts */}
        <div className="space-y-0">
          {chapters.map((chapter, idx) => (
            <div key={chapter.id}>
              <ChapterSection chapter={chapter} projects={projects} />
              {idx < chapters.length - 1 && <Connector label={CONNECTORS[idx]} />}
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}