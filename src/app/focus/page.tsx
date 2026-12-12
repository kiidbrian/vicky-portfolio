import type {Metadata} from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Areas of Focus",
  description:
    "Artificial intelligence and law, international dispute resolution, and the questions that arise where the two meet.",
  alternates: {canonical: "/focus"},
};

export default function Focus() {
  return (
    <div className="wrap">
      <header className="page-title">
        <h1>Areas of focus</h1>
        <p>
          My work and writing concentrate on two fields, and on the questions
          that arise where they meet.
        </p>
      </header>

      <section className="row" aria-labelledby="ai-heading">
        <h2 id="ai-heading" className="row-head">
          Artificial intelligence and law
        </h2>
        <div className="row-body">
          <ul className="entries">
            <li>
              <h3>Governance and regulation</h3>
              <p>
                How states, regional bodies and institutions are setting rules
                for the development and use of AI systems, and how those rules
                apply across borders.
              </p>
            </li>
            <li>
              <h3>AI in legal practice</h3>
              <p>
                The use of AI tools by lawyers, courts and arbitral
                institutions, and the professional duties of competence,
                confidentiality and candour that come with them.
              </p>
            </li>
            <li>
              <h3>Disputes and liability</h3>
              <p>
                How responsibility is allocated when an AI system causes loss,
                and how the disputes that follow are likely to be framed and
                resolved.
              </p>
            </li>
          </ul>
        </div>
      </section>

      <section className="row" aria-labelledby="idr-heading">
        <h2 id="idr-heading" className="row-head">
          International dispute resolution
        </h2>
        <div className="row-body">
          <ul className="entries">
            <li>
              <h3>Investment arbitration</h3>
              <p>
                Disputes between states and foreign investors, including how
                states organise their defence, and the lessons in other
                states&apos; records before investment tribunals.
              </p>
            </li>
            <li>
              <h3>International commercial arbitration</h3>
              <p>
                Institutional rules and practice, and the cost and duration of
                proceedings.
              </p>
            </li>
            <li>
              <h3>International mediation</h3>
              <p>
                Mediation as a route to settling state-to-state, investor-state
                and commercial disputes, including new institutions such as the
                International Organization for Mediation.
              </p>
            </li>
          </ul>
        </div>
      </section>

      <section className="row" aria-labelledby="meet-heading">
        <h2 id="meet-heading" className="row-head">
          Where they meet
        </h2>
        <div className="row-body">
          <p>
            AI is beginning to appear inside arbitral proceedings, from
            document review and case management to platforms that propose to
            decide disputes. That raises questions of due process, the
            disclosure of AI use, the role of the arbitrator, and whether
            awards made with AI assistance will be recognised and enforced.
          </p>
          <p>
            I write about these questions as they develop. A starting point is{" "}
            <Link href="/writing/evolution-of-ai-arbitration">
              my piece on AI-powered arbitration platforms
            </Link>
            .
          </p>
        </div>
      </section>
    </div>
  );
}
