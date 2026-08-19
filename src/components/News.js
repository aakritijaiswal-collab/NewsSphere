
import React, { Component } from 'react';
import NewsItem from './NewsItem';
import Spinner from './Spinner';
import PropTypes from 'prop-types'
import InfiniteScroll from "react-infinite-scroll-component";

export class News extends Component {
  static defaultProps = {
    country: 'us',
    pageSize: 8,
    category: 'general'
  }

  static defaultProps = {
    country: PropTypes.string,
    pageSize: PropTypes.number,
    category: PropTypes.string
  }
  capitalizeFirstLetter = (string) => {
    return string.charAt(0).toUpperCase() + string.slice(1);
  }
  constructor(props) {
    super(props);
    this.state = {
      articles: [],
      loading: true,
      page: 1,
      totalResults: 0,
      searchQuery: ""
    };
    document.title = `NewsSphere - ${this.capitalizeFirstLetter(this.props.category)}`;
  }


  async updateNews() {
    this.props.setProgress(10);
    let url;

    if (this.props.searchQuery) {

      url = `https://newsapi.org/v2/everything?q=${encodeURIComponent(this.props.searchQuery)}&language=en&apiKey=46b4a1fe82764b0289cc3822267f2651&page=${this.state.page}&pageSize=${this.props.pageSize}`;
    } else {
      url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=46b4a1fe82764b0289cc3822267f2651&page=${this.state.page}&pageSize=${this.props.pageSize}`;
    }
    this.setState({ loading: true });

    const data = await fetch(url);
    this.props.setProgress(30);
    const parsedData = await data.json();
    this.props.setProgress(70);
    this.setState({
      articles: parsedData.articles || [],
      totalResults: parsedData.totalResults || 0,
      loading: false
    });
    this.props.setProgress(100);
  }

  async componentDidMount() {
    this.updateNews();
  }

  handlePrevClick = async () => {
    this.setState({ page: this.state.page - 1 });
    this.updateNews();
  };

  handleNextClick = async () => {
    this.setState({ page: this.state.page + 1 });
    this.updateNews();
  };
  fetchMoreData = async () => {

    const url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=46b4a1fe82764b0289cc3822267f2651&page=${this.state.page + 1}&pageSize=${this.props.pageSize}`;
    this.setState({ page: this.state.page + 1 })

    let data = await fetch(url);
    let parsedData = await data.json();

    this.setState({
      articles: this.state.articles.concat(parsedData.articles) || [],
      totalResults: parsedData.totalResults || 0
    });
  };

  render() {
    return (
      <div className="container my-3" >
        <h1 className="text-center" style={{ margin: '35px 0px', marginTop: '90px', border: '1.5px solid black', padding: '10px' }}>NewsSphere - Top {this.capitalizeFirstLetter(this.props.category)}  Headlines</h1>
        {this.state.loading && <Spinner />}
        <InfiniteScroll
          dataLength={this.state.articles.length}
          next={this.fetchMoreData}
          hasMore={this.state.articles.length !== this.state.totalResults}
          loader={<Spinner />}
        >
          <div className="container">


            <div className="row">
              {this.state.articles.map((element) => {
                return (
                  <div className="col-md-4" key={element.url}>
                    <NewsItem
                      title={element.title ? element.title : ""}
                      description={
                        element.description
                          ? element.description.slice(0, 88)
                          : ""
                      }
                      imageUrl={element.urlToImage}
                      newsUrl={element.url} author={element.author} date={element.publishedAt} source={element.source.name}
                    />
                  </div>
                );
              })}
            </div>

          </div>
        </InfiniteScroll>
      </div>
    );
  }
}

export default News;

