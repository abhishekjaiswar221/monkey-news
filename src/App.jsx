import { Component } from "react";
import Navbar from "./components/Navbar";
import News from "./components/News";
import Footer from "./components/Footer";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LoadingBar from "react-top-loading-bar";

export default class App extends Component {
  apiKey = import.meta.env.VITE_NEWS_API_KEY;
  pageSize = 9;
  state = {
    progress: 0,
  };
  setProgress = (progress) => {
    this.setState({ progress: progress });
  };

  render() {
    return (
      <Router>
        <div className="app-shell">
          <Navbar />
          <LoadingBar color="#f59e0b" progress={this.state.progress} />
          <div className="app-main">
          <Routes>
            <Route
              path="/"
              element={
                <News
                  apiKey={this.apiKey}
                  setProgress={this.setProgress}
                  key="general"
                  country={"us"}
                  category={"general"}
                  pageSize={this.pageSize}
                />
              }
            />
            <Route
              path="/business"
              element={
                <News
                  apiKey={this.apiKey}
                  setProgress={this.setProgress}
                  key="business"
                  country={"us"}
                  category={"business"}
                  pageSize={this.pageSize}
                />
              }
            />
            <Route
              path="/health"
              element={
                <News
                  apiKey={this.apiKey}
                  setProgress={this.setProgress}
                  key="health"
                  country={"us"}
                  category={"health"}
                  pageSize={this.pageSize}
                />
              }
            />
            <Route
              path="/science"
              element={
                <News
                  apiKey={this.apiKey}
                  setProgress={this.setProgress}
                  key="science"
                  country={"us"}
                  category={"science"}
                  pageSize={this.pageSize}
                />
              }
            />
            <Route
              path="/technology"
              element={
                <News
                  apiKey={this.apiKey}
                  setProgress={this.setProgress}
                  key="technology"
                  country={"us"}
                  category={"technology"}
                  pageSize={this.pageSize}
                />
              }
            />
            <Route
              exact
              path="/entertainment"
              element={
                <News
                  apiKey={this.apiKey}
                  setProgress={this.setProgress}
                  key="entertainment"
                  country={"us"}
                  category={"entertainment"}
                  pageSize={this.pageSize}
                />
              }
            />
            <Route
              exact
              path="/sports"
              element={
                <News
                  apiKey={this.apiKey}
                  setProgress={this.setProgress}
                  key="sports"
                  country={"us"}
                  category={"sports"}
                  pageSize={this.pageSize}
                />
              }
            />
          </Routes>
          </div>
          <Footer />
        </div>
      </Router>
    );
  }
}
