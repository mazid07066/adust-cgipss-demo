import Image from "next/image";
import type { CgipssNewsItem } from "@/data/cgipss-news";

type NewsCardProps = {
  item: CgipssNewsItem;
};

export default function NewsCard({
  item,
}: NewsCardProps) {
  const isBangla =
    item.language === "bn";

  const cardContent = (
    <>
      <div
        className={`news-card-media ${
          !item.image
            ? "news-card-media-placeholder"
            : ""
        }`}
      >
        {item.image ? (
          <Image
            src={item.image}
            alt={item.title}
            width={900}
            height={520}
            className="news-card-image"
          />
        ) : (
          <div
            className="news-card-placeholder"
            aria-hidden="true"
          >
            <span>CGIPSS</span>

            <strong>
              GIS
            </strong>

            <small>
              News & Events
            </small>
          </div>
        )}

        <div className="news-card-language">
          {isBangla
            ? "বাংলা"
            : "English"}
        </div>
      </div>

      <div
        className={`news-card-content ${
          isBangla
            ? "news-card-bangla"
            : ""
        }`}
        lang={
          isBangla
            ? "bn"
            : "en"
        }
      >
        <div className="news-card-meta">
          <span>
            {item.category}
          </span>

          <time dateTime={item.date}>
            {item.displayDate}
          </time>
        </div>

        <h3>
          {item.title}
        </h3>

        <p>
          {item.excerpt}
        </p>

        <div className="news-card-footer">
          <span>
            {isBangla
              ? "বিস্তারিত পড়ুন"
              : "Read more"}
          </span>

          <span aria-hidden="true">
            ↗
          </span>
        </div>
      </div>
    </>
  );

  if (item.href) {
    return (
      <a
        href={item.href}
        className="news-card"
        target={
          item.external
            ? "_blank"
            : undefined
        }
        rel={
          item.external
            ? "noopener noreferrer"
            : undefined
        }
      >
        {cardContent}
      </a>
    );
  }

  return (
    <article className="news-card">
      {cardContent}
    </article>
  );
}