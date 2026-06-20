export type SitePage = {
  path: string;
  section: "About Us" | "Properties" | "Services" | "Contact Us";
  title: string;
  eyebrow: string;
  intro: string;
  body: string[];
  image: string;
  facts?: { label: string; value: string }[];
  cta?: string;
  featureSections?: {
    title: string;
    content: string;
  }[];
  values?: {
    title: string;
    content: string;
  }[];
  team?: {
    name: string;
    role: string;
    image: string;
    photoPending?: boolean;
  }[];
};

export const sitePages: SitePage[] = [
  {
    path: "about",
    section: "About Us",
    title: "A place to truly call home.",
    eyebrow: "About FAB Tefillah Properties",
    intro:
      "A trusted Ghanaian real estate company helping individuals and families discover homes that reflect their needs, lifestyles, and aspirations.",
    body: [
      "FAB Tefillah Properties is dedicated to helping individuals and families find a place they can truly call home. With a strong presence across Ghana, we provide high-quality homes and apartments in vibrant urban neighbourhoods and serene suburban communities.",
      "Grounded in integrity, professionalism, and customer care, we are more than a real estate company—we are a partner in creating meaningful living experiences. Our understanding of the Ghanaian property market allows us to match clients with homes suited to their unique needs, lifestyles, and budgets.",
      "Whether you are seeking a modern city apartment, a family-friendly home in a peaceful community, or an investment property with long-term value, FAB Tefillah Properties delivers reliable solutions that inspire trust and satisfaction.",
    ],
    image: "/hero-estate.png",
    facts: [
      { label: "Our market", value: "Communities across Ghana" },
      { label: "Our offering", value: "Sales and flexible leasing" },
      { label: "Our promise", value: "A home you will love" },
    ],
    featureSections: [
      {
        title: "Our mission",
        content:
          "To provide high-quality, well-maintained, and affordable homes across Ghana while ensuring a seamless, stress-free experience for every owner and tenant. We connect people with spaces that complement their lifestyle, upholding integrity, comfort, and convenience in everything we do.",
      },
      {
        title: "Our vision",
        content:
          "To be Ghana’s most trusted and preferred real estate company, recognised for redefining living and creating communities where individuals and families truly feel at home—whether through ownership, short-term stays, or long-term leasing.",
      },
    ],
    values: [
      {
        title: "Integrity",
        content:
          "We are transparent, honest, and ethical in every interaction.",
      },
      {
        title: "Excellence",
        content:
          "We provide well-maintained properties and exceptional maintenance support.",
      },
      {
        title: "Commitment",
        content:
          "We make every housing journey smooth, secure, and dependable.",
      },
      {
        title: "Customer-centricity",
        content:
          "We prioritise the comfort, needs, and satisfaction of owners and tenants.",
      },
      {
        title: "Community focus",
        content:
          "We create welcoming environments where people and families can thrive.",
      },
    ],
    team: [
      {
        name: "Mrs. Francisca Boakye",
        role: "Founder (C.E.O)",
        image: "/team-francisca-boakye.jpg",
      },
      {
        name: "Ing. Kofi Bonsu Addai-Yeboah",
        role: "Project Engineer & Manager",
        image: "/team-kofi-addai-yeboah.jpg",
      },
      {
        name: "Karl Holland",
        role: "Sales Manager (Agent)",
        image: "/team-karl-holland.png",
        photoPending: true,
      },
    ],
    cta: "Let us help you feel at home.",
  },
  {
    path: "about/ceo-biography",
    section: "About Us",
    title: "Leadership with conviction.",
    eyebrow: "C.E.O’s biography",
    intro:
      "A long-term view of property, rooted in integrity, careful stewardship, and the belief that the best developments improve everyday life.",
    body: [
      "The Chief Executive Officer leads FAB Properties with a focus on responsible growth and enduring value. Their experience spans property development, investment, and the delivery of residential communities.",
      "Under this leadership, FAB continues to unite strong commercial judgment with thoughtful design—creating homes that serve their residents today and remain valuable for generations.",
    ],
    image: "/property-cottage.png",
    facts: [
      { label: "Experience", value: "15+ years" },
      { label: "Discipline", value: "Property development" },
      { label: "Vision", value: "Lasting communities" },
    ],
    cta: "Speak with our team",
  },
  {
    path: "about/engineers-biography",
    section: "About Us",
    title: "The minds behind the build.",
    eyebrow: "Our engineers",
    intro:
      "A multidisciplinary technical team translating ambitious ideas into safe, efficient, beautifully resolved homes.",
    body: [
      "Our engineers work across structural, civil, electrical, and building-services disciplines. They collaborate from the earliest design stages to ensure that every decision is practical, durable, and precise.",
      "Their shared approach combines rigorous standards, local construction knowledge, and close site supervision—because exceptional design only matters when it is exceptionally built.",
    ],
    image: "/property-bungalow.png",
    facts: [
      { label: "Expertise", value: "Multidisciplinary" },
      { label: "Standard", value: "Detail-led delivery" },
      { label: "Priority", value: "Safety and durability" },
    ],
    cta: "Discuss your project",
  },
  {
    path: "properties/the-heights-cottages",
    section: "Properties",
    title: "The Heights Cottages",
    eyebrow: "Aburi · Eastern Region",
    intro:
      "Generous four-bedroom cottages where contemporary comfort meets the quiet beauty of the Aburi hills.",
    body: [
      "The Heights Cottages pair welcoming pitched-roof architecture with bright, open interiors and lush private gardens. Each home is designed for relaxed family living, entertaining, and effortless connection to nature.",
      "A carefully planned setting, quality finishes, and attentive estate management make this a distinctive place to call home.",
    ],
    image: "/property-cottage.png",
    facts: [
      { label: "Residence", value: "4 bedrooms" },
      { label: "Location", value: "Aburi" },
      { label: "Price", value: "From $185,000" },
    ],
    cta: "Request availability",
  },
  {
    path: "properties/the-heights-bungalows",
    section: "Properties",
    title: "The Heights Bungalows",
    eyebrow: "Aburi · Eastern Region",
    intro:
      "Calm, single-level living shaped around warm light, landscaped courtyards, and expansive views.",
    body: [
      "These three-bedroom residences offer an elegant, low-maintenance way of life. Open-plan social spaces flow naturally to shaded terraces, while private rooms remain quiet and restorative.",
      "Natural materials, clean architectural lines, and the surrounding landscape give every home a grounded sense of ease.",
    ],
    image: "/property-bungalow.png",
    facts: [
      { label: "Residence", value: "3 bedrooms" },
      { label: "Location", value: "Aburi" },
      { label: "Price", value: "From $165,000" },
    ],
    cta: "Book a private viewing",
  },
  {
    path: "properties/short-hills-village",
    section: "Properties",
    title: "Short Hills Village",
    eyebrow: "Ayi Mensah · Accra",
    intro:
      "A private residential community balancing proximity to Accra with space, greenery, and a gentler pace.",
    body: [
      "Short Hills Village is planned as a complete neighbourhood, with distinctive homes, landscaped streets, shared amenities, and a reassuring sense of privacy.",
      "Its position near the foothills offers residents room to breathe while keeping the city within easy reach.",
    ],
    image: "/hero-estate.png",
    facts: [
      { label: "Type", value: "Private estate" },
      { label: "Location", value: "Ayi Mensah" },
      { label: "Price", value: "From $240,000" },
    ],
    cta: "Explore available homes",
  },
  {
    path: "properties/the-sun-view-estate",
    section: "Properties",
    title: "The Sun View Estate",
    eyebrow: "Peduase · Ghana",
    intro:
      "Elevated residences framed by nature and designed around a quieter, more intentional rhythm.",
    body: [
      "The Sun View Estate brings together contemporary three- and four-bedroom homes in a carefully landscaped hillside setting. Broad windows, generous terraces, and warm materials connect each residence to its surroundings.",
      "This is a community for buyers who value privacy, fresh air, and thoughtful design without losing access to the capital.",
    ],
    image: "/property-bungalow.png",
    facts: [
      { label: "Residences", value: "3 & 4 bedrooms" },
      { label: "Location", value: "Peduase" },
      { label: "Status", value: "Now selling" },
    ],
    cta: "Register your interest",
  },
  {
    path: "services/selling-properties",
    section: "Services",
    title: "Selling, handled well.",
    eyebrow: "Selling properties",
    intro:
      "Clear advice, considered marketing, and steady guidance from the first valuation to a successful closing.",
    body: [
      "We position every property with care, combining local market intelligence, strong presentation, and targeted buyer outreach. Our team manages enquiries, viewings, negotiation, and transaction coordination.",
      "You receive a responsive, transparent service and a strategy shaped around your property—not a generic sales formula.",
    ],
    image: "/property-cottage.png",
    facts: [
      { label: "Step 01", value: "Valuation" },
      { label: "Step 02", value: "Marketing" },
      { label: "Step 03", value: "Completion" },
    ],
    cta: "Request a valuation",
  },
  {
    path: "services/rental-properties",
    section: "Services",
    title: "Renting, made effortless.",
    eyebrow: "Rental properties",
    intro:
      "Well-presented homes, dependable management, and a smoother experience for residents and property owners.",
    body: [
      "For residents, we make it easier to find a home that fits. For owners, we provide marketing, tenant coordination, inspections, and ongoing property oversight.",
      "Our approach protects the quality of each home while keeping communication straightforward and the tenancy experience professionally managed.",
    ],
    image: "/hero-estate.png",
    facts: [
      { label: "For residents", value: "Curated homes" },
      { label: "For owners", value: "Full oversight" },
      { label: "Support", value: "Responsive management" },
    ],
    cta: "View rental opportunities",
  },
  {
    path: "contact",
    section: "Contact Us",
    title: "Let’s find your place.",
    eyebrow: "Start a conversation",
    intro:
      "Whether you are looking for a home, selling a property, or exploring a development opportunity, our team would be glad to hear from you.",
    body: [
      "Tell us what you are looking for and a member of the FAB Properties team will respond with the most relevant next steps.",
      "Visit us in Accra, call our office, or send an email to hello@fabproperties.com.",
    ],
    image: "/property-bungalow.png",
    facts: [
      { label: "Location", value: "Accra, Ghana" },
      { label: "Telephone", value: "+233 (0) 00 000 0000" },
      { label: "Email", value: "hello@fabproperties.com" },
    ],
    cta: "Email our team",
  },
];

export const navigation = [
  { label: "Home", href: "/" },
  {
    label: "About Us",
    href: "/about",
    children: [
      { label: "About", href: "/about" },
      { label: "C.E.O’s Biography", href: "/about/ceo-biography" },
      { label: "Engineers Biography", href: "/about/engineers-biography" },
    ],
  },
  {
    label: "Properties",
    href: "/#properties",
    children: [
      {
        label: "The Heights Cottages",
        href: "/properties/the-heights-cottages",
      },
      {
        label: "The Heights Bungalows",
        href: "/properties/the-heights-bungalows",
      },
      { label: "Short Hills Village", href: "/properties/short-hills-village" },
      {
        label: "The Sun View Estate",
        href: "/properties/the-sun-view-estate",
      },
    ],
  },
  {
    label: "Services",
    href: "/#services",
    children: [
      { label: "Selling Properties", href: "/services/selling-properties" },
      { label: "Rental Properties", href: "/services/rental-properties" },
    ],
  },
  { label: "Contact Us", href: "/contact" },
];

export function getSitePage(slug: string[]) {
  return sitePages.find((page) => page.path === slug.join("/"));
}
