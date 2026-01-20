import NewsCard from "./NewsCard";

export default function NewsList({ articles, loading }) {
  if (loading)
    return <p className="text-center text-gray-500">Loading news...</p>;

  if (!articles || articles.length === 0)
    return <p className="text-center text-gray-500">No articles found.</p>;

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {articles.map((article, index) => (
        <NewsCard key={index} article={article} />
      ))}
    </div>
  );
}
