import Image from "next/image";
import type { LeadershipMember } from "@/data/centers";

type LeadershipCardProps = {
  person: LeadershipMember;
  featured?: boolean;
};

export default function LeadershipCard({
  person,
  featured = false,
}: LeadershipCardProps) {
  return (
    <article
      className={`leadership-card ${
        featured
          ? "leadership-card-featured"
          : ""
      }`}
    >
      <div
        className={`leadership-photo ${
          featured
            ? "leadership-photo-featured"
            : ""
        }`}
      >
        <Image
          src={person.image}
          alt={`${person.name}, ${person.position} of CGIPSS`}
          width={600}
          height={760}
          className="leadership-photo-image"
        />
      </div>

      <div className="leadership-info">
        <span className="leadership-role">
          {person.position}
        </span>

        <h3>{person.name}</h3>

        <p className="academic-position">
          {person.academicPosition}
        </p>

        <p className="leadership-department">
          {person.department}
        </p>

        {person.responsibility && (
          <div className="leadership-responsibility">
            <span>Portfolio</span>

            <strong>
              {person.responsibility}
            </strong>
          </div>
        )}
      </div>
    </article>
  );
}