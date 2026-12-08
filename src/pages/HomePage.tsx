import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Download,
  ExternalLink,
  Github,
  Mail,
  MapPin,
  Palette,
  Phone,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";
import BrandVisual from "@/components/brand/BrandVisual";
import { getServiceIcon, getSocialIcon } from "@/components/layout/icons";
import SeoHead from "@/components/layout/SeoHead";
import PortraitImage from "@/components/media/PortraitImage";
import VideoGallery from "@/components/media/VideoGallery";
import Reveal from "@/components/portfolio/Reveal";
import SectionHeader from "@/components/portfolio/SectionHeader";
import ProjectCard from "@/components/projects/ProjectCard";
import {
  CREATIVE_CATEGORIES,
  PROJECT_CATEGORIES,
  type ProjectCategoryId,
} from "@/content/types";
import { useContentRepository } from "@/content/use-content";
import { useLocale } from "@/i18n/use-locale";

type ProjectFilter = "all" | ProjectCategoryId;

const PROJECT_FILTERS: ProjectFilter[] = ["all", ...PROJECT_CATEGORIES];

export function HomePage() {
  const { locale, t, localizedPath } = useLocale();
  const repo = useContentRepository();
  const [projectCategory, setProjectCategory] = useState<ProjectFilter>("all");

  const profile = repo.getProfile(locale);
  const allPublishedProjects = repo.getPublishedProjects(locale, "all");
  const filteredProjects = repo.getPublishedProjects(locale, projectCategory).slice(0, 6);
  const services = repo.getPublishedServices(locale);
  const creativeItems = repo.getPublishedCreativeItems(locale).slice(0, 3);
  const skills = repo.getPublishedSkills(locale);
  const experience = repo.getPublishedExperience(locale);
  const certifications = repo.getPublishedCertifications(locale);
  const workflows = repo.getWorkflows(locale);
  const videos = repo.getPublishedVideos(locale);
  const socials = repo.getSocials(locale);
  const githubProfile = socials.find((s) => s.id === "github");
  const behanceProfile = socials.find((s) => s.id === "behance");

  const positioningRoles = profile.titles.slice(1);

  return (
    <>
      <SeoHead routeKey="home" />

      {/* 3.1 Executive Hero */}
      <section id="top" className="relative w-full overflow-hidden pt-28 pb-16 md:pt-32 md:pb-20">
        <div
          className="architectural-grid pointer-events-none absolute inset-0 opacity-60"
          aria-hidden="true"
        />
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute -top-28 -start-20 h-[360px] w-[360px] rounded-full bg-primary/10 blur-[110px]" />
          <div className="absolute -bottom-28 -end-20 h-[340px] w-[340px] rounded-full bg-accent/10 blur-[110px]" />
        </div>

        <div className="container-custom relative">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="text-start lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/8 px-3.5 py-1.5">
                <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
                <span className="text-xs font-semibold tracking-wide text-primary">
                  {profile.roleBadge}
                </span>
              </div>

              <h1 className="mt-6 font-heading text-4xl font-bold leading-[1.06] tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-[4rem]">
                {profile.name}
              </h1>

              <ul
                className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm font-semibold text-accent md:text-base"
                aria-label={profile.roleBadge}
              >
                {positioningRoles.map((role, index) => (
                  <li key={role} className="inline-flex items-center gap-3">
                    {index > 0 && (
                      <span className="text-border" aria-hidden="true">
                        /
                      </span>
                    )}
                    <span>{role}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
                {profile.tagline}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  to={localizedPath("/projects")}
                  className="group inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3.5 font-heading text-sm font-semibold text-primary-foreground shadow-sm transition hover:bg-primary/90"
                >
                  <span>{t.common.exploreMyWork}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>

                <Link
                  to={localizedPath("/contact")}
                  className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface-elevated px-6 py-3.5 font-heading text-sm font-semibold text-foreground transition hover:border-primary/40 hover:text-primary"
                >
                  <Sparkles className="h-4 w-4 text-accent" aria-hidden="true" />
                  <span>{t.common.contactMe}</span>
                </Link>

                {profile.cvUrl && (
                  <a
                    href={profile.cvUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-5 py-3.5 font-heading text-sm font-medium text-muted-foreground transition hover:border-primary/35 hover:text-foreground"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>{t.common.downloadResume}</span>
                  </a>
                )}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-border pt-6 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  {profile.location}
                </span>
                <a
                  href={`mailto:${profile.email}`}
                  dir="ltr"
                  className="inline-flex items-center gap-1.5 transition hover:text-primary"
                >
                  <Mail className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                  {profile.email}
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="executive-card relative mx-auto max-w-md overflow-hidden rounded-3xl p-4 lg:max-w-none">
                <BrandVisual className="absolute -end-20 -top-20 h-64 w-64 opacity-70" />
                <div className="relative z-10 overflow-hidden rounded-2xl border border-border/80 bg-surface-elevated">
                  <PortraitImage
                    asset={profile.portrait}
                    priority
                    sizes="(min-width: 1024px) 440px, (min-width: 640px) 420px, 92vw"
                    className="aspect-[4/5] w-full object-cover object-top"
                  />
                </div>
                <div className="relative z-10 mt-3.5 flex items-center justify-between gap-3 px-1">
                  <div className="text-start">
                    <div className="font-heading text-sm font-semibold text-foreground">
                      {profile.name}
                    </div>
                    <div className="text-xs text-muted-foreground">{profile.roleBadge}</div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-elevated px-2.5 py-1 text-[11px] font-medium text-muted-foreground">
                    <span className="h-1.5 w-1.5 rounded-full bg-success" aria-hidden="true" />
                    <span>{profile.location}</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3.2 About Me — Multidisciplinary Leadership & Technical Foundation */}
      <section id="about" className="container-custom section-padding border-t border-border/70">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="text-start lg:col-span-5">
            <SectionHeader
              eyebrow={t.about.eyebrow}
              title={t.about.title}
              description={profile.bio}
            />
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to={localizedPath("/about")}
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface-elevated px-5 py-2.5 text-sm font-semibold text-foreground transition hover:border-primary/40 hover:text-primary"
              >
                <span>{t.nav.about}</span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
              </Link>
              {profile.cvUrl && (
                <a
                  href={profile.cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-5 py-2.5 text-sm font-medium text-muted-foreground transition hover:border-primary/40 hover:text-foreground"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>{t.common.downloadResume}</span>
                </a>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {profile.pillars.map((pillar, i) => (
              <Reveal key={pillar.title} delay={i * 60}>
                <article className="executive-card flex h-full flex-col rounded-2xl p-6 text-start">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="font-heading text-xs font-bold tracking-widest text-primary">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="h-px w-10 bg-border" aria-hidden="true" />
                  </div>
                  <h3 className="font-heading text-base font-semibold text-foreground">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {pillar.description}
                  </p>
                  {pillar.tags && pillar.tags.length > 0 && (
                    <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
                      {pillar.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-border bg-surface-elevated px-2 py-0.5 text-[11px] font-medium text-muted-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3.3 Services & Expertise — All 7 Core Capabilities */}
      <section id="services" className="container-custom section-padding border-t border-border/70">
        <SectionHeader
          eyebrow={t.home.servicesEyebrow}
          title={t.home.servicesTitle}
          description={t.home.servicesDescription}
        />

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => {
            const Icon = getServiceIcon(service.icon);
            const isPrimary = service.accent === "primary";
            const contactHref = `${localizedPath("/contact")}?subject=${encodeURIComponent(
              service.contactSubject,
            )}`;

            return (
              <Reveal
                key={service.id}
                delay={i * 45}
                className={i === services.length - 1 ? "md:col-span-2 lg:col-span-1" : ""}
              >
                <article className="executive-card group flex h-full flex-col rounded-2xl p-6 text-start transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40">
                  <div
                    className={`mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl border ${
                      isPrimary
                        ? "border-primary/20 bg-primary/10 text-primary"
                        : "border-accent/25 bg-accent/10 text-accent"
                    }`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>

                  <h3 className="font-heading text-lg font-semibold text-foreground">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {service.summary}
                  </p>

                  <ul className="mt-5 space-y-2">
                    {service.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-center gap-2 text-xs font-medium text-muted-foreground"
                      >
                        <span
                          className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                            isPrimary ? "bg-primary" : "bg-accent"
                          }`}
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto border-t border-border pt-4">
                    <Link
                      to={contactHref}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary transition hover:underline"
                    >
                      <span>{service.ctaLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* 3.4 Featured Projects */}
      <section id="projects" className="container-custom section-padding border-t border-border/70">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            eyebrow={t.home.featuredEyebrow}
            title={t.home.featuredTitle}
            description={t.home.featuredDescription}
          />
          <Link
            to={localizedPath("/projects")}
            className="inline-flex items-center gap-2 self-start rounded-xl border border-border bg-surface-elevated px-4 py-2.5 text-sm font-semibold text-foreground transition hover:border-primary/40 hover:text-primary md:self-auto"
          >
            <span>{t.common.exploreMyWork}</span>
            <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
          </Link>
        </div>

        <div
          className="mt-8 flex flex-wrap gap-2"
          role="group"
          aria-label={t.projects.filterAria}
        >
          {PROJECT_FILTERS.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={projectCategory === category}
              onClick={() => setProjectCategory(category)}
              className={`rounded-full border px-4 py-2 text-xs font-semibold transition ${
                projectCategory === category
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-surface text-muted-foreground hover:border-primary/40 hover:text-foreground"
              }`}
            >
              {t.projects.categories[category]}
            </button>
          ))}
        </div>

        {filteredProjects.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        ) : (
          <div className="executive-card mt-10 rounded-2xl p-8 text-start md:p-10">
            <h3 className="font-heading text-xl font-semibold text-foreground">
              {t.home.featuredEmptyTitle}
            </h3>
            <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              {allPublishedProjects.length === 0
                ? t.home.featuredEmptyBody
                : t.projects.emptyCategoryBody}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {githubProfile && (
                <a
                  href={githubProfile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface-elevated px-4 py-2.5 text-sm font-medium text-foreground transition hover:border-primary/40 hover:text-primary"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>{t.common.visitGitHub}</span>
                </a>
              )}
              <Link
                to={localizedPath("/contact")}
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90"
              >
                <span>{t.common.contactMe}</span>
              </Link>
            </div>
          </div>
        )}
      </section>

      {/* 3.5 Creative Lab Preview */}
      <section
        id="creative-lab"
        className="container-custom section-padding border-t border-border/70"
      >
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            eyebrow={t.home.creativeLabEyebrow}
            title={t.home.creativeLabTitle}
            description={t.home.creativeLabDescription}
          />
          <div className="flex flex-wrap gap-2.5 self-start md:self-auto">
            {behanceProfile && (
              <a
                href={behanceProfile.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface-elevated px-4 py-2.5 text-sm font-medium text-foreground transition hover:border-primary/40 hover:text-primary"
              >
                <Palette className="h-4 w-4 text-accent" aria-hidden="true" />
                <span>{t.common.visitBehance}</span>
              </a>
            )}
            <Link
              to={localizedPath("/creative")}
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90"
            >
              <span>{t.common.exploreCreative}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {CREATIVE_CATEGORIES.map((category, idx) => (
            <Link
              key={category}
              to={`${localizedPath("/creative")}?category=${category}`}
              className="executive-card group flex flex-col justify-between rounded-2xl p-5 text-start transition hover:border-primary/40"
            >
              <span className="text-[11px] font-bold tracking-widest text-accent">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <div className="mt-4 flex items-center justify-between gap-2">
                <span className="font-heading text-sm font-semibold text-foreground transition group-hover:text-primary">
                  {t.creative.categories[category]}
                </span>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-muted-foreground transition group-hover:text-primary rtl:-scale-x-100"
                  aria-hidden="true"
                />
              </div>
            </Link>
          ))}
        </div>

        {creativeItems.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {creativeItems.map((item) => (
              <article
                key={item.slug}
                className="executive-card overflow-hidden rounded-2xl text-start"
              >
                {item.coverImage && (
                  <div className="aspect-[4/3] overflow-hidden bg-surface-elevated">
                    <img
                      src={item.coverImage.src}
                      alt={item.coverImage.alt}
                      width={item.coverImage.width}
                      height={item.coverImage.height}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}
                <div className="p-5">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-accent">
                    {t.creative.categories[item.category]}
                  </div>
                  <h3 className="mt-1 font-heading text-base font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-muted-foreground">{item.summary}</p>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="executive-card mt-6 rounded-2xl p-6 text-start md:p-8">
            <h3 className="font-heading text-base font-semibold text-foreground">
              {t.creative.emptyStateTitle}
            </h3>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              {t.creative.emptyStateBody}
            </p>
          </div>
        )}
      </section>

      {/* 3.6 Experience, Skills & Certifications */}
      <section
        id="credentials"
        className="container-custom section-padding border-t border-border/70"
      >
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            eyebrow={t.home.credentialsEyebrow}
            title={t.home.credentialsTitle}
            description={t.home.credentialsDescription}
          />
          <Link
            to={localizedPath("/about")}
            className="inline-flex items-center gap-2 self-start rounded-xl border border-border bg-surface-elevated px-4 py-2.5 text-sm font-semibold text-foreground transition hover:border-primary/40 hover:text-primary md:self-auto"
          >
            <span>{t.nav.about}</span>
            <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {skills.map((group, idx) => (
            <Reveal key={group.id} delay={idx * 45}>
              <div className="executive-card h-full rounded-2xl p-6 text-start">
                <div className="mb-4 flex items-center gap-2.5">
                  <span className="h-1.5 w-6 rounded-full bg-gradient-primary" aria-hidden="true" />
                  <h3 className="font-heading text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    {group.group}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-border bg-surface-elevated px-3 py-1.5 text-xs font-medium text-foreground"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-2">
          <div className="executive-card rounded-2xl p-6 text-start">
            <h3 className="font-heading text-base font-semibold text-foreground">
              {t.about.experienceTitle}
            </h3>
            {experience.length > 0 ? (
              <ul className="mt-4 space-y-3">
                {experience.map((entry) => (
                  <li key={entry.id} className="border-t border-border pt-3 first:border-0 first:pt-0">
                    <div className="font-heading text-sm font-semibold text-foreground">
                      {entry.role} — {entry.organization}
                    </div>
                    <div className="text-xs text-muted-foreground">{entry.period}</div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                {t.about.experienceEmpty}
              </p>
            )}
          </div>

          <div className="executive-card rounded-2xl p-6 text-start">
            <h3 className="font-heading text-base font-semibold text-foreground">
              {t.about.certificationsTitle}
            </h3>
            {certifications.length > 0 ? (
              <ul className="mt-4 space-y-3">
                {certifications.map((cert) => (
                  <li key={cert.id} className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <Award className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                      <div>
                        <div className="text-sm font-semibold text-foreground">{cert.title}</div>
                        <div className="text-xs text-muted-foreground">
                          {cert.organization} · {cert.year}
                        </div>
                      </div>
                    </div>
                    {cert.verificationUrl && (
                      <a
                        href={cert.verificationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                      >
                        <span>{t.about.verifyCredential}</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                {t.about.certificationsEmpty}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Execution Workflows */}
      <section id="workflow" className="container-custom section-padding border-t border-border/70">
        <SectionHeader
          eyebrow={t.home.workflowEyebrow}
          title={t.home.workflowTitle}
          description={t.home.workflowDescription}
        />

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="executive-card rounded-2xl p-6 text-start md:p-8">
            <div className="mb-6 flex items-center gap-3">
              <div className="h-1 w-8 rounded-full bg-primary" />
              <h3 className="font-heading text-lg font-semibold text-foreground">
                {t.home.aiWorkflowTitle}
              </h3>
            </div>
            <ol className="relative space-y-2.5">
              {workflows.aiWorkflow.map((step, idx) => (
                <Reveal
                  as="li"
                  key={step}
                  delay={idx * 40}
                  className="flex items-center gap-4 rounded-xl border border-border bg-surface-elevated/70 p-3.5"
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/12 font-heading text-xs font-bold text-primary">
                    {String(idx + 1).padStart(2, "0")}
                  </div>
                  <div className="font-heading text-sm font-semibold text-foreground">{step}</div>
                </Reveal>
              ))}
            </ol>
          </div>

          <div className="executive-card rounded-2xl p-6 text-start md:p-8">
            <div className="mb-6 flex items-center gap-3">
              <div className="h-1 w-8 rounded-full bg-accent" />
              <h3 className="font-heading text-lg font-semibold text-foreground">
                {t.home.creativePipelineTitle}
              </h3>
            </div>
            <ol className="relative space-y-2.5">
              {workflows.creativePipeline.map((step, idx) => (
                <Reveal
                  as="li"
                  key={step}
                  delay={idx * 40}
                  className="flex items-center gap-4 rounded-xl border border-border bg-surface-elevated/70 p-3.5"
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent/15 font-heading text-xs font-bold text-accent">
                    {String(idx + 1).padStart(2, "0")}
                  </div>
                  <div className="font-heading text-sm font-semibold text-foreground">{step}</div>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Verified YouTube Sessions & Media */}
      <VideoGallery
        videos={videos}
        eyebrow={t.home.videosEyebrow}
        title={t.home.videosTitle}
        description={t.home.videosDescription}
      />

      {/* 3.7 Contact Conversion Section */}
      <section className="container-custom section-padding">
        <div className="executive-card relative overflow-hidden rounded-3xl p-8 text-start md:p-12">
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-primary"
            aria-hidden="true"
          />
          <BrandVisual className="absolute -bottom-24 -end-20 h-72 w-72 opacity-50" />

          <div className="relative z-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-elevated px-3.5 py-1">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                <span className="text-xs font-medium text-muted-foreground">
                  {t.home.contactBadge}
                </span>
              </div>

              <h2 className="mt-5 font-heading text-3xl font-bold leading-tight text-foreground md:text-5xl">
                {t.home.contactTitleLead}{" "}
                <span className="text-gradient-primary">{t.home.contactTitleAccent}</span>{" "}
                {t.home.contactTitleTrail}
              </h2>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
                {t.home.contactDescription}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to={localizedPath("/contact")}
                  className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3.5 font-heading text-sm font-semibold text-primary-foreground shadow-sm transition hover:bg-primary/90"
                >
                  <span>{t.home.contactCta}</span>
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                </Link>
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface-elevated px-5 py-3.5 font-heading text-sm font-semibold text-foreground transition hover:border-primary/40 hover:text-primary"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span dir="ltr">{profile.email}</span>
                </a>
              </div>
            </div>

            <div className="space-y-3 lg:col-span-5">
              <div className="rounded-2xl border border-border bg-surface-elevated/80 p-5">
                <div className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
                  {t.contact.directChannelsHeading}
                </div>
                <div className="mt-4 space-y-3 text-sm">
                  <a
                    href={`mailto:${profile.email}`}
                    className="flex items-center gap-3 text-foreground transition hover:text-primary"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    <span dir="ltr" className="truncate font-medium">
                      {profile.email}
                    </span>
                  </a>
                  <a
                    href={`tel:${profile.phone}`}
                    className="flex items-center gap-3 text-foreground transition hover:text-primary"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    <span dir="ltr" className="font-medium">
                      {profile.phone}
                    </span>
                  </a>
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <MapPin className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    <span>{profile.location}</span>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2 border-t border-border pt-4">
                  {socials
                    .filter((s) => s.id !== "email")
                    .map((s) => {
                      const Icon = getSocialIcon(s.icon);
                      return (
                        <a
                          key={s.id}
                          href={s.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={s.name}
                          className="grid h-9 w-9 place-items-center rounded-lg border border-border bg-surface text-muted-foreground transition hover:border-primary/40 hover:text-primary"
                        >
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </a>
                      );
                    })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default HomePage;
