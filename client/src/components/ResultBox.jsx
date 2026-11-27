
import { useState } from "react";

export default function ResultBox({ result }) {
  const [copied, setCopied] = useState(false);

  if (!result) return null;

  const copyText = async () => {
    await navigator.clipboard.writeText(result);
    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  return (
    <div className="mt-6 bg-white border rounded-2xl p-6 shadow-sm">

      <div className="flex justify-between items-center mb-4">

        <h2 className="text-lg font-bold">
          AI Generated Result
        </h2>

        <button
          onClick={copyText}
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg"
        >
          {copied ? "Copied!" : "Copy"}
        </button>

      </div>

      <div className="whitespace-pre-wrap text-gray-700 leading-7">
        {result}
      </div>

    </div>
  );
}
