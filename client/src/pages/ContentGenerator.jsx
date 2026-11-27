
import { useState } from "react";
import { contentAPI } from "../services/api";
import ResultBox from "../components/ResultBox";

export default function ContentGenerator() {

  const [topic, setTopic] = useState("");
  const [contentType, setContentType] = useState("Instagram Post");
  const [tone, setTone] = useState("Creative");

  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function generate(e) {
    e.preventDefault();

    setLoading(true);
    setError("");
    setResult("");

    try {
      const data = await contentAPI({
        topic,
        contentType,
        tone
      });

      setResult(data.result);

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Content generation failed."
      );
    }

    setLoading(false);
  }

  return (
    <div className="max-w-3xl">

      <h1 className="text-2xl font-bold mb-2">
        AI Content Generator
      </h1>

      <p className="text-gray-500 mb-6">
        Generate social media posts, blogs and marketing content.
      </p>

      <form
        onSubmit={generate}
        className="bg-white border rounded-2xl p-6 space-y-5"
      >

        <div>
          <label className="font-medium">
            Topic
          </label>

          <textarea
            required
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="Enter your content topic..."
            rows="4"
            className="w-full border rounded-lg p-3 mt-2"
          />
        </div>

        <div>
          <label className="font-medium">
            Content Type
          </label>

          <select
            value={contentType}
            onChange={(e) => setContentType(e.target.value)}
            className="w-full border rounded-lg p-3 mt-2"
          >
            <option>Instagram Post</option>
            <option>Blog Article</option>
            <option>Facebook Post</option>
            <option>LinkedIn Post</option>
            <option>YouTube Description</option>
            <option>Product Description</option>
            <option>Marketing Content</option>
          </select>
        </div>

        <div>
          <label className="font-medium">
            Tone
          </label>

          <select
            value={tone}
            onChange={(e) => setTone(e.target.value)}
            className="w-full border rounded-lg p-3 mt-2"
          >
            <option>Creative</option>
            <option>Professional</option>
            <option>Friendly</option>
            <option>Informative</option>
            <option>Persuasive</option>
          </select>
        </div>

        <button
          disabled={loading}
          className="w-full bg-purple-600 text-white p-3 rounded-xl font-semibold disabled:opacity-50"
        >
          {loading ? "Generating..." : "Generate Content"}
        </button>

        {error && (
          <p className="text-red-600">
            {error}
          </p>
        )}

      </form>

      <ResultBox result={result} />

    </div>
  );
}
