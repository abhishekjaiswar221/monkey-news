import PropTypes from "prop-types";

const NewsItems = (props) => {
  let { title, description, imageUrl, newsUrl, author, publishedAt, source } =
    props;
  return (
    <div className="card mx-auto my-3" style={{ width: "23rem" }}>
      <div className="flex position-absolute end-0">
        <span className="badge rounded-1 bg-dark">{source}</span>
      </div>
      <img src={imageUrl} className="card-img-top" alt="..." />
      <div className="card-body">
        <h5 className="card-title">{title}...</h5>
        <p className="card-text">{description}...</p>
        <p className="card-text">
          <small className="text-body-secondary">
            -By {author} on {new Date(publishedAt).toGMTString().slice(0, 16)}
          </small>
        </p>
        <a
          href={newsUrl}
          target="_blank"
          rel="noreferrer"
          className="btn btn-sm btn-dark"
        >
          Read More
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

