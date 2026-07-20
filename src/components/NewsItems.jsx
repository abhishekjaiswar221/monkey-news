import PropTypes from "prop-types";

const formatDate = (dateStr) => {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

const NewsItems = (props) => {
  let { title, description, imageUrl, newsUrl, author, publishedAt, source } =
    props;
  return (
    <div className="nm-card">
      <div className="nm-card-media">
        <img src={imageUrl} alt={title || "News image"} loading="lazy" />
        <span className="nm-card-badge">{source}</span>
      </div>
      <div className="nm-card-body">
        <h5 className="nm-card-title">
          {title}
          {title.length >= 45 ? "…" : ""}
        </h5>
        <p className="nm-card-desc">
          {description}
          {description.length >= 100 ? "…" : ""}
        </p>
        <div className="nm-card-meta">
          <span>{author}</span>
          <span className="nm-dot" />
          <span>{formatDate(publishedAt)}</span>
        </div>
        <a
          href={newsUrl}
          target="_blank"
          rel="noreferrer"
          className="nm-card-cta"
        >
          Read More <span aria-hidden="true">&rarr;</span>
        </a>
      </div>
    </div>
  );
};
NewsItems.propTypes = {
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  imageUrl: PropTypes.string.isRequired,
  newsUrl: PropTypes.string.isRequired,
  author: PropTypes.string.isRequired,
  publishedAt: PropTypes.string.isRequired,
  source: PropTypes.string.isRequired,
};
export default NewsItems;
