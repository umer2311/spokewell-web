import type { MetadataRoute } from "next";
import { baseUrl } from "@/lib/seo";

/** AI crawler policy in three groups. Confirm bot names with each vendor before relying on them. */
const answerBots = ["OAI-SearchBot", "Claude-SearchBot", "PerplexityBot"]; // allowed
const userFetchers = ["ChatGPT-User", "Claude-User", "Perplexity-User"]; // allowed
const trainingBots = ["GPTBot", "ClaudeBot", "Google-Extended", "CCBot"]; // the owner decides; blocked here

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: [...answerBots, ...userFetchers], allow: "/" },
      { userAgent: trainingBots, disallow: "/" },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
