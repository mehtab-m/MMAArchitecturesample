import Image from 'next/image';
import Hero from '@/components/Hero';
import Marquee from '@/components/Marquee';
import Reveal from '@/components/Reveal';
import SplitText from '@/components/SplitText';
import Counter from '@/components/Counter';
import ParallaxImage from '@/components/ParallaxImage';
import ProjectDrawing from '@/components/ProjectDrawing';
import ProcessSteps from '@/components/ProcessSteps';
import MilestoneBand from '@/components/MilestoneBand';
import Sectors from '@/components/Sectors';
import Timeline from '@/components/Timeline';
import Badge from '@/components/Badge';
import ContactForm from '@/components/ContactForm';
import { credentials, media, projects, services, site, stats } from '@/lib/content';

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />

      {/* ---------- Practice ---------- */}
      <section className="section practice" id="practice" data-sheet="A-101 · The practice">
        <div className="section__head">
          <Reveal><p className="eyebrow mono">A-101 — The practice</p></Reveal>
          <SplitText className="h2" text="A practice that is good at *problem solving* and *communication*." />
        </div>

        <div className="practice__grid">
          <ParallaxImage src={media.drafting.src} alt={media.drafting.alt} className="practice__img" />
          <div className="practice__text">
            <Reveal>
              <blockquote className="quote">
                <p>“{site.intro}”</p>
              </blockquote>
            </Reveal>
            <Reveal delay={0.1}>
              <p>
                {site.about} Whatever your project&apos;s parameters, we can put together a strong team to make
                your dream a reality.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <p>We care about making a positive difference in the built environment through design and hard work.</p>
            </Reveal>
            <Reveal delay={0.3}>
              <a href="#about" className="link-line">Meet the architect</a>
            </Reveal>
          </div>
        </div>

        <ul className="stats">
          {stats.map((s, i) => (
            <li key={s.label}>
              <Reveal delay={i * 0.1}>
                <strong><Counter to={s.value} suffix={s.suffix} /></strong>
                <span className="mono">{s.label}</span>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      {/* ---------- Experience timeline ---------- */}
      <MilestoneBand />

      {/* ---------- Building types ---------- */}
      <section className="section sectors-section" id="expertise" data-sheet="A-201 · Building types">
        <div className="section__head section__head--row">
          <div>
            <Reveal><p className="eyebrow mono">A-201 — Building types</p></Reveal>
            <SplitText className="h2" text="Four building types. *One architect* who has drawn them all." />
          </div>
          <Reveal delay={0.2}>
            <p className="section__note">
              From campus master plans to a single storefront, each of these is work Mitchel has designed,
              documented and followed onto the job site until the building was standing.
            </p>
          </Reveal>
        </div>
        <Sectors />
      </section>

      {/* ---------- Recent projects ---------- */}
      <section className="section projects" id="work" data-sheet="A-301 · Recent projects">
        <div className="section__head section__head--row">
          <div>
            <Reveal><p className="eyebrow mono">A-301 — Recent projects</p></Reveal>
            <SplitText className="h2" text="Built with *good teams*." />
          </div>
          <Reveal delay={0.2}>
            <p className="section__note">
              From fast-paced commercial builds to small local businesses, MMA brings the same care to each one.
            </p>
          </Reveal>
        </div>

        <div className="projects__list">
          {projects.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.12}>
              <article className="project-card">
                <ProjectDrawing kind={p.drawing} label={p.drawingLabel} />
                <div className="project-card__body">
                  <p className="mono project-card__meta">
                    {p.category}
                    {p.location ? ` · ${p.location}` : ''}
                    {p.year ? ` · ${p.year}` : ''}
                  </p>
                  <h3>{p.title}</h3>
                  {p.body.map((b) => (
                    <p key={b}>{b}</p>
                  ))}
                  <dl className="project-card__specs mono">
                    {p.specs.map((s) => (
                      <div key={s.label}>
                        <dt>{s.label}</dt>
                        <dd>{s.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- Services ---------- */}
      <section className="section section--dark services" id="services" data-sheet="A-401 · Services">
        <div className="services__bg" aria-hidden="true">
          <Image src={media.facade.src} alt="" fill sizes="100vw" />
        </div>
        <div className="section__head">
          <Reveal><p className="eyebrow mono">A-401 — Services</p></Reveal>
          <SplitText className="h2" text="From the first sketch *to the last punch list*." />
        </div>

        <div className="services__grid">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.1} className="service">
              <span className="service__no mono">{s.no}</span>
              <svg className="service__icon" viewBox="0 0 64 64" aria-hidden="true">
                <path d={s.icon} />
              </svg>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className="selective">
          <p className="mono">Also from Mitchel Marshall</p>
          <h3>Selective Development LLC</h3>
          <p>
            Through Selective Development, we look for the best projects and opportunities to be involved with,
            and pursue success together with you.
          </p>
        </Reveal>
      </section>

      {/* ---------- Process ---------- */}
      <section className="section process" id="process" data-sheet="A-501 · Process">
        <div className="process__head">
          <div className="section__head">
            <Reveal><p className="eyebrow mono">A-501 — How we work</p></Reveal>
            <SplitText className="h2" text="Every stage of *building design*." />
          </div>
          <ParallaxImage src={media.plan.src} alt={media.plan.alt} className="process__img" sizes="(min-width: 900px) 35vw, 100vw" />
        </div>
        <ProcessSteps />
      </section>

      {/* ---------- The architect ---------- */}
      <section className="section profile" id="about" data-sheet="A-601 · The architect">
        <div className="section__head">
          <Reveal><p className="eyebrow mono">A-601 — The architect</p></Reveal>
          <SplitText className="h2" text="A Mississippi native, *at home in Birmingham*." />
        </div>

        <div className="profile__grid">
          <Reveal rv="left" className="profile__card">
            <div className="profile__badge">
              <svg viewBox="0 0 200 200" className="spin-text" aria-hidden="true">
                <defs>
                  <path id="circ" d="M100,100 m-82,0 a82,82 0 1,1 164,0 a82,82 0 1,1 -164,0" />
                </defs>
                <text>
                  <textPath href="#circ">MITCHEL MARSHALL · AIA · NCARB · ARCHITECT · BIRMINGHAM · </textPath>
                </text>
              </svg>
              <Badge size={128} />
            </div>
            <h3 className="profile__name">Mitchel Marshall</h3>
            <p className="mono profile__role">Owner, Architect · AIA, NCARB</p>
            <ul className="creds">
              {credentials.map((c) => (
                <li key={c.k}>
                  <span className="mono">{c.k}</span>
                  {c.v}
                </li>
              ))}
            </ul>
            <a className="link-line" href={site.socials.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn profile ↗
            </a>
          </Reveal>

          <div className="profile__main">
            <Reveal>
              <p className="profile__lede">
                Raised in Meridian, Mississippi and trained at Mississippi State, Mitchel has spent more than 25
                years drawing buildings and 15 as a licensed architect. In January 2023 he opened MMA in Birmingham
                to work for himself again.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <blockquote className="quote">
                <p>“I care about making a positive difference in the built environment through design and hard work.”</p>
                <cite className="mono">Mitchel Marshall</cite>
              </blockquote>
            </Reveal>

            <Timeline />

            <Reveal className="team">
              <Badge size={54} letters={['C', 'C']} tone="maroon" />
              <div>
                <p className="mono">The team</p>
                <h3>Clem Cizewski, Design Lead</h3>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- Contact ---------- */}
      <section className="section section--dark contact" id="contact" data-sheet="A-901 · Contact">
        <div className="contact__bg" aria-hidden="true">
          <Image src={media.concrete.src} alt="" fill sizes="100vw" />
        </div>
        <div className="contact__grid">
          <div>
            <Reveal><p className="eyebrow mono">A-901 — Contact</p></Reveal>
            <SplitText as="h2" className="contact__title" text="Let's talk about your *next project*." />
            <Reveal delay={0.2}>
              <a className="contact__mail" href={`mailto:${site.email}`} data-cursor="Email">
                {site.email} <span>↗</span>
              </a>
            </Reveal>
            <Reveal delay={0.3}>
              <ul className="contact__info mono">
                <li><span>Based in</span>{site.location}</li>
                <li><span>Licensed</span>AL · GA · MS</li>
                <li>
                  <span>Follow</span>
                  <a href={site.socials.facebook} target="_blank" rel="noopener noreferrer">Facebook</a>
                  <a href={site.socials.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
                  <a href={site.socials.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
                </li>
              </ul>
            </Reveal>
          </div>
          <Reveal delay={0.2}>
            <p className="demo-note mono contact__demo">
              <b>Demo</b> This form is a preview. Messages are not sent to MMA yet.
            </p>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
