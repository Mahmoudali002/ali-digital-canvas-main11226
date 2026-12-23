import { Award, Download, ExternalLink, MapPin } from "lucide-react";
import BrandVisual from "@/components/brand/BrandVisual";
import SeoHead from "@/components/layout/SeoHead";
import PortraitImage from "@/components/media/PortraitImage";
import Reveal from "@/components/portfolio/Reveal";
import SectionHeader from "@/components/portfolio/SectionHeader";
import { useContentRepository } from "@/content/use-content";
import { useLocale } from "@/i18n/use-locale";
import { assetUrl } from "@/lib/asset-url";

export function AboutPage() {
  const { locale, t } = useLocale();
  const repo = useContentRepository();

  const profile = repo.getProfile(locale);
  const skills = repo.getPublishedSkills(locale);
  const experience = repo.getPublishedExperience(locale);
  const certifications = repo.getPublishedCertifications(locale);
  const education = repo.getPublishedEducation(locale);
  const languages = repo.getPublishedLanguages(locale);

  return (
    <>
      <SeoHead routeKey="about" />

      <section className="container-custom pt-28 pb-16 text-start">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <div className="executive-card relative overflow-hidden rounded-3xl p-4">
              <BrandVisual className="absolute -end-20 -top-20 h-60 w-60 opacity-60" />
              <div className="relative z-10 overflow-hidden rounded-2xl border border-border/80 bg-surface-elevated">
                <PortraitImage
                  asset={profile.portrait}
                  priority
                  sizes="(min-width: 1024px) 440px, 92vw"
                  className="aspect-[4/5] w-full object-cover object-top"
                />
              </div>
              <div className="relative z-10 mt-3.5 flex items-center justify-between gap-2 px-1">
                <div>
                  <div className="font-heading text-sm font-semibold text-foreground">
                    {profile.name}
                  </div>
                  <div className="text-xs text-muted-foreground">{profile.roleBadge}</div>
                </div>
                <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                  <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  {profile.location}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-8 lg:col-span-7">
            <SectionHeader
              as="h1"
              eyebrow={t.about.eyebrow}
              title={t.about.title}
              description={profile.bio}
            />

            <div className="executive-card rounded-2xl p-5">
              <h2 className="font-heading text-sm font-semibold text-foreground">
                {t.about.retailTitle}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {t.about.retailBody}
              </p>
            </div>

            <div>
              <h2 className="mb-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                {t.about.pillarsHeading}
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {profile.pillars.map((pillar) => (
                  <article
                    key={pillar.title}
                    className="executive-card flex flex-col rounded-2xl p-5"
                  >
                    <h3 className="font-heading text-sm font-semibold text-foreground">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                      {pillar.description}
                    </p>
                    {pillar.tags && pillar.tags.length > 0 && (
                      <div className="mt-auto flex flex-wrap gap-1.5 pt-3.5">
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
                ))}
              </div>
            </div>

            {profile.cvUrl && (
              <div>
                <a
                  href={assetUrl(profile.cvUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 font-heading text-sm font-semibold text-primary-foreground shadow-sm transition hover:bg-primary/90"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>{t.common.downloadResume}</span>
                </a>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="container-custom section-padding border-t border-border/70 text-start">
        <SectionHeader
          eyebrow={t.about.skillsEyebrow}
          title={t.about.skillsTitle}
          description={t.about.skillsDescription}
        />

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {skills.map((group, idx) => (
            <Reveal key={group.id} delay={idx * 45}>
              <div className="executive-card h-full rounded-2xl p-6">
                <div className="mb-4 flex items-center gap-2.5">
                  <div className="h-1.5 w-6 rounded-full bg-gradient-primary" />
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
      </section>

      {/* Experience */}
      <section className="container-custom section-padding border-t border-border/70 text-start">
        <SectionHeader eyebrow={t.about.experienceEyebrow} title={t.about.experienceTitle} />
        {experience.length > 0 ? (
          <div className="mt-10 space-y-4">
            {experience.map((item) => (
              <article key={item.id} className="executive-card rounded-2xl p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-heading text-lg font-semibold text-foreground">
                    {item.role} — {item.organization}
                  </h3>
                  <span className="text-xs font-medium text-muted-foreground">{item.period}</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.summary}</p>
                {item.highlights.length > 0 && (
                  <ul className="mt-3 list-disc space-y-1.5 ps-5 text-sm leading-relaxed text-muted-foreground">
                    {item.highlights.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                )}
                {item.location && (
                  <p className="mt-3 text-xs text-muted-foreground">{item.location}</p>
                )}
              </article>
            ))}
          </div>
        ) : (
          <p className="executive-card mt-6 max-w-2xl rounded-2xl p-6 text-sm leading-relaxed text-muted-foreground">
            {t.about.experienceEmpty}
          </p>
        )}
      </section>

      {/* Certifications */}
      <section className="container-custom section-padding border-t border-border/70 text-start">
        <SectionHeader
          eyebrow={t.about.certificationsEyebrow}
          title={t.about.certificationsTitle}
        />
        {certifications.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
            {certifications.map((cert) => (
              <div
                key={cert.id}
                className="executive-card flex items-center gap-4 rounded-2xl p-6"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-primary text-primary-foreground">
                  <Award className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="flex-1">
                  <div className="font-heading text-sm font-semibold text-foreground">
                    {cert.title}
                  </div>
                  {(cert.organization || cert.year) && (
                    <div className="mt-0.5 text-xs text-muted-foreground">
                      {[cert.organization, cert.year].filter(Boolean).join(" · ")}
                    </div>
                  )}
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
              </div>
            ))}
          </div>
        ) : (
          <p className="executive-card mt-6 max-w-2xl rounded-2xl p-6 text-sm leading-relaxed text-muted-foreground">
            {t.about.certificationsEmpty}
          </p>
        )}
      </section>
      {/* Education & Languages */}
      {(education.length > 0 || languages.length > 0) && (
        <section className="container-custom section-padding border-t border-border/70 text-start">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {education.length > 0 && (
              <div className="executive-card rounded-2xl p-6">
                <ul className="space-y-4">
                  {education.map((item) => (
                    <li key={item.id}>
                      <div className="font-heading text-sm font-semibold text-foreground">
                        {item.degree}
                      </div>
                      <div className="text-xs text-muted-foreground">{item.period}</div>
                      <div className="mt-1 text-xs leading-relaxed text-muted-foreground">
                        {item.institution}
                      </div>
                      {item.location && (
                        <div className="mt-1 text-xs text-muted-foreground">{item.location}</div>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {languages.length > 0 && (
              <div className="executive-card rounded-2xl p-6">
                <ul className="space-y-3">
                  {languages.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-baseline justify-between gap-3 border-t border-border pt-3 first:border-0 first:pt-0"
                    >
                      <span className="text-sm font-medium text-foreground">{item.name}</span>
                      <span className="text-xs text-muted-foreground">{item.level}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      )}

    </>
  );
}

export default AboutPage;
