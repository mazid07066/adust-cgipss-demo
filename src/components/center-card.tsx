import Image from "next/image";
import Link from "next/link";
import type { Center } from "@/data/centers";

type CenterCardProps = {
  center: Center;
};

export default function CenterCard({ center }: CenterCardProps) {
  return (
    <article className="center-card">
      <div className="center-card-logo">
        <Image
          src={center.logo}
          alt={`${center.acronym} logo`}
          width={300}
          height={160}
        />
      </div>

      <div className="center-card-body">
        <div className="center-card-meta">
          <span>{center.category}</span>
          <span>Established {center.established}</span>
        </div>

        <h2>{center.acronym}</h2>

        <h3>{center.name}</h3>

        <p>{center.shortDescription}</p>

        <div className="tag-list">
          {center.focusAreas.map((area) => (
            <span key={area}>{area}</span>
          ))}
        </div>

        <Link href={center.href} className="text-link">
          Explore {center.acronym}
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}