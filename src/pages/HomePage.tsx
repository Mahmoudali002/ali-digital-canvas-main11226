import { ArrowRight, Download, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { getServiceIcon } from "@/components/layout/icons";
import SeoHead from "@/components/layout/SeoHead";
import VideoGallery from "@/components/media/VideoGallery";
import AICore from "@/components/portfolio/AICore";
import Particles from "@/components/portfolio/Particles";
import Reveal from "@/components/portfolio/Reveal";
import SectionHeader from "@/components/portfolio/SectionHeader";
import ProjectCard from "@/components/projects/ProjectCard";
import { useContentRepository } from "@/content/use-content";
import { useLocale } from "@/i18n/use-locale";

export function HomePage() {
  const { locale, t, localizedPath } = useLocale();
  const repo = useContentRepository();

  const profile = repo.getProfile(locale);
  const featuredProjects = repo.getFeaturedProjects(locale);
  const services = repo.getPublishedServices(locale);
  const workflows = repo.getWorkflows(locale);
  const videos = repo.getPublishedVideos(locale);

  return (
    <>
      <SeoHead routeKey="home" />

      {/* Hero */}
      <section id="top" className="relative w-full overflow-hidden pt-28 pb-12">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute -top-24 -start-24 h-[45vh] w-[45vh] rounded-full bg-primary/15 blur-[130px]" />
          <div className="absolute -bottom-24 -end-24 h-[45vh] w-[45vh] rounded-full bg-accent/15 blur-[130px]" />
        </div>

        <div className="container-custom relative">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-7">
              <div className="relative flex h-full flex-col justify-center overflow-hidden rounded-[32px] border border-white/5 bg-surface p-8 text-start md:p-12">
                <div className="absolute inset-0 opacity-[0.04] grid-mesh" />
                <div className="absolute inset-0">
                  <Particles />
                </div>
                <div className="relative z-10">
                  <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent/70" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                    </span>
                    <span className="text-[11px] font-medium tracking-wider text-muted-foreground">
                      {profile.titles.join(" • ")}
                    </span>
                  </div>

                  <h1 className="mb-6 font-heading text-5xl font-bold leading-[1.02] tracking-tight text-foreground md:text-7xl">
                    {profile.name}
                  </h1>

                  <p className="mb-10 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
                    {profile.tagline}
                  </p>

                  <div className="flex flex-wrap gap-3">
                    <Link
                      to={localizedPath("/projects")}
                      className="group inline-flex items-center gap-2 rounded-xl bg-foreground px-6 py-3.5 font-heading text-sm font-semibold text-background transition-all hover:scale-[1.02] hover:bg-white shadow-[0_0_30px_hsl(0_0%_100%/0.1)]"
                    >
                      <span>{t.common.viewProjects}</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                    <a
                      href={profile.cvUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-6 py-3.5 font-heading text-sm font-semibold text-foreground transition hover:bg-white/[0.08]"
                    >
                      <Download className="h-4 w-4" aria-hidden="true" />
                      <span>{t.common.downloadResume}</span>
                    </a>
                    <Link
                      to={localizedPath("/contact")}
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-primary px-6 py-3.5 font-heading text-sm font-semibold text-primary-foreground shadow-glow transition hover:opacity-90"
                    >
                      <Sparkles className="h-4 w-4" aria-hidden="true" />
                      <span>{t.common.hireMe}</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-6 lg:col-span-5">
              <div className="relative flex h-full min-h-[320px] items-center justify-center overflow-hidden rounded-[32px] border border-white/5 bg-surface p-8">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent" />
                <AICore />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section id="about" className="container-custom section-padding">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-[32px] border border-white/5 bg-surface p-4">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
              <img
                src={profile.portrait.src}
                alt={profile.portrait.alt}
                width={profile.portrait.width}
                height={profile.portrait.height}
                loading="lazy"
                decoding="async"
                className="relative z-10 aspect-[4/5] w-full rounded-2xl object-cover"
              />
            </div>
          </Reveal>

          <div className="flex flex-col gap-8 text-start lg:col-span-7">
            <SectionHeader
              eyebrow={t.about.eyebrow}
              title={t.about.title}
              description={profile.bio}
            />

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {profile.pillars.map((pillar, i) => (
                <Reveal key={pillar.title} delay={i * 70}>
                  <div className="h-full rounded-2xl border border-white/5 bg-surface p-5">
                    <div className="mb-1 font-heading text-sm font-semibold text-foreground">
                      {pillar.title}
                    </div>
                    <div className="text-sm text-muted-foreground">{pillar.description}</div>
                  </div>
                </Reveal>
              ))}
            </div>

            <div>
              <Link
                to={localizedPath("/about")}
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-foreground transition hover:bg-white/[0.08]"
              >
                <span>{t.nav.about}</span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Published Work */}
      <section id="projects" className="container-custom section-padding">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            eyebrow={t.home.featuredEyebrow}
            title={t.home.featuredTitle}
            description={t.home.featuredDescription}
          />
          <Link
            to={localizedPath("/projects")}
            className="inline-flex items-center gap-2 self-start rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm text-foreground hover:bg-white/[0.06] md:self-auto"
          >
            <span>{t.common.viewProjects}</span>
            <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
          </Link>
        </div>

        {featuredProjects.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-3xl border border-white/10 bg-surface p-8 text-start md:p-10">
            <h3 className="font-heading text-xl font-semibold text-foreground">
              {t.home.featuredEmptyTitle}
            </h3>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              {t.home.featuredEmptyBody}
            </p>
          </div>
        )}
      </section>

      {/* Services */}
      <section id="services" className="container-custom section-padding">
        <SectionHeader
          eyebrow={t.home.servicesEyebrow}
          title={t.home.servicesTitle}
          description={t.home.servicesDescription}
        />

        <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
          {services.map((service, i) => {
            const Icon = getServiceIcon(service.icon);
            const accent = service.accent === "violet" ? "text-primary" : "text-accent";
            const accentBg = service.accent === "violet" ? "bg-primary/10" : "bg-accent/10";
            return (
              <Reveal key={service.id} delay={i * 60} className={service.span}>
                <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/5 bg-surface p-7 text-start transition-all duration-500 hover:-translate-y-1 hover:border-primary/30">
                  <div className={`mb-6 inline-flex h-11 w-11 items-center justify-center rounded-xl ${accentBg}`}>
                    <Icon className={`h-5 w-5 ${accent}`} aria-hidden="true" />
                  </div>
                  <h3 className="font-heading text-xl font-semibold text-foreground">{service.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{service.summary}</p>
                  <ul className="mt-5 space-y-1.5">
                    {service.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span
                          className={`h-1 w-1 shrink-0 rounded-full ${
                            service.accent === "violet" ? "bg-primary" : "bg-accent"
                          }`}
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Workflow */}
      <section id="workflow" className="container-custom section-padding">
        <SectionHeader
          eyebrow={t.home.workflowEyebrow}
          title={t.home.workflowTitle}
          description={t.home.workflowDescription}
        />

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-white/5 bg-surface p-6 text-start md:p-8">
            <div className="mb-6 flex items-center gap-3">
              <div className="h-1 w-8 rounded-full bg-primary" />
              <h3 className="font-heading text-lg font-semibold text-foreground">
                {t.home.aiWorkflowTitle}
              </h3>
            </div>
            <ol className="relative space-y-3">
              {workflows.aiWorkflow.map((step, idx) => (
                <Reveal
                  as="li"
                  key={step}
                  delay={idx * 50}
                  className="flex items-center gap-4 rounded-2xl border border-white/5 bg-background/50 p-4"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 font-heading text-xs font-semibold text-primary-glow">
                    {String(idx + 1).padStart(2, "0")}
                  </div>
                  <div className="font-heading text-sm font-semibold text-foreground">{step}</div>
                </Reveal>
              ))}
            </ol>
          </div>

          <div className="rounded-3xl border border-white/5 bg-surface p-6 text-start md:p-8">
            <div className="mb-6 flex items-center gap-3">
              <div className="h-1 w-8 rounded-full bg-accent" />
              <h3 className="font-heading text-lg font-semibold text-foreground">
                {t.home.creativePipelineTitle}
              </h3>
            </div>
            <ol className="relative space-y-3">
              {workflows.creativePipeline.map((step, idx) => (
                <Reveal
                  as="li"
                  key={step}
                  delay={idx * 50}
                  className="flex items-center gap-4 rounded-2xl border border-white/5 bg-background/50 p-4"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent/10 font-heading text-xs font-semibold text-accent">
                    {String(idx + 1).padStart(2, "0")}
                  </div>
                  <div className="font-heading text-sm font-semibold text-foreground">{step}</div>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Videos */}
      <VideoGallery
        videos={videos}
        eyebrow={t.home.videosEyebrow}
        title={t.home.videosTitle}
        description={t.home.videosDescription}
      />

      {/* Contact CTA */}
      <section className="container-custom section-padding">
        <div className="relative overflow-hidden rounded-[36px] border border-white/5 bg-surface p-8 text-start md:p-14">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/15 via-transparent to-accent/15" />
          <div className="relative max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              <span className="text-[11px] font-medium text-muted-foreground">
                {t.home.contactBadge}
              </span>
            </div>
            <h2 className="mt-5 font-heading text-3xl font-bold leading-tight text-foreground md:text-5xl">
              {t.home.contactTitleLead}{" "}
              <span className="text-gradient-primary">{t.home.contactTitleAccent}</span>{" "}
              {t.home.contactTitleTrail}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              {t.home.contactDescription}
            </p>
            <div className="mt-8">
              <Link
                to={localizedPath("/contact")}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-primary px-6 py-3.5 font-heading text-sm font-semibold text-primary-foreground shadow-glow transition hover:opacity-90"
              >
                <span>{t.home.contactCta}</span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default HomePage;
