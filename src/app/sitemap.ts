import type { MetadataRoute } from "next";

const baseUrl = "https://sailendrametaads.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/about", "/services", "/case-studies", "/contact", "/thank-you"].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.8,
  }));
}
