import Image from "next/image";
import Link from "next/link";
import { HeroSlider } from "@/components/hero-slider";
import { PropertyUpdatesForm } from "@/components/property-updates-form";
import { SiteHeader } from "@/components/site-header";

const Arrow = ({ diagonal = false }: { diagonal?: boolean }) => (
  <span aria-hidden="true">{diagonal ? "↗" : "→"}</span>
);

const properties = [
  {
    name: "On Sale",
    subtitle: "Full property ownership",
    duration:
      "Own it outright and make it yours today. Perfect for customers looking for full ownership with no ongoing payments.",
    price: "$170,000.00",
    image: "/property-cottage.png",
    tag: "Own your home",
    href: "/properties/the-heights-cottages",
  },
  {
    name: "Long-Term Leasing",
    subtitle: "Settle in for the future",
    duration:
      "Secure stability and peace of mind with our long-term leasing options—ideal for those looking to settle in and stay for the future.",
    price: "From $800.00 – $1,200.00 / month",
    image: "/property-bungalow.png",
    tag: "Long-term living",
    href: "/services/rental-properties",
  },
  {
    name: "Short-Term Rentals",
    subtitle: "Flexible stays, your way",
    duration:
      "Enjoy convenience and flexibility with our short-term leasing options—perfect for temporary stays, transitional living, or flexible lifestyles.",
    price: "$120.00 – $250.00 / night",
    image: "/hero-estate.png",
    tag: "Flexible stays",
    href: "/services/rental-properties",
  },
];

