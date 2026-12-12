import Image from "next/image";
import Link from "next/link";
import portrait from "../../public/images/v2.jpeg";
import {getSortedPostsData} from "../../lib/posts";
import {formatDate} from "@/utils/date";
import {SITE} from "@/lib/site";

export default function Home() {
  const recent = getSortedPostsData().slice(0, 3);

  return (
    <div className="wrap">
      <section className="intro" aria-labelledby="intro-name">
        <div>
          <h1 id="intro-name" className="intro-name">
            Victoria
            <br />
            Paintsil
          </h1>
          <p className="intro-role">
            Lawyer working on artificial intelligence and international
            dispute resolution.
          </p>
          <p className="intro-text">
            My practice is in international disputes, including investor-state
            arbitration. My research and writing look at how artificial
            intelligence is changing the way disputes arise, and the way they
            are resolved.
          </p>
        </div>
        <div className="portrait">
          <Image
            src={portrait}
            alt="Portrait of Victoria Paintsil"
            priority
            sizes="(min-width: 56rem) 20rem, 90vw"
            placeholder="blur"
          />
        </div>
      </section>

      <section className="row" aria-labelledby="focus-heading">
        <h2 id="focus-heading" className="row-head">
          Areas of focus
        </h2>
        <div className="row-body">
          <ul className="entries">
            <li>
              <h3>Artificial intelligence and law</h3>
              <p>
                AI governance and regulation, the use of AI in legal practice,
                and how liability is allocated when AI systems cause loss.
              </p>
            </li>
            <li>
              <h3>International dispute resolution</h3>
              <p>
                International commercial and investment arbitration,
                international mediation, and the effect of new technology on
                arbitral procedure.
              </p>
            </li>
          </ul>
          <Link href="/focus" className="more">
            More on my areas of focus
          </Link>
        </div>
      </section>

      {recent.length > 0 && (
        <section className="row" aria-labelledby="writing-heading">
          <h2 id="writing-heading" className="row-head">
            Recent writing
          </h2>
          <div className="row-body">
            <ul className="entries">
              {recent.map((post) => (
                <li key={post.id}>
                  <time className="meta" dateTime={post.date}>
                    {formatDate(post.date)}
                  </time>
                  <h3>
                    <Link href={`/writing/${post.id}`} className="post-link">
                      {post.title}
                    </Link>
                  </h3>
                </li>
              ))}
            </ul>
            <Link href="/writing" className="more">
              All writing
            </Link>
          </div>
        </section>
      )}

      <section className="row" aria-labelledby="contact-heading">
        <h2 id="contact-heading" className="row-head">
          Contact
        </h2>
        <div className="row-body">
          <p>
            For research, speaking or collaboration on AI or international
            dispute resolution, write to{" "}
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
          </p>
        </div>
      </section>
    </div>
  );
}
