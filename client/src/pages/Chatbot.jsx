
import { useState } from "react";
import { chatAPI } from "../services/api";

export default function Chatbot() {

  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function sendMessage(e) {
    e.preventDefault();

    if (!message.trim()) return;

    const userMessage = message;

    setMessages((previous) => [
      ...previous,
      { role: "user", text: userMessage }
    ]);

    setMessage("");
    setLoading(true);
    setError("");

    try {
      const data = await chatAPI({
        message: userMessage
      });

      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          text: data.result
        }
      ]);

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Chat request failed."
      );
    }

    setLoading(false);
  }

  return (
    <div className="max-w-3xl">

      <h1 className="text-2xl font-bold mb-2">
        AI Chatbot
      </h1>

      <p className="text-gray-500 mb-6">
        Ask anything about writing emails or creating content.
      </p>

      <div className="bg-white border rounded-2xl p-5">

        <div className="h-[400px] overflow-y-auto space-y-4 mb-4">

          {messages.length === 0 && (
            <div className="text-gray-400 text-center mt-20">
              Start chatting with your AI assistant.
            </div>
          )}

          {messages.map((msg, index) => (
            <div
              key={index}
              className={`p-4 rounded-xl max-w-[85%] whitespace-pre-wrap ${
                msg.role === "user"
                  ? "bg-indigo-600 text-white ml-auto"
                  : "bg-gray-100 text-gray-800"
              }`}
            >
              {msg.text}
            </div>
          ))}

          {loading && (
            <p className="text-gray-400">
              AI is thinking...
            </p>
          )}

        </div>

        {error && (
          <p className="text-red-600 mb-3">
            {error}
          </p>
        )}

        <form
          onSubmit={sendMessage}
          className="flex gap-2"
        >

          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Type your message..."
            className="flex-1 border rounded-lg p-3"
          />

          <button
            disabled={loading}
            className="bg-indigo-600 text-white px-5 rounded-lg disabled:opacity-50"
          >
            Send
          </button>

        </form>

      </div>

    </div>
  );
}
