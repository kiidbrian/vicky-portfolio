import type {Metadata} from "next";
import {getSortedPostsData} from "../../../lib/posts";
import {formatDate} from "@/utils/date";
import BlogIndexTracker from "../components/analytics/BlogIndexTracker";
import BlogLinkTracker from "../components/analytics/BlogLinkTracker";

export const metadata: Metadata = {
  title: "Writing & Insights",
  description:
    "Commentary and analysis by Victoria Paintsil on international dispute resolution and artificial intelligence.",
  alternates: {canonical: "/writing"},
};

export default function Writing() {
  const posts = getSortedPostsData();

  return (
    <div className="wrap">
      <BlogIndexTracker />

      <header className="page-title">
        <h1>Writing &amp; insights</h1>
        <p>
          Commentary and analysis on international dispute resolution and
          artificial intelligence.
        </p>
      </header>

      <section className="row" aria-label="Articles">
        <div className="row-head" aria-hidden="true">
          {posts.length} {posts.length === 1 ? "article" : "articles"}
        </div>
        <div className="row-body">
          {posts.length === 0 ? (
            <p>New articles will appear here.</p>
          ) : (
            <ul className="entries">
              {posts.map((post) => (
                <li key={post.id}>
                  <time className="meta" dateTime={post.date}>
                    {formatDate(post.date)}
                  </time>
                  <h2 className="entry-title">
                    <BlogLinkTracker
                      href={`/writing/${post.id}`}
                      postTitle={post.title}
                      className="post-link"
                    >
                      {post.title}
                    </BlogLinkTracker>
                  </h2>
                  {post.excerpt && <p className="excerpt">{post.excerpt}</p>}
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </div>
  );
}
