export default function SearchHistory({
  history,
  onSelect,
  clearHistory,
}) {
  return (
    <div className="mt-4">

      <div className="flex justify-between items-center mb-3">
        <h3 className="text-gray-400">Recent Searches</h3>

        <button
          onClick={clearHistory}
          className="text-sm bg-red-600 hover:bg-red-700 px-3 py-1 rounded-lg"
        >
          Clear History
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {history.map((item, index) => (
          <button
            key={index}
            onClick={() => onSelect(item)}
            className="bg-slate-800 hover:bg-slate-700 px-3 py-1 rounded-full text-sm"
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
}