import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/uniclan";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const routes = [
    { path: "", priority: 1, freq: "weekly" as const },
    { path: "/sobre", priority: 0.85, freq: "monthly" as const },
    { path: "/servicos", priority: 0.9, freq: "weekly" as const },
    { path: "/especialidades", priority: 0.9, freq: "weekly" as const },
    { path: "/avaliacoes", priority: 0.8, freq: "weekly" as const },
    { path: "/como-funciona", priority: 0.8, freq: "monthly" as const },
    { path: "/unidades", priority: 0.9, freq: "weekly" as const },
    { path: "/faq", priority: 0.75, freq: "monthly" as const },
    { path: "/contato", priority: 0.9, freq: "monthly" as const },
    {
      path: "/politica-de-privacidade",
      priority: 0.4,
      freq: "monthly" as const,
    },
    { path: "/seguranca-ssl", priority: 0.6, freq: "monthly" as const },
    { path: "/termos-de-uso", priority: 0.4, freq: "monthly" as const },
  ];

  return routes.map((route) => ({
    url: `${SITE_CONFIG.siteUrl}${route.path}`,
    lastModified: now,
    changeFrequency: route.freq,
    priority: route.priority,
  }));
}
