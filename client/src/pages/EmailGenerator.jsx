
import { useState } from "react";
import { emailAPI } from "../services/api";
import ResultBox from "../components/ResultBox";

export default function EmailGenerator() {

  const [recipient, setRecipient] = useState("");
  const [purpose, setPurpose] = useState("");
  const [keyPoints, setKeyPoints] = useState("");
  const [tone, setTone] = useState("Professional");

  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function generateEmail(e) {
    e.preventDefault();

    if (!purpose.trim()) {
      setError("Please enter the email purpose.");
      return;
    }

    setLoading(true);
    setError("");
    setResult("");

    try {
      const response = await emailAPI({
        recipient: recipient.trim(),
        purpose: purpose.trim(),
        keyPoints: keyPoints.trim(),
        tone
      });

      // Support both Axios response and response.data formats
      const data = response?.data || response;

      if (!data?.success || !data?.result) {
        throw new Error(
          data?.message || "Email could not be generated."
        );
      }

      setResult(data.result);

    } catch (err) {
      console.error("Email Generator Error:", err);

      const status = err.response?.status;

      if (status === 503) {
        setError(
          "Gemini AI is temporarily busy. Please try again in a few minutes."
        );
      } else if (status === 429) {
        setError(
          "API request limit reached. Please try again later."
        );
      } else if (err.code === "ECONNABORTED") {
        setError(
          "Request timed out. Please try again."
        );
      } else {
        setError(
          err.response?.data?.message ||
          err.message ||
          "Failed to generate email. Please check your backend."
        );
      }

    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-3xl">

      <h1 className="text-2xl font-bold mb-2">
        AI Email Generator
      </h1>

      <p className="text-gray-500 mb-6">
        Enter your information to generate an email.
      </p>

      <form
        onSubmit={generateEmail}
        className="bg-white border rounded-2xl p-6 space-y-5"
      >

        <div>
          <label className="font-medium">
            Recipient
          </label>

          <input
            value={recipient}
            onChange={(e) => setRecipient(e.target.value)}
            placeholder="Manager, professor, customer..."
            className="w-full border rounded-lg p-3 mt-2"
          />
        </div>

        <div>
          <label className="font-medium">
            Email Purpose
          </label>

          <textarea
            required
            value={purpose}
            onChange={(e) => setPurpose(e.target.value)}
            placeholder="What email do you want to write?"
            rows="4"
            className="w-full border rounded-lg p-3 mt-2"
          />
        </div>

        <div>
          <label className="font-medium">
            Important Points
          </label>

          <textarea
            value={keyPoints}
            onChange={(e) => setKeyPoints(e.target.value)}
            placeholder="Write important details..."
            rows="3"
            className="w-full border rounded-lg p-3 mt-2"
          />
        </div>

        <div>
          <label className="font-medium">
            Email Tone
          </label>

          <select
            value={tone}
            onChange={(e) => setTone(e.target.value)}
            className="w-full border rounded-lg p-3 mt-2"
          >
            <option>Professional</option>
            <option>Formal</option>
            <option>Friendly</option>
            <option>Casual</option>
            <option>Persuasive</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white p-3 rounded-xl font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? "Generating..." : "Generate Email"}
        </button>

        {loading && (
          <p className="text-indigo-600 text-sm text-center">
            Please wait. AI is generating your email...
          </p>
        )}

        {error && (
          <p className="text-red-600 bg-red-50 border border-red-200 rounded-lg p-3">
            {error}
          </p>
        )}

      </form>

      <ResultBox result={result} />

    </div>
  );
}
