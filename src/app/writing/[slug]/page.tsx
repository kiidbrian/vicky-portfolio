import type {Metadata} from "next";
import Link from "next/link";
import {notFound} from "next/navigation";
import {getPostBySlug, getSortedPostsData} from "../../../../lib/posts";
import {formatDate} from "@/utils/date";
import {SITE} from "@/lib/site";
import BlogPostTracker from "../../components/analytics/BlogPostTracker";

type Params = Promise<{slug: string}>;

export function generateStaticParams() {
  return getSortedPostsData({includeUnlisted: true}).map((post) => ({
    slug: post.id,
  }));
}

export const dynamicParams = false;

export async function generateMetadata(props: {
  params: Params;
}): Promise<Metadata> {
  const {slug} = await props.params;
  const post = await getPostBySlug(slug);
  if (!post) return {title: "Article not found"};

  return {
    title: post.title,
    description: post.excerpt || undefined,
    alternates: {canonical: `/writing/${post.slug}`},
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt || undefined,
      publishedTime: post.date || undefined,
      authors: [SITE.name],
    },
  };
}

export default async function ArticlePage(props: {params: Params}) {
  const {slug} = await props.params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  return (
    <div className="wrap">
      <BlogPostTracker
        postTitle={post.title}
        postSlug={post.slug}
        postDate={post.date}
      />

      <article>
        <header className="article-header">
          <Link href="/writing" className="back-link">
            Writing &amp; insights
          </Link>
          <h1>{post.title}</h1>
          {post.date && (
            <time className="meta article-date" dateTime={post.date}>
              {formatDate(post.date)}
            </time>
          )}
        </header>
        <div
          className="prose"
          dangerouslySetInnerHTML={{__html: post.content}}
        />
      </article>
    </div>
  );
}
