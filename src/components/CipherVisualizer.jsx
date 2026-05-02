import { useState } from "react";
import { caesarEncrypt, caesarDecrypt } from "../utils/cipherUtils";

function CipherVisualizer() {
  const [text, setText] = useState("");
  const [result, setResult] = useState("");
  const [algo, setAlgo] = useState("Caesar");
  const [key, setKey] = useState(3);

  const handleEncrypt = () => {
    if (!text) return;

    if (algo === "Caesar") {
      setResult(caesarEncrypt(text, Number(key)));
    }
  };

  const handleDecrypt = () => {
    if (!text) return;

    if (algo === "Caesar") {
      setResult(caesarDecrypt(text, Number(key)));
    }
  };

  return (
    <div className="bg-slate-900 p-6 rounded-2xl shadow-lg border border-slate-800">
      <h2 className="text-xl font-bold mb-4">🔐 Cipher Visualizer</h2>

      {/* Algorithm Dropdown */}
      <select
        value={algo}
        onChange={(e) => setAlgo(e.target.value)}
        className="mb-3 p-2 bg-slate-800 rounded w-full"
      >
        <option value="Caesar">Caesar Cipher</option>
        <option value="Playfair" disabled>Playfair (Coming)</option>
        <option value="Hill" disabled>Hill (Coming)</option>
      </select>

      {/* Input */}
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="w-full p-3 bg-slate-800 rounded mb-3"
        placeholder="Enter text..."
      />

      {/* Key */}
      <input
        type="number"
        value={key}
        onChange={(e) => setKey(e.target.value)}
        className="w-full p-2 bg-slate-800 rounded mb-3"
        placeholder="Shift key (e.g. 3)"
      />

      {/* Buttons */}
      <div className="flex gap-3">
        <button
          onClick={handleEncrypt}
          className="bg-blue-500 px-4 py-2 rounded"
        >
          Encrypt
        </button>

        <button
          onClick={handleDecrypt}
          className="bg-orange-500 px-4 py-2 rounded"
        >
          Decrypt
        </button>
      </div>

      {/* Output */}
      <div className="mt-4 bg-slate-800 p-3 rounded break-all">
        {result || "Output will appear here..."}
      </div>
    </div>
  );
}

export default CipherVisualizer;