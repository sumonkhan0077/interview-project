export default function NewsCard({ article }) {
  return (
    <a
      href={article.url}
      target="_blank"
      rel="noreferrer"
      className="bg-white rounded-lg shadow hover:shadow-lg transition transform hover:-translate-y-1"
    >
      <img
        src={article.urlToImage || "https://via.placeholder.com/400x200"}
        alt={article.title}
        className="w-full h-48 object-cover rounded-t-lg"
      />

      <div className="p-4">
        <span className="inline-block bg-blue-500 text-white text-xs px-2 py-1 rounded mb-2">
          {article.source.name}
        </span>

        <h2 className="font-semibold text-lg mb-2">{article.title}</h2>
        <p className="text-gray-600 text-sm">
          {article.description || "No description available"}
        </p>

        <div className="flex justify-between mt-4 text-gray-500 text-xs">
          <span>{article.source.name}</span>
          <span>{new Date(article.publishedAt).toLocaleDateString()}</span>
        </div>
      </div>
    </a>
  );
}