export default function Home() {
  return (
    <main>
      <section className="hero" id="home">
        <HeroSlider />

        <SiteHeader overlay />

        <div className="hero-content">
          <p className="eyebrow light">Homes of distinction · Ghana</p>
          <h1>
            Experience the
            <br />
            power of community
          </h1>
          <div className="hero-bottom">
            <p>
              Thoughtfully designed homes in remarkable locations—created for
              the way you want to live.
            </p>
            <div className="hero-actions">
              <Link className="round-button" href="#properties">
                <span>Explore homes</span>
                <Arrow diagonal />
              </Link>
              <Link
                className="round-button secondary-button"
                href="/contact"
              >
                <span>Schedule a visit</span>
                <Arrow diagonal />
              </Link>
            </div>
          </div>
        </div>

        <div className="hero-location">
          <span>5°48&apos;N</span>
          <span>0°10&apos;W</span>
        </div>
      </section>

      <section className="statement" id="about">
        <div className="section-label">
          <span>01</span>
          <p>Our philosophy</p>
        </div>
        <div className="statement-copy">
          <p>
            We don&apos;t simply build houses.
            <br />
            <span>We shape the backdrop to your life.</span>
          </p>
          <div className="statement-meta">
            <p>
              From the first sketch to the final key, every FAB home is guided
              by purposeful design, honest materials, and a deep respect for
              place.
            </p>
            <Link href="/about">
              Discover our approach <Arrow />
            </Link>
          </div>
        </div>
      </section>

      <section className="properties-section" id="properties">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Curated residences</p>
            <h2>Find your place.</h2>
          </div>
          <p>
            Distinctive homes. Considered communities.
            <br />
            A standard of living that feels entirely your own.
          </p>
        </div>

        <div className="property-grid">
          {properties.map((property, index) => (
            <article
              className={`property-card property-card-${index + 1}`}
              id={
                index === 0
                  ? "for-sale"
                  : index === 1
                    ? "long-term"
                    : "short-term"
              }
              key={property.name}
            >
              <Link href={property.href} aria-label={`View ${property.name}`}>
                <div className="property-image-wrap">
                  <Image
                    src={property.image}
                    alt={property.name}
                    fill
                    className="property-image"
                    sizes="(max-width: 760px) 100vw, 33vw"
                  />
                  <span className="property-tag">{property.tag}</span>
                  <span className="property-arrow">
                    <Arrow diagonal />
                  </span>
                </div>
                <div className="property-info">
                  <div>
                    <h3>{property.name}</h3>
                    <p>{property.subtitle}</p>
                  </div>
                </div>
              </Link>
              <div className="property-details">
                <details>
                  <summary>
                    <span>Duration</span>
                    <span className="detail-chevron" aria-hidden="true" />
                  </summary>
                  <p>{property.duration}</p>
                </details>
                <details>
                  <summary>
                    <span>Pricing</span>
                    <span className="detail-chevron" aria-hidden="true" />
                  </summary>
                  <p>{property.price}</p>
                </details>
              </div>
            </article>
          ))}
        </div>
        <div className="property-footer">
          <span>03 ways to find your place</span>
          <Link href="/properties/the-heights-cottages">
            Explore available homes <Arrow />
          </Link>
        </div>
      </section>

      <section className="feature" id="sun-view">
        <div className="feature-image">
          <Image
            src="/property-bungalow.png"
            alt="The Sun View Estate residence"
            fill
            className="cover-image"
            sizes="(max-width: 850px) 100vw, 58vw"
          />
          <p>Now selling</p>
        </div>
        <div className="feature-copy">
          <div>
            <p className="eyebrow light">Featured community · 04</p>
            <h2>The Sun View Estate</h2>
            <p className="feature-intro">
              Elevated living, framed by nature and designed around a quieter
              rhythm.
            </p>
          </div>
          <div className="feature-details">
            <div>
              <span>Location</span>
              <p>Peduase, Ghana</p>
            </div>
            <div>
              <span>Residences</span>
              <p>3 &amp; 4 bedroom homes</p>
            </div>
            <Link
              className="pill-button light-button"
              href="/properties/the-sun-view-estate"
            >
              Explore the estate <Arrow diagonal />
            </Link>
          </div>
        </div>
      </section>

      <section className="services" id="services">
        <div className="section-label">
          <span>02</span>
          <p>What we do</p>
        </div>
        <div className="services-content">
          <div className="section-heading services-heading">
            <div>
              <p className="eyebrow">Beyond the build</p>
              <h2>Property, handled well.</h2>
            </div>
            <p>
              Clear advice, careful stewardship, and a trusted team at every
              stage.
            </p>
          </div>
          <div className="service-list">
            <Link href="/services/selling-properties" id="selling">
              <span className="service-number">01</span>
              <h3>Selling properties</h3>
              <p>
                Strategic marketing and thoughtful guidance, from valuation to
                closing.
              </p>
              <span className="service-arrow">
                <Arrow diagonal />
              </span>
            </Link>
            <Link href="/services/rental-properties" id="rental">
              <span className="service-number">02</span>
              <h3>Rental properties</h3>
              <p>
                Well-managed homes and a seamless experience for owners and
                residents.
              </p>
              <span className="service-arrow">
                <Arrow diagonal />
              </span>
            </Link>
          </div>
        </div>
      </section>

      <section className="leadership" id="leadership">
        <div className="leadership-quote">
          <p className="eyebrow">Built on conviction</p>
          <blockquote>
            “Good property is more than an asset. It is a place to belong, to
            grow, and to leave something meaningful behind.”
          </blockquote>
          <p className="signature">— Chief Executive Officer</p>
          <Link href="/about/ceo-biography">
            Meet our leadership <Arrow />
          </Link>
        </div>
        <div className="leadership-visual" id="team">
          <Image
            src="/hero-estate.png"
            alt="FAB Properties landmark residence"
            fill
            className="cover-image"
            sizes="(max-width: 850px) 100vw, 45vw"
          />
        </div>
      </section>

      <section className="contact" id="contact">
        <p className="eyebrow light">Stay in the know</p>
        <div className="contact-main">
          <div className="contact-heading">
            <h2>Let&apos;s find your place.</h2>
            <p>
              Be first to hear about new listings, upcoming open houses, and
              opportunities across our communities.
            </p>
          </div>
          <PropertyUpdatesForm />
        </div>
        <footer>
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
      </section>
    </main>
  );
}
