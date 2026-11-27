
import { useEffect, useState } from "react";

export default function History() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  const API = "http://localhost:5000/api/ai/history";

  const fetchHistory = async () => {
    try {
      const response = await fetch(API);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to load history");
      }

      setHistory(data);
    } catch (error) {
      console.error("History Error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  const deleteItem = async (id) => {
    try {
      const response = await fetch(`${API}/${id}`, {
        method: "DELETE"
      });

      if (!response.ok) {
        throw new Error("Failed to delete history");
      }

      setHistory((previous) =>
        previous.filter((item) => item._id !== id)
      );
    } catch (error) {
      alert(error.message);
    }
  };

  const clearAll = async () => {
    if (!window.confirm("Delete all history?")) {
      return;
    }

    try {
      const response = await fetch(API, {
        method: "DELETE"
      });

      if (!response.ok) {
        throw new Error("Failed to clear history");
      }

      setHistory([]);
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-3">
        <h1 className="text-2xl font-bold">
          Generation History
        </h1>

        {history.length > 0 && (
          <button
            onClick={clearAll}
            className="bg-red-500 text-white px-4 py-2 rounded-lg"
          >
            Clear All
          </button>
        )}
      </div>

      {loading && (
        <p className="text-gray-500">Loading history...</p>
      )}

      {!loading && history.length === 0 && (
        <div className="bg-white border rounded-2xl p-10 text-center">
          <div className="text-5xl mb-4">📚</div>

          <h2 className="font-bold text-lg">
            Your history will appear here
          </h2>

          <p className="text-gray-500 mt-2">
            Your generated emails and content
            will be saved here.
          </p>
        </div>
      )}

      {!loading && history.length > 0 && (
        <div className="space-y-4">
          {history.map((item) => (
            <div
              key={item._id}
              className="bg-white border rounded-2xl p-5"
            >
              <div className="flex justify-between items-center mb-3">
                <h2 className="font-bold text-lg">
                  {item.type === "email"
                    ? "📧 Email"
                    : "📝 Content"}
                </h2>

                <button
                  onClick={() => deleteItem(item._id)}
                  className="text-red-500 hover:text-red-700"
                >
                  Delete
                </button>
              </div>

              <p className="text-sm text-gray-500 mb-2">
                <strong>Prompt:</strong> {item.prompt}
              </p>

              <p className="text-xs text-gray-400 mb-3">
                {new Date(item.createdAt).toLocaleString()}
              </p>

              <div className="bg-gray-50 rounded-xl p-4 whitespace-pre-wrap">
                {item.result}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
