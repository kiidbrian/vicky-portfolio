import fs from "fs";
import path from "path";
import matter from "gray-matter";
import {remark} from "remark";
import html from "remark-html";

const postsDirectory = path.join(process.cwd(), "posts");

function readPost(id) {
  const fullPath = path.join(postsDirectory, `${id}.md`);
  if (!fs.existsSync(fullPath)) return null;
  return matter(fs.readFileSync(fullPath, "utf8"));
}

/**
 * All posts, newest first.
 * Posts with `listed: false` in their front matter stay reachable by URL but
 * are left out of the Writing page, the home page and the sitemap.
 */
export function getSortedPostsData({includeUnlisted = false} = {}) {
  const posts = fs
    .readdirSync(postsDirectory)
    .filter((fileName) => fileName.endsWith(".md"))
    .map((fileName) => {
      const id = fileName.replace(/\.md$/, "");
      const {data} = readPost(id);
      return {
        id,
        title: data.title || "Untitled",
        date: data.date ? String(data.date) : "",
        excerpt: data.excerpt || "",
        listed: data.listed !== false,
      };
    })
    .filter((post) => includeUnlisted || post.listed);

  return posts.sort((a, b) => b.date.localeCompare(a.date));
}

export async function getPostBySlug(slug) {
  const id = Array.isArray(slug) ? slug[0] : slug;
  const matterResult = readPost(id);
  if (!matterResult) return null;

  const processedContent = await remark()
    .use(html, {
      sanitize: false,
      handlers: {
        // Open external links in a new tab; keep internal links in place.
        link: (h, node) => {
          const external = /^https?:\/\//.test(node.url);
          return {
            type: "element",
            tagName: "a",
            properties: external
              ? {href: node.url, target: "_blank", rel: "noopener noreferrer"}
              : {href: node.url},
            children: h.all(node),
          };
        },
      },
    })
    .process(matterResult.content);

  return {
    slug: id,
    title: matterResult.data.title,
    date: matterResult.data.date ? String(matterResult.data.date) : "",
    excerpt: matterResult.data.excerpt || "",
    content: processedContent.toString(),
  };
}
