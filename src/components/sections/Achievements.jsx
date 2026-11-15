import ExternalLink from "@/components/ui/ExternalLink";
import Reveal from "@/components/ui/Reveal";
import Section from "@/components/ui/Section";
import SectionHead from "@/components/ui/SectionHead";
import { achievements, leadership } from "@/data/achievements";

export default function Achievements() {
  const icpc = achievements.find((a) => a.id === "icpc");
  const asteria = achievements.find((a) => a.id === "asteria");

  return (
    <>
      <Section id="achievements" tone="ink">
        <SectionHead
          index="04 /"
          eyebrow="Recognition"
          title="Achievements & Milestones"
          tone="ink"
          description="Verified competitive milestones and contest accomplishments — no inflated metrics."
        />

        <div className="space-y-6">
          {/* Featured ICPC Milestone */}
          {icpc && (
            <Reveal delay={0}>
              <article className="group relative overflow-hidden border border-accent/35 bg-ink-panel p-6 sm:p-10 transition-[border-color,box-shadow,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-accent/70 hover:shadow-[0_0_36px_rgba(212,175,55,0.07)]">
                {/* Subtle gold ambient line on top */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-accent to-transparent opacity-80"
                />

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="eyebrow flex items-center gap-2.5 text-accent-ink">
                    <span className="font-mono text-accent">01 /</span>
                    <span>{icpc.kind}</span>
                  </p>
                  <span className="inline-flex items-center gap-2 border border-accent/40 bg-accent/10 px-3 py-1 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-accent-strong">
                    <span
                      aria-hidden="true"
                      className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-accent"
                    />
                    {icpc.badge}
                  </span>
                </div>

                <div className="mt-5">
                  <h3 className="font-display text-display-lg font-bold text-on-ink tracking-tight">
                    {icpc.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs uppercase tracking-[0.16em] text-accent-ink/80">
                    {icpc.subtitle}
                  </p>
                </div>

                <p className="mt-5 max-w-3xl text-base leading-relaxed text-muted-ink sm:text-[1.025rem]">
                  {icpc.body}
                </p>

                {/* Technical Specs Grid */}
                {icpc.stats && (
                  <dl className="mt-8 grid grid-cols-1 gap-px border border-hairline-ink bg-hairline-ink sm:grid-cols-2 lg:grid-cols-4">
                    {icpc.stats.map((stat) => (
                      <div
                        key={stat.label}
                        className="bg-ink-panel p-4 transition-colors duration-150 hover:bg-surface/40"
                      >
                        <dt className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-accent-ink">
                          {stat.label}
                        </dt>
                        <dd className="mt-1.5 font-display text-sm font-semibold text-on-ink">
                          {stat.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                )}

                {/* Highlights List */}
                {icpc.highlights && (
                  <div className="mt-8 border-t border-hairline-ink pt-6">
                    <p className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-accent-ink">
                      Contest Highlights
                    </p>
                    <ul className="mt-3 space-y-2.5">
                      {icpc.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-3 text-sm leading-relaxed text-muted-ink"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {icpc.link && (
                  <div className="mt-8 flex items-center justify-between border-t border-hairline-ink pt-6">
                    <ExternalLink
                      href={icpc.link}
                      className="group/link inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-accent-ink transition-colors duration-150 hover:text-white"
                      showIcon={false}
                    >
                      <span>{icpc.linkLabel || "Verify handle"}</span>
                      <span
                        aria-hidden="true"
                        className="transition-transform duration-150 group-hover/link:translate-x-1"
                      >
                        →
                      </span>
                    </ExternalLink>
                    <span className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-muted-ink">
                      Handle: HrishiiLit
                    </span>
                  </div>
                )}
              </article>
            </Reveal>
          )}

          {/* Hackathon Achievement */}
          {asteria && (
            <Reveal delay={90}>
              <article className="border border-hairline-ink bg-ink-panel p-6 sm:p-8 transition-[border-color,box-shadow] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-hairline-strong">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="eyebrow flex items-center gap-2.5 text-accent-ink">
                    <span className="font-mono text-accent">02 /</span>
                    <span>{asteria.kind}</span>
                  </p>
                  <span className="border border-hairline-ink px-2.5 py-0.5 font-mono text-[0.66rem] uppercase tracking-[0.14em] text-muted-ink">
                    {asteria.badge}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-display-md font-bold text-on-ink">
                  {asteria.title}
                </h3>
                <p className="mt-1 font-mono text-xs uppercase tracking-[0.14em] text-muted-ink">
                  {asteria.subtitle}
                </p>

                <p className="mt-4 text-[0.95rem] leading-relaxed text-muted-ink">
                  {asteria.body}
                </p>

                {asteria.highlights && (
                  <ul className="mt-5 space-y-2 border-t border-hairline-ink pt-5">
                    {asteria.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-muted-ink"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-1 h-1 w-1 shrink-0 rounded-full bg-accent-ink"
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            </Reveal>
          )}
        </div>
      </Section>

      <Section id="leadership" className="border-b border-hairline">
        <div className="grid gap-8 lg:grid-cols-[0.35fr_0.65fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow text-muted">
              <span className="text-accent-text">04 /</span> {leadership.eyebrow}
            </p>
          </Reveal>
          <Reveal delay={80}>
            <div>
              <h2 className="font-display text-display-lg font-bold text-ink">
                {leadership.title}
              </h2>
              <p className="mt-5 max-w-2xl text-base sm:text-lg">
                {leadership.body}
              </p>
              <ul className="mt-8 grid gap-0 border-t border-hairline sm:grid-cols-3">
                {leadership.points.map((point) => (
                  <li
                    key={point}
                    className="group border-b border-hairline py-4 pr-4 text-[0.9rem] leading-snug sm:border-b-0 sm:border-r sm:px-5 sm:first:pl-0 sm:last:border-r-0 transition-colors duration-150 hover:text-ink"
                  >
                    <span className="font-mono text-xs text-accent-text mr-2 transition-transform duration-150 group-hover:translate-x-0.5 inline-block">
                      ↳
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
