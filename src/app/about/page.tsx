import type {Metadata} from "next";
import Image from "next/image";
import portrait from "../../../public/images/v4.jpeg";

export const metadata: Metadata = {
  title: "About",
  description:
    "Victoria Paintsil is a lawyer working in international dispute resolution, with a focus on the legal questions raised by artificial intelligence.",
  alternates: {canonical: "/about"},
};

export default function About() {
  return (
    <div className="wrap">
      <header className="page-title">
        <h1>About</h1>
        <p>
          A lawyer working in international dispute resolution, with a growing
          focus on the legal questions raised by artificial intelligence.
        </p>
      </header>

      <section className="row" aria-labelledby="profile-heading">
        <h2 id="profile-heading" className="row-head">
          Profile
        </h2>
        <div className="row-body">
          <div className="portrait about-portrait">
            <Image
              src={portrait}
              alt="Victoria Paintsil, seated"
              sizes="16rem"
              placeholder="blur"
            />
          </div>
          <p>
            I am a lawyer whose practice centres on international dispute
            resolution. My work has included civil litigation, constitutional
            matters and investor-state disputes, which has given me a close view
            of how states prepare for, conduct and defend international
            arbitration.
          </p>
          <p>
            Alongside that practice, I research and write on artificial
            intelligence: how it is being governed, how it is entering legal
            practice and arbitral procedure, and the disputes it is likely to
            produce. I am interested in the point where these two fields meet,
            and in what lawyers and tribunals will need to understand as they
            do.
          </p>
        </div>
      </section>

      <section className="row" aria-labelledby="education-heading">
        <h2 id="education-heading" className="row-head">
          Education
        </h2>
        <div className="row-body">
          <ul className="entries">
            <li>
              <h3>LL.M., Alternative Dispute Resolution</h3>
              <p>University of Ghana School of Law</p>
            </li>
            <li>
              <h3>Certificate in International Arbitration</h3>
              <p>SOAS University of London</p>
            </li>
            <li>
              <h3>LL.B.</h3>
              <p>India</p>
            </li>
          </ul>
        </div>
      </section>

      <section className="row" aria-labelledby="affiliations-heading">
        <h2 id="affiliations-heading" className="row-head">
          Affiliations
        </h2>
        <div className="row-body">
          <ul className="plain-list">
            <li>Ghana Bar Association</li>
            <li>Chartered Institute of Arbitrators, Ghana Chapter</li>
            <li>Association of Young Arbitrators</li>
            <li>
              UNODC Network of Women in Law and Policy Against Organized Crime
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}
