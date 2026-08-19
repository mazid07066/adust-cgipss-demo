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

  const content = (
    <>
      <div
        className={`news-card-image-wrapper ${
          !item.image
            ? "news-card-image-placeholder"
            : ""
        }`}
      >
        {item.image ? (
          <Image
            src={item.image}
            alt={item.title}
            width={900}
            height={560}
            className="news-card-image"
          />
        ) : (
          <div className="news-placeholder-content">
            <span>CGIPSS</span>

            <strong>
              News & Events
            </strong>
          </div>
        )}

        <span className="news-card-category">
          {item.category}
        </span>

        {isBangla && (
          <span className="news-card-language">
            বাংলা
          </span>
        )}
      </div>

      <div
        className={`news-card-body ${
          isBangla
            ? "news-card-body-bangla"
            : ""
        }`}
        lang={
          isBangla
            ? "bn"
            : "en"
        }
      >
        <div className="news-card-date">
          <svg
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M7 2V5M17 2V5M3.5 9H20.5M5 4H19C20.1 4 21 4.9 21 6V19C21 20.1 20.1 21 19 21H5C3.9 21 3 20.1 3 19V6C3 4.9 3.9 4 5 4Z"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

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

        <div className="news-card-read-more">
          <span>
            {isBangla
              ? "বিস্তারিত পড়ুন"
              : "Read More"}
          </span>

          <span aria-hidden="true">
            →
          </span>
        </div>
      </div>
    </>
  );

  if (item.href) {
    return (
      <a
        className="news-card"
        href={item.href}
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
        {content}
      </a>
    );
  }

  return (
    <article className="news-card">
      {content}
    </article>
  );
}