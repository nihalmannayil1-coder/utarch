const BASE_URL = "https://www.urbantroparchitecture.com";

const PROJECT_SLUGS = [
  "vihaara",
  "the-overhang",
  "evara",
  "aaram",
  "ash-house",
  "the-retreat-house",
  "box-house",
  "club-house",
  "siraj-residence",
  "white-field-homes",
  "vilakumadathil-enclave",
  "the-ivory-arches",
  "verandah",
  "illam",
  "maison-blanche",
  "vm-tower",
  "mewa",
  "the-grid",
  "masjid",
  "komachi-park",
];

export default function sitemap() {
  const lastModified = new Date();

  const staticRoutes = [
    { url: `${BASE_URL}/`, changeFrequency: "weekly", priority: 1.0 },
    { url: `${BASE_URL}/about`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/services`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/projects`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/gallery`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE_URL}/contact`, changeFrequency: "monthly", priority: 0.7 },
  ].map((route) => ({ ...route, lastModified }));

  const projectRoutes = PROJECT_SLUGS.map((slug) => ({
    url: `${BASE_URL}/projects/${slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...projectRoutes];
}
