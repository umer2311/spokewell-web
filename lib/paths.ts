import { services } from "../content/services";
import { locations } from "../content/locations";
import { posts } from "../content/posts";
import { campaigns } from "../content/campaigns";

/** Every public page, without the language prefix. The sitemap and checks use this list. */
export const allPaths = () => [
  "/", "/services", "/locations", "/blog", "/faq", "/about", "/contact", "/quote",
  ...services.map((s) => `/services/${s.slug}`),
  ...locations.map((l) => `/locations/${l.slug}`),
  ...posts.map((p) => `/blog/${p.slug}`),
  ...campaigns.map((c) => `/campaigns/${c.slug}`),
];
