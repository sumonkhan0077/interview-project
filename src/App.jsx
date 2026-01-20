import { useState, useEffect } from "react";
import Header from "./components/Header";
import NewsList from "./components/NewsList";

function App() {
  const API_KEY = "98150ba886334dfc9eee70c3820b614d";

  const [activeTab, setActiveTab] = useState("tesla");
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let url = "";

    switch (activeTab) {
      case "tesla":
        url = `https://newsapi.org/v2/everything?q=tesla&from=2025-12-20&sortBy=publishedAt&apiKey=${API_KEY}`;
        break;
      case "business":
        url = `https://newsapi.org/v2/top-headlines?country=us&category=business&apiKey=${API_KEY}`;
        break;
      case "techcrunch":
        url = `https://newsapi.org/v2/top-headlines?sources=techcrunch&apiKey=${API_KEY}`;
        break;
      case "wsj":
        url = `https://newsapi.org/v2/everything?domains=wsj.com&apiKey=${API_KEY}`;
        break;
      default:
        break;
    }

    setLoading(true);
    fetch(url)
      .then(res => res.json())
      .then(data => setArticles(data.articles))
      .finally(() => setLoading(false));
  }, [activeTab]);

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-center">News App</h1>

      <Header activeTab={activeTab} setActiveTab={setActiveTab} />

      <NewsList articles={articles} loading={loading} />
    </div>
  );
}

export default App;
