import Image from "next/image";

import CenterFooter from "@/components/center-footer";
import LeadershipCard from "@/components/leadership-card";
import NewsCard from "@/components/news-card";
import SectionHeading from "@/components/section-heading";

import {
  cgipssLeadership,
  cgipssPillars,
  cgipssResearchAreas,
} from "@/data/centers";

import {
  cgipssNews,
} from "@/data/cgipss-news";

export const metadata = {
  title:
    "Center for Geospatial Intelligence, Planetary Science and Space Systems",
  description:
    "ADUST Center for Geospatial Intelligence, Planetary Science and Space Systems.",
};

export default function CGIPSSPage() {
  const director =
    cgipssLeadership[0];

  const deputyDirectors =
    cgipssLeadership.slice(1);

  return (
    <>
      <section className="cgipss-hero">
        <div className="cgipss-hero-decoration decoration-one" />
        <div className="cgipss-hero-decoration decoration-two" />

        <div className="container cgipss-hero-grid">
          <div className="cgipss-hero-content">
            <span className="cgipss-kicker">
              ADUST Center for Research & Innovation
            </span>

            <h1>
              Center for Geospatial Intelligence,
              <span>
                Planetary Science and Space Systems
              </span>
            </h1>

            <p className="cgipss-acronym">
              CGIPSS
            </p>

            <p className="cgipss-hero-description">
              An interdisciplinary platform for research,
              technological innovation, professional development
              and academic collaboration across geospatial
              intelligence, Earth observation, GeoAI, planetary
              science and space systems.
            </p>

            <div className="hero-actions">
              <a
                href="#about"
                className="button button-gold"
              >
                About the Centre
              </a>

              <a
                href="#research"
                className="button button-outline-light"
              >
                Research Areas
              </a>
            </div>
          </div>

          <div className="cgipss-logo-panel">
            <Image
              src="/images/cgipss/cgipss-logo.png"
              alt="CGIPSS logo"
              width={800}
              height={500}
              priority
            />
          </div>
        </div>
      </section>

      <section className="cgipss-section-nav">
        <div className="container cgipss-section-nav-inner">
          <a href="#about">
            About
          </a>

          <a href="#research">
            Research Areas
          </a>

          <a href="#pillars">
            Strategic Structure
          </a>

          <a href="#leadership">
            Leadership
          </a>

          <a href="#activities">
            Activities
          </a>

          <a href="#news">
            News
          </a>

          <a href="#contact">
            Contact
          </a>
        </div>
      </section>

      <section
        className="section cgipss-about-section"
        id="about"
      >
        <div className="container about-grid">
          <div>
            <span className="eyebrow">
              About the Centre
            </span>

            <h2 className="large-heading">
              Advancing interdisciplinary geospatial and
              space-related research at ADUST.
            </h2>
          </div>

          <div className="about-copy">
            <p className="lead-paragraph">
              The ADUST Center for Geospatial Intelligence,
              Planetary Science and Space Systems is an
              interdisciplinary platform for research,
              technological innovation, training and academic
              collaboration.
            </p>

            <p>
              The Centre brings together research and
              capacity-building activities in geospatial
              intelligence, Earth observation, remote sensing,
              geospatial artificial intelligence, planetary
              science and space-systems engineering.
            </p>

            <p>
              Its wider strategic scope includes geospatial
              data analysis, satellite-based observation,
              disaster and environmental studies, smart
              planning, climate-related applications, planetary
              data analysis and the gradual development of
              university-level space-systems capabilities.
            </p>
          </div>
        </div>

        <div className="container cgipss-facts">
          <article>
            <strong>
              2026
            </strong>

            <span>
              Established
            </span>
          </article>

          <article>
            <strong>
              22 May
            </strong>

            <span>
              Centre inaugurated
            </span>
          </article>

          <article>
            <strong>
              04
            </strong>

            <span>
              Operational pillars
            </span>
          </article>

          <article>
            <strong>
              06+
            </strong>

            <span>
              Research domains
            </span>
          </article>
        </div>
      </section>

      <section
        className="section section-soft"
        id="research"
      >
        <div className="container">
          <SectionHeading
            eyebrow="Research Areas"
            title="Interdisciplinary research across Earth, data and space"
            description="CGIPSS combines scientific research, advanced computing and engineering to develop knowledge and applications in emerging geospatial and space-related fields."
          />

          <div className="research-grid">
            {cgipssResearchAreas.map(
              (area) => (
                <article
                  className="research-card"
                  key={area.title}
                >
                  <span className="research-number">
                    {area.number}
                  </span>

                  <h3>
                    {area.title}
                  </h3>

                  <p>
                    {area.description}
                  </p>
                </article>
              )
            )}
          </div>
        </div>
      </section>

      <section
        className="section cgipss-pillars-section"
        id="pillars"
      >
        <div className="container">
          <SectionHeading
            eyebrow="Strategic Structure"
            title="Four interconnected operational pillars"
            description="CGIPSS integrates research leadership, scientific quality, institutional engagement and professional capacity development through four principal operational areas."
          />

          <div className="pillars-grid">
            {cgipssPillars.map(
              (pillar) => (
                <article
                  className="pillar-card"
                  key={pillar.title}
                >
                  <span className="pillar-number">
                    {pillar.number}
                  </span>

                  <h3>
                    {pillar.title}
                  </h3>

                  <p>
                    {pillar.description}
                  </p>
                </article>
              )
            )}
          </div>
        </div>
      </section>

      <section
        className="section"
        id="leadership"
      >
        <div className="container">
          <SectionHeading
            eyebrow="Leadership"
            title="Interdisciplinary academic leadership"
            description="The Centre is led by a Director supported by four Deputy Directors responsible for its principal strategic and operational areas."
          />

          <div className="director-wrapper">
            <LeadershipCard
              person={director}
              featured
            />
          </div>

          <div className="deputy-grid">
            {deputyDirectors.map(
              (person) => (
                <LeadershipCard
                  key={person.name}
                  person={person}
                />
              )
            )}
          </div>
        </div>
      </section>

      <section
        className="section section-soft"
        id="activities"
      >
        <div className="container">
          <SectionHeading
            eyebrow="Engagement"
            title="Research, education and external collaboration"
            description="CGIPSS supports research, professional development, student engagement and collaboration with national and international stakeholders."
          />

          <div className="activities-grid activities-grid-compact">
            <article>
              <span>
                01
              </span>

              <h3>
                Research Programmes
              </h3>

              <p>
                Interdisciplinary research in geospatial
                technologies, GeoAI, remote sensing,
                planetary science and space systems.
              </p>
            </article>

            <article>
              <span>
                02
              </span>

              <h3>
                Training & Certification
              </h3>

              <p>
                Short courses, workshops and specialist
                professional capacity development.
              </p>
            </article>

            <article>
              <span>
                03
              </span>

              <h3>
                Student Research
              </h3>

              <p>
                Student participation in interdisciplinary
                research and applied technology projects.
              </p>
            </article>

            <article>
              <span>
                04
              </span>

              <h3>
                Academic Collaboration
              </h3>

              <p>
                Collaboration across ADUST and with
                external academic and research institutions.
              </p>
            </article>

            <article>
              <span>
                05
              </span>

              <h3>
                Industry & Government
              </h3>

              <p>
                Engagement with government agencies,
                industry and professional organisations.
              </p>
            </article>

            <article>
              <span>
                06
              </span>

              <h3>
                Research Infrastructure
              </h3>

              <p>
                Development of datasets, laboratories
                and technology platforms supporting
                research.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section
        className="section cgipss-news-section"
        id="news"
      >
        <div className="container">
          <div className="news-section-header">
            <SectionHeading
              eyebrow="News & Events"
              title="Latest from CGIPSS"
              description="Research activities, institutional developments, workshops and related academic engagements."
            />

            <div className="news-language-note">
              <span>
                EN
              </span>

              <span>
                বাংলা
              </span>
            </div>
          </div>

          <div className="news-grid">
            {cgipssNews.map(
              (item) => (
                <NewsCard
                  key={item.id}
                  item={item}
                />
              )
            )}
          </div>
        </div>
      </section>

      <section className="cgipss-collaboration">
        <div className="container cgipss-collaboration-grid">
          <div>
            <span className="eyebrow eyebrow-light">
              Collaboration
            </span>

            <h2>
              Connecting research expertise with national
              and international partners.
            </h2>
          </div>

          <div>
            <p>
              CGIPSS seeks collaboration with academic
              institutions, researchers, government
              organisations, industry and development
              partners interested in geospatial intelligence,
              Earth observation, planetary science and space
              systems.
            </p>

            <a
              href="#contact"
              className="button button-gold"
            >
              Contact CGIPSS
            </a>
          </div>
        </div>
      </section>

      <CenterFooter />
    </>
  );
}