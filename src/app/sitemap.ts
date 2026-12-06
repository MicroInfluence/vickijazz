import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const routes: Array<{
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
    priority: number;
  }> = [
    { path: "", changeFrequency: "weekly", priority: 1.0 },
    { path: "/discography", changeFrequency: "weekly", priority: 0.9 },
    { path: "/tour", changeFrequency: "weekly", priority: 0.9 },
    { path: "/visuals", changeFrequency: "monthly", priority: 0.8 },
    { path: "/story", changeFrequency: "monthly", priority: 0.8 },
    { path: "/bookings", changeFrequency: "monthly", priority: 0.8 },
  ];

  return routes.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
