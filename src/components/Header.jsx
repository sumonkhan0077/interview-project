export default function Header({ activeTab, setActiveTab }) {
  const tabs = [
    { id: "tesla", label: "Tesla" },
    { id: "business", label: "US Business" },
    { id: "techcrunch", label: "TechCrunch" },
    { id: "wsj", label: "WSJ" },
  ];

  return (
    <div className="flex space-x-4 mb-6 justify-center">
      {tabs.map(tab => (
        <button
          key={tab.id}
          onClick={() => setActiveTab(tab.id)}
          className={`px-4 py-2 rounded ${
            activeTab === tab.id ? "bg-blue-500 text-white" : "bg-gray-200"
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
