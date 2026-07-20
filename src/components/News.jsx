import { Component } from "react";
import NewsItems from "./NewsItems.jsx";
import PropTypes from "prop-types";
import Spinner from "./Spinner.jsx";
import InfiniteScroll from "react-infinite-scroll-component";

export default class News extends Component {
  static defaultProps = {
    county: "in",
    category: "general",
    pageSize: 9,
  };

  static propTypes = {
    country: PropTypes.string.isRequired,
    category: PropTypes.string.isRequired,
    pageSize: PropTypes.number.isRequired,
    setProgress: PropTypes.func.isRequired,
    apiKey: PropTypes.string.isRequired,
  };

  constructor(props) {
    super(props);
    this.state = {
      articles: [],
      loading: true,
      page: 1,
      totalResults: 0,
    };

    if (this.props.category === "general") {
      document.title = "NewsMonkey - Get Your Daily News";
    } else {
      document.title =
        this.props.category.charAt(0).toUpperCase() +
        this.props.category.slice(1) +
        "-NewsMonkey";
    }
  }

  async componentDidMount() {
    // this.updateNewsPage();
    this.props.setProgress(15);
    let { country, category, pageSize } = this.props;
    const dataUrl = `https://newsapi.org/v2/top-headlines?country=${country}&category=${category}&page=${this.state.page}&pageSize=${pageSize}&apiKey=${this.props.apiKey}`;
    this.setState({ loading: true });
    let data = await fetch(dataUrl);
    this.props.setProgress(30);
    let parsedData = await data.json();
    const myData = parsedData.articles;
    const key = "urlToImage";
    const filteredArr = myData.filter((obj) => obj[key] !== null);
    this.props.setProgress(65);
    this.setState({
      articles: filteredArr,
      totalResults: parsedData.totalResults,
      loading: false,
    });
    this.props.setProgress(100);
  }

  fetchMoreData = async () => {
    let { country, category, pageSize } = this.props;
    const dataUrl = `https://newsapi.org/v2/top-headlines?country=${country}&category=${category}&page=${
      this.state.page + 1
    }&pageSize=${pageSize}&apiKey=${this.props.apiKey}`;
    this.setState({ page: this.state.page + 1 });
    let data = await fetch(dataUrl);
    let parsedData = await data.json();

    const myData = parsedData.articles;
    const key = "urlToImage";
    const filteredArr = myData.filter((obj) => obj[key] !== null);
    console.log(filteredArr);

    this.setState({
      articles: this.state.articles.concat(filteredArr),
      totalResults: parsedData.totalResults,
    });
  };

  render() {
    // console.log("Articles" + " " + this.state.articles.length);
    // console.log("Total Results" + " " + this.state.totalResults);
    const categoryLabel =
      this.props.category === "general"
        ? "Top"
        : this.props.category.charAt(0).toUpperCase() +
          this.props.category.slice(1);

    return (
      <>
        <header className="nm-page-header">
          <span className="nm-eyebrow">Your Daily Briefing</span>
          <h1>{categoryLabel} Headlines</h1>
          <p>Fresh, hand-picked stories updated as they happen.</p>
        </header>
        {this.state.loading && <Spinner />}
        <InfiniteScroll
          dataLength={this.state.articles.length}
          next={this.fetchMoreData}
          hasMore={this.state.articles.length !== this.state.totalResults}
          loader={<Spinner />}
        >
          <div className="container nm-grid-wrap">
            <div className="row g-4">
              {this.state.articles.map((val, ind) => {
                let {
                  title,
                  description,
                  urlToImage,
                  url,
                  author,
                  publishedAt,
                  source,
                } = val;
                return (
                  <div key={ind} className="col-sm-6 col-lg-4">
                    <NewsItems
                      title={title ? title.slice(0, 45) : ""}
                      description={description ? description.slice(0, 100) : ""}
                      imageUrl={urlToImage}
                      newsUrl={url}
                      author={author ? author : "Unknown Author"}
                      publishedAt={publishedAt}
                      source={source.name}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </InfiniteScroll>
      </>
    );
  }
}
