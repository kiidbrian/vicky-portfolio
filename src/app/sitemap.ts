import type {MetadataRoute} from "next";
import {getSortedPostsData} from "../../lib/posts";
import {SITE} from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/focus", "/writing", "/contact"].map((path) => ({
    url: `${SITE.url}${path}`,
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const posts = getSortedPostsData().map((post) => ({
    url: `${SITE.url}/writing/${post.id}`,
    lastModified: post.date || undefined,
    changeFrequency: "yearly" as const,
    priority: 0.6,
  }));

  return [...pages, ...posts];
}
