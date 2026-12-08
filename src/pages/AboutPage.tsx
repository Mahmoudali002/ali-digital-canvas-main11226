import { Award, Download, ExternalLink } from "lucide-react";
import SeoHead from "@/components/layout/SeoHead";
import Reveal from "@/components/portfolio/Reveal";
import SectionHeader from "@/components/portfolio/SectionHeader";
import { useContentRepository } from "@/content/use-content";
import { useLocale } from "@/i18n/use-locale";

export function AboutPage() {
  const { locale, t } = useLocale();
  const repo = useContentRepository();

  const profile = repo.getProfile(locale);
  const skills = repo.getPublishedSkills(locale);
  const experience = repo.getPublishedExperience(locale);
  const certifications = repo.getPublishedCertifications(locale);

  return (
    <>
      <SeoHead routeKey="about" />

      <section className="container-custom pt-32 pb-16 text-start">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-[32px] border border-white/5 bg-surface p-4">
              <img
                src={profile.portrait.src}
                alt={profile.portrait.alt}
                width={profile.portrait.width}
                height={profile.portrait.height}
                decoding="async"
                className="aspect-[4/5] w-full rounded-2xl object-cover"
              />
            </div>
          </div>

          <div className="flex flex-col gap-8 lg:col-span-7">
            <SectionHeader
              as="h1"
              eyebrow={t.about.eyebrow}
              title={t.about.title}
              description={profile.bio}
            />

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {profile.pillars.map((pillar) => (
                <div key={pillar.title} className="rounded-2xl border border-white/5 bg-surface p-5">
                  <h2 className="font-heading text-sm font-semibold text-foreground">
                    {pillar.title}
                  </h2>
                  <p className="mt-1 text-sm text-muted-foreground">{pillar.description}</p>
                </div>
              ))}
            </div>

            <div>
              <a
                href={profile.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-foreground px-6 py-3 font-heading text-sm font-semibold text-background transition hover:bg-foreground/90"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{t.common.downloadResume}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="container-custom section-padding text-start">
        <SectionHeader
          eyebrow={t.about.skillsEyebrow}
          title={t.about.skillsTitle}
          description={t.about.skillsDescription}
        />

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {skills.map((group, idx) => (
            <Reveal key={group.id} delay={idx * 50}>
              <div className="h-full rounded-3xl border border-white/5 bg-surface p-6">
                <div className="mb-4 flex items-center gap-2">
                  <div className="h-1 w-6 rounded-full bg-gradient-primary" />
                  <h3 className="font-heading text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    {group.group}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-foreground"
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
      <section className="container-custom section-padding text-start">
        <SectionHeader eyebrow={t.about.experienceEyebrow} title={t.about.experienceTitle} />
        {experience.length > 0 ? (
          <div className="mt-10 space-y-4">
            {experience.map((item) => (
              <article key={item.id} className="rounded-3xl border border-white/5 bg-surface p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-heading text-lg font-semibold text-foreground">
                    {item.role} — {item.organization}
                  </h3>
                  <span className="text-xs text-muted-foreground">{item.period}</span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{item.summary}</p>
              </article>
            ))}
          </div>
        ) : (
          <p className="mt-6 max-w-2xl rounded-2xl border border-white/5 bg-surface p-6 text-sm text-muted-foreground">
            {t.about.experienceEmpty}
          </p>
        )}
      </section>

      {/* Certifications */}
      <section className="container-custom section-padding text-start">
        <SectionHeader
          eyebrow={t.about.certificationsEyebrow}
          title={t.about.certificationsTitle}
        />
        {certifications.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
            {certifications.map((cert) => (
              <div
                key={cert.id}
                className="flex items-center gap-4 rounded-3xl border border-white/5 bg-surface p-6"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-primary text-primary-foreground">
                  <Award className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="flex-1">
                  <div className="font-heading text-sm font-semibold text-foreground">
                    {cert.title}
                  </div>
                  <div className="mt-0.5 text-xs text-muted-foreground">
                    {cert.organization} • {cert.year}
                  </div>
                </div>
                {cert.verificationUrl && (
                  <a
                    href={cert.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-primary-glow hover:underline"
                  >
                    <span>{t.about.verifyCredential}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            ))}
          </div>
        ) : (
          <p className="mt-6 max-w-2xl rounded-2xl border border-white/5 bg-surface p-6 text-sm text-muted-foreground">
            {t.about.certificationsEmpty}
          </p>
        )}
      </section>
    </>
  );
}

export default AboutPage;
