// Bear Builders, Inc. — every business fact the site shows, in one place.
// Each fact names its source. Values marked DEMO are placeholders for this demo
// build and get swapped for the real ones at launch.
//
// Sources:
//   [site]  their website, bearbuilders.com (read 2026-12-14): Home, About Us,
//           Why Prefinishing, Services (/installations) and Contact pages.

export const bb = {
  name: "Bear Builders, Inc.", // [site] page titles
  shortName: "Bear Builders", // the name they're known by (Chris, 2026-12-14)
  mark: "Bear Builders",
  division: "Wood Finishing", // [site] the finishing arm, front-and-center on their site
  tagline: "Nature starts, we finish.", // [site] home hero
  blurb: "The one-stop shop for your wood finishing needs.", // [site] home hero

  since: 1993, // [site] "Bear Builders began its journey in 1993."
  owners: "Lew and Deb Krupinski", // [site] About

  town: "Fairview, Michigan", // [site]
  // Real location — kept for the map and footer.
  address: { street: "1719 Pinestump Ave", city: "Fairview", state: "MI", zip: "48621" }, // [site] Contact
  // Map/directions query: business name BEFORE the address so the pin shows their name.
  mapQuery: "Bear Builders, 1719 Pinestump Ave, Fairview, MI 48621",

  // DEMO contact — this is a demo, so a 555 number and an example.com address stand
  // in for their real 989-848-5830 / info@bearbuilders.com until launch (Chris, 2026-12-14).
  phone: "(989) 555-0142", // DEMO
  phoneHref: "tel:+19895550142", // DEMO
  email: "hello@bearbuilders.example.com", // DEMO
  emailParts: ["hello", "@bearbuilders.example.com"], // split at @ so narrow widths wrap there

  // Intended live domain (sitemap, robots, canonical). Site is a demo until launch.
  siteUrl: "https://www.bearbuilders.com",
} as const;

// Navigation: four plain links; Home is the logo. "Request a quote" is the main action.
// Services doubles as the work gallery (merged with Our Work, Chris 2026-12-14).
export const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/why-prefinishing", label: "Why Prefinishing" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const mainAction = { href: "/contact", label: "Request a quote" } as const;

// ---- Services: the three finishes ------------------------------------------------
// [site] Services page — their exact descriptions, their own installation photos (in
// public/photos/<dir>/NN.webp), and a badge tint drawn from each finish's color.
export const services = [
  {
    key: "barnwood",
    name: "Barnwood",
    blurb: "Add a rustic touch to projects with our unique distressing method!",
    sample: "weathered", // drives the finish-sample swatch
    dir: "barnwood",
    count: 16,
    tint: { accent: "#7c6f59" }, // weathered grey-brown — badge disc, arrows, dots
  },
  {
    key: "stains",
    name: "Stains",
    blurb: "Exterior and interior, water-based and oil-based stains. We have the ability to custom match stains.",
    sample: "stain",
    dir: "stains",
    count: 9,
    tint: { accent: "#7a451b" }, // walnut stain — badge disc, arrows, dots
  },
  {
    key: "clear-coat",
    name: "Clear coat",
    blurb:
      "Show off the natural grain of your wood products with a beautiful, clear finish. Interior and exterior available, as well as a variety of sheens.",
    sample: "gloss",
    dir: "clearcoat",
    count: 10,
    tint: { accent: "#b07d1e" }, // amber gloss — badge disc, arrows, dots
  },
] as const;

// ---- Who they serve -------------------------------------------------------------
// [site] About: "a contractor… a lumberyard… or an individual with a unique vision"
export const audiences = ["Contractors", "Lumberyards", "Homeowners"] as const;

// ---- Why prefinishing: their benefits -------------------------------------------
// [site] Why Prefinishing page — their exact wording (heading typo "turnaraound" fixed).
export const whyPrefinishing = [
  {
    title: "Avoid chemical exposure and fumes",
    body: "Traditional on-site finishing forces homeowners and contractors to seal off entire portions of structures in order to contain the harmful chemicals and fumes that are used in the finishing process. These vapors can linger in facilities beyond the actual finishing process and can cause sensitivity issues for humans and animals. Our finishing is done in a completely controlled environment, making us best equipped to properly handle harmful chemicals.",
  },
  {
    title: "Affordability",
    body: "We have perfected our prefinishing process with advanced technology to minimize our materials used and our labor costs. Our highly efficient production style allows us to price our services at a generally lower rate than on-site finishing services. This allows you to receive a high-quality service without the high cost.",
  },
  {
    title: "Convenient installation",
    body: "No need to worry about sanding, fumes, and product control. We finish products to completion so they are ready to install as soon as you receive them.",
  },
  {
    title: "Durability",
    body: "We monitor the humidity, temperature, and air-quality in our production rooms. We also track the moisture level in the wood that we finish, minimizing warping during and after our finishing processes. This controlled environment allows us to use stronger, higher quality chemicals and sealants than on-site finishing. These controls ensure a beautiful, long lasting finish on the products we handle and it extends the time before refinishing is needed. In addition to this, our high-quality finishing ingredients make wood easier to maintain with increased resistance to stains and discoloration.",
  },
  {
    title: "Endless options",
    body: "We are willing to work with you to create your dream finish. Whether you desire a rustic grain or a glass-like, clear-coated finish. Our color-matching technology allows us to recreate existing finishes of your choice. Our available colors, sheens, and grains make for endless possibilities.",
  },
  {
    title: "Consistency",
    body: "Our team inspects every product, including each individual panel of wood, before it is sent out of our shop to ensure that it meets our high standards of finishing. Our color-matching technology guarantees that our individual finishes are the same throughout orders. We take pride in creating products with exceptional quality and outstanding consistency.",
  },
  {
    title: "Quick turnaround",
    body: "Short on time? We will work with you to get your order done by the time you need it.",
  },
] as const;

// ---- About copy — [site] About page, their exact words --------------------------
export const roots =
  "Bear Builders began its journey in 1993. Owners Lew and Deb Krupinski started their family-based company as a construction business with a specialty in log homes. Years of handling wood products left them dealing with the same recurring problem: finishing raw wood on-site or after its installation. Prefinishing material was the best alternative. Over 25 years later, we are fully equipped to handle your finishing needs.";

export const whyBearBuilders = [
  "To us, the choice is obvious. You can forget about the mess, fumes, and the time it takes to finish products yourself. Whether you are a contractor trying to build the perfect home for a client, a lumberyard looking to elevate your business, or an individual with a unique vision — we will help you achieve your goal.",
  "At Bear Builders, we take quality seriously. Using the best products available, we strive to make wood products that not only look beautiful, but have exceptional durability.",
  "We have the ability to create various textures, from authentic-looking barnwood to glossy-finished pine. We have a large variety of colors and sheens available for both interior and exterior applications.",
  "Worried about time? We have perfected our process and have a quick turnaround time for jobs large or small. You'll receive your order carefully packaged.",
] as const;

// [site] About — the "PURCHASE" call to action
export const purchaseLine = "Call us today for product information and distributors!";

// [site] Contact page
export const carpenterReferral =
  "Need a carpenter in Northern Michigan? We have years in the industry and are happy to point you to a trusted professional.";
