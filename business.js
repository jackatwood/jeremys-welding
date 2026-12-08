/*
  ============================================================
  YOUR BUSINESS DETAILS
  ============================================================
  This is the only file you need to edit. Every page of the site
  reads from it. Change the text between the quotes, save, and
  refresh the page.

  Tips
  - Keep the quotes "like this" around every piece of text.
  - Keep the commas at the end of each line.
  - Colors are hex codes. Pick one at https://htmlcolorcodes.com
  ============================================================
*/

window.BUSINESS = {

  // ---- Basics ----
  name: "Jeremy's Welding & Handyman",
  trade: "Welding & handyman",
  city: "the Salt Lake Valley",
  headline: "Welded, fixed and built right. We come to you.",
  intro: "Mobile welding, custom metal fabrication and handyman repairs for homes and businesses across the Salt Lake Valley. Free in-person estimates from a licensed Utah contractor.",

  // ---- Contact ----
  phone: "(801) 783-8782",
  email: "jeremywelding.ap@gmail.com",
  address: "West Jordan, UT 84088",

  // ---- Social media ----
  social: [
    { name: "Facebook", url: "https://www.facebook.com/p/Jeremys-Welding-Handyman-61557103148844/" },
    { name: "Instagram", url: "https://www.instagram.com/welding_handyman/" }
  ],
  emergency: "Open 24/7 — call any time",

  // ---- Logo and photos (files in the img folder) ----
  logo: "img/logo.png",
  favicon: "img/favicon.png",
  heroPhoto: "img/welding-frame.jpg",

  // ---- Colors (taken from the logo) ----
  brand: "#121a28",       // logo navy
  brandText: "#ffffff",
  accent: "#f6a517",      // logo gold-orange ring
  ticket: "#fbbf3c",

  // ---- Numbers that build trust ----
  stats: [
    { value: "5.0", label: "stars on Google" },
    { value: "2009", label: "in business since" },
    { value: "24/7", label: "open every day" }
  ],

  rating: { score: "5.0", count: "30", source: "Google" },

  // ---- Services ----
  services: [
    {
      name: "Mobile welding & repair",
      photo: "img/welding-sparks.jpg",
      summary: "Broken trailers, gates, equipment and tools welded on site. No need to haul it in.",
      time: "Quoted per job",
      from: "Free estimate",
      includes: ["Steel and aluminum welding", "Trailer and hitch repair", "On-site at your home or job"]
    },
    {
      name: "Custom metal fabrication",
      photo: "img/steel-frames.jpg",
      summary: "Railings, gates, brackets, racks and one-off parts built to fit.",
      time: "Quoted per project",
      from: "Free estimate",
      includes: ["Design help and measuring", "Fabrication and finishing", "Delivery and install"]
    },
    {
      name: "Patio covers",
      photo: "img/patio-cover.jpg",
      summary: "Steel-framed patio covers built and installed to shade your yard.",
      time: "Quoted per project",
      from: "Free estimate",
      includes: ["Measuring and layout", "Posts, frame and roof panels", "Full install"]
    },
    {
      name: "Handyman repairs",
      photo: "img/tv-mount.jpg",
      summary: "The list of small jobs around the house, handled in one visit.",
      time: "Quoted per job",
      from: "Free estimate",
      includes: ["Drywall and tile repair", "TV mounting and assembly", "Cabinets, caulking and windows"]
    },
    {
      name: "Painting",
      summary: "Interior, exterior and industrial painting for homes and commercial spaces.",
      time: "Quoted per project",
      from: "Free estimate",
      includes: ["Interior and exterior", "Industrial coatings", "Prep and cleanup"]
    },
    {
      name: "Epoxy flooring",
      summary: "Tough, polished epoxy floors for garages, shops and commercial spaces.",
      time: "Quoted per project",
      from: "Free estimate",
      includes: ["Surface prep", "Epoxy coating", "Garages, shops and businesses"]
    },
    {
      name: "Appliance repair",
      summary: "Repairs on major brands including Whirlpool, Samsung, LG, GE, Bosch and KitchenAid.",
      time: "Quoted per job",
      from: "Free estimate",
      includes: ["Diagnosis", "Parts and repair", "Most major brands"]
    }
  ],

  // ---- Why choose you ----
  trust: ["Licensed Utah contractor (B100)", "Mobile: we come to you", "Free in-person estimates", "Homes and businesses"],

  // ---- Reviews (real Google reviews) ----
  reviews: [
    { quote: "Jeremy is awesome to work with. He is courteous, careful, and professional. Our welding project turned out perfectly! He delivered to my home and didn't overcharge.", name: "Julie B.", detail: "Welding project" },
    { quote: "Did an amazing job on my trailer. He came by and gave me an in-person estimate. I also really like that he is mobile and will come to you and get the work done right!", name: "Miguel S.", detail: "Trailer repair" },
    { quote: "He did an awesome job and was super friendly and showed up to my house when he said he would.", name: "Tom E.", detail: "Custom welding" }
  ],

  // ---- Recent work gallery (home page) ----
  gallery: [
    { src: "img/welding-frame.jpg", caption: "Welding a steel frame" },
    { src: "img/patio-cover.jpg", caption: "Patio cover" },
    { src: "img/stair-railing.jpg", caption: "Stair railing" },
    { src: "img/steel-frames.jpg", caption: "Steel frame fabrication" },
    { src: "img/welding-sparks.jpg", caption: "Mobile welding" },
    { src: "img/patio-cover-install.jpg", caption: "Patio cover install" },
    { src: "img/beam-fabrication.jpg", caption: "Beam fabrication" },
    { src: "img/plate-welding.jpg", caption: "Plate welding" }
  ],

  // ---- Where you work ----
  areas: ["West Jordan", "South Jordan", "Salt Lake City", "Sandy", "Riverton", "Herriman", "Taylorsville", "West Valley City", "Murray", "Draper"],

  // ---- Hours (24-hour clock) ----
  hours: [
    { label: "Every day", days: [0, 1, 2, 3, 4, 5, 6], open: 0, close: 24 }
  ],

  // ---- About page ----
  about: {
    founded: "2009",
    photo: "img/welder-at-work.jpg",
    photoAlt: "Welding in the shop",
    teamTitle: "Who'll show up",
    teamNote: "Jeremy does the work himself, start to finish.",
    intro: "A licensed welding and handyman business serving the Salt Lake Valley since 2009.",
    story: [
      "Jeremy started this business in 2009 as a one-man operation with a simple goal: do quality welding and repair work, and treat every customer right.",
      "Word got around. Over the years the work grew from welding and handyman jobs into custom fabrication, industrial painting and epoxy flooring, for homes and businesses alike.",
      "Today Jeremy is still the one showing up. He's a full-time welder, a licensed Utah contractor, and he brings his rig to you."
    ],
    values: [
      { title: "Shows up when he says", text: "You get a real time, and Jeremy is there for it." },
      { title: "Estimate in person", text: "He looks at the job, walks you through the plan and gives you a fair price before starting." },
      { title: "No job too small", text: "From a trailer frame to a sprinkler key extension, every job gets the same care." }
    ],
    team: [
      { name: "Jeremy L.", role: "Owner, welder and licensed contractor" }
    ]
  },

  // ---- Common questions (Services page) ----
  faqs: [
    { q: "Do you come to me?", a: "Yes. The welding rig is mobile, so most repairs and installs happen right at your home, shop or job site." },
    { q: "Do you charge for estimates?", a: "No. Jeremy will look at the job in person and give you a price before any work starts." },
    { q: "Are you licensed?", a: "Yes. Jeremy is a Utah licensed general contractor, B100 class, license number 14282565-5501." },
    { q: "Is my job too small?", a: "Probably not. Small welds, quick fixes and one-off parts are welcome. Call or send a message and ask." },
    { q: "How can I pay?", a: "Cash, credit cards and cryptocurrency are all accepted." }
  ],

  // ---- Contact form ----
  // To receive form messages by email, make a free form at https://formspree.io
  // and paste its address here, like "https://formspree.io/f/abcdwxyz".
  formEndpoint: "",

  // ---- Template demo ----
  demoSwitcher: false
};
