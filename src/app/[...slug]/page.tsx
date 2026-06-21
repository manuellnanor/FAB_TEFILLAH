import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/site-header";
import { getSitePage, sitePages } from "@/lib/site-pages";

export function generateStaticParams() {
  return sitePages.map((page) => ({ slug: page.path.split("/") }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[...slug]">): Promise<Metadata> {
  const { slug } = await params;
  const page = getSitePage(slug);

  if (!page) return {};

  return {
    title: `${page.title} | FAB Properties`,
    description: page.intro,
  };
}

export default async function ContentPage({
  params,
}: PageProps<"/[...slug]">) {
  const { slug } = await params;
  const page = getSitePage(slug);

  if (!page) notFound();

  const isContact = page.path === "contact";
  const isAbout = page.path === "about";

  return (
    <main className={`inner-page ${isAbout ? "about-page" : ""}`}>
      <SiteHeader />

      <section className="inner-hero">
        <div className="inner-hero-copy">
          <p className="eyebrow">{page.eyebrow}</p>
          <h1>{page.title}</h1>
          <p className="inner-intro">{page.intro}</p>
        </div>
        <div className="inner-hero-image">
          <Image
            src={page.image}
            alt=""
            fill
            priority
            className="cover-image"
            sizes="(max-width: 800px) 100vw, 48vw"
          />
        </div>
      </section>

      <section className="inner-content">
        <div className="section-label">
          <span>01</span>
          <p>{page.section}</p>
        </div>
        <div className="inner-body">
          <div className="inner-prose">
            {page.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          {page.facts && (
            <dl className="inner-facts">
              {page.facts.map((fact) => (
                <div key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </section>

      {page.featureSections && (
        <section className="about-pillars">
          <div className="section-label">
            <span>02</span>
            <p>Our purpose</p>
          </div>
          <div className="about-pillar-grid">
            {page.featureSections.map((section, index) => (
              <article key={section.title}>
                <span>0{index + 1}</span>
                <h2>{section.title}</h2>
                <p>{section.content}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      {page.values && (
        <section className="about-values">
          <div className="about-values-heading">
            <p className="eyebrow">What guides us</p>
            <h2>Our core values.</h2>
          </div>
          <div className="about-values-list">
            {page.values.map((value, index) => (
              <article key={value.title}>
                <span>0{index + 1}</span>
                <h3>{value.title}</h3>
                <p>{value.content}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      {page.team && (
        <section className="team-section">
          <div className="team-heading">
            <p className="eyebrow">The people behind FAB</p>
            <h2>Meet our team.</h2>
            <p>
              Experienced professionals united by a commitment to thoughtful
              property and exceptional client care.
            </p>
          </div>
          <div className="team-grid">
            {page.team.map((member, index) => (
              <article
                className={`team-card ${
                  member.photoPending ? "team-card-photo-pending" : ""
                }`}
                key={member.name}
              >
                <div className="team-image">
                  <Image
                    src={member.image}
                    alt={
                      member.photoPending
                        ? ""
                        : `Portrait of ${member.name}`
                    }
                    fill
                    className="cover-image"
                    sizes="(max-width: 760px) 100vw, 33vw"
                  />
                  <span>0{index + 1}</span>
                </div>
                <div className="team-info">
                  <div>
                    <h3>{member.name}</h3>
                    <p>{member.role}</p>
                  </div>
                  <span className="team-arrow" aria-hidden="true">
                    ↗
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      <section className="inner-cta">
        <div>
          <p className="eyebrow light">Your next step</p>
          <h2>{page.cta}</h2>
        </div>
        <Link
          className="inner-cta-link"
          href={
            isContact
              ? "mailto:hello@fabproperties.com"
              : `/contact?interest=${encodeURIComponent(page.title)}`
          }
        >
          <span>{isContact ? "Send an email" : "Get in touch"}</span>
          <span aria-hidden="true">↗</span>
        </Link>
      </section>

      <footer className="inner-footer">
        <Link className="brand footer-brand" href="/">
          <Image
            src="/fab-logo-white.svg"
            alt="FAB Tefillah Enterprises"
            width={220}
            height={48}
          />
        </Link>
        <div>
          <p>Accra, Ghana</p>
          <a href="tel:+233000000000">+233 (0) 00 000 0000</a>
        </div>
        <div>
          <p>Enquiries</p>
          <a href="mailto:hello@fabproperties.com">
            hello@fabproperties.com
          </a>
        </div>
        <p className="copyright">© 2026 FAB Properties</p>
      </footer>
    </main>
  );
}
