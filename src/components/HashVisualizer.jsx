import { useState } from "react";

function HashVisualizer() {
  const [input, setInput] = useState("");
  const [compareInput, setCompareInput] = useState("");
  const [algorithm, setAlgorithm] = useState("SHA-256");
  const [hash, setHash] = useState("");
  const [compareHash, setCompareHash] = useState("");

  const hashInfo = {
    "SHA-1": {
      bits: "160-bit",
      security: "Weak / legacy",
      use: "Older systems (not secure today)",
    },
    "SHA-256": {
      bits: "256-bit",
      security: "Strong",
      use: "Blockchain, security systems",
    },
    "SHA-384": {
      bits: "384-bit",
      security: "Very strong",
      use: "High-security applications",
    },
    "SHA-512": {
      bits: "512-bit",
      security: "Very strong",
      use: "Advanced cryptographic systems",
    },
  };

  const generateHash = async (text, algo) => {
    const encoder = new TextEncoder();
    const data = encoder.encode(text);
    const hashBuffer = await crypto.subtle.digest(algo, data);

    return Array.from(new Uint8Array(hashBuffer))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
  };

  const handleHash = async () => {
    if (!input.trim()) {
      setHash("Enter text first");
      return;
    }

    const result = await generateHash(input, algorithm);
    setHash(result);
  };

  const handleAvalanche = async () => {
    if (!input.trim() || !compareInput.trim()) {
      setCompareHash("Enter both inputs");
      return;
    }

    const result1 = await generateHash(input, algorithm);
    const result2 = await generateHash(compareInput, algorithm);

    setHash(result1);
    setCompareHash(result2);
  };

  const getDifferenceCount = () => {
    if (!hash || !compareHash || hash.includes("Enter")) return 0;

    let diff = 0;
    for (let i = 0; i < Math.min(hash.length, compareHash.length); i++) {
      if (hash[i] !== compareHash[i]) diff++;
    }
    return diff;
  };

  return (
    <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 shadow-2xl text-white">
      <h2 className="text-2xl font-bold mb-6">#️⃣ SHA Visualizer</h2>

      {/* Algorithm Select */}
      <select
        value={algorithm}
        onChange={(e) => setAlgorithm(e.target.value)}
        className="mb-4 w-full bg-slate-800 rounded-xl px-4 py-2"
      >
        <option value="SHA-1">SHA-1</option>
        <option value="SHA-256">SHA-256</option>
        <option value="SHA-384">SHA-384</option>
        <option value="SHA-512">SHA-512</option>
      </select>

      {/* Input */}
      <textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter text..."
        className="w-full h-24 bg-slate-800 rounded-xl p-4 mb-4"
      />

      <button
        onClick={handleHash}
        className="bg-linear-to-r from-green-500 to-emerald-600 px-6 py-2 rounded-xl"
      >
        Generate Hash
      </button>

      <div className="mt-4 bg-slate-800 p-3 rounded-xl break-all min-h-15">
        {hash || "Hash output..."}
      </div>

      {/* SHA INFO */}
      <div className="mt-6">
        <h3 className="font-bold mb-2">🔍 SHA Info</h3>
        <p>Bits: {hashInfo[algorithm].bits}</p>
        <p>Security: {hashInfo[algorithm].security}</p>
        <p>Use: {hashInfo[algorithm].use}</p>
      </div>

      {/* Avalanche */}
      <div className="mt-6">
        <h3 className="font-bold mb-2">⚡ Avalanche Effect</h3>

        <textarea
          value={compareInput}
          onChange={(e) => setCompareInput(e.target.value)}
          placeholder="Change text slightly..."
          className="w-full h-20 bg-slate-800 rounded-xl p-4 mb-3"
        />

        <button
          onClick={handleAvalanche}
          className="bg-blue-500 px-5 py-2 rounded-xl"
        >
          Compare
        </button>

        <div className="mt-4 text-sm">
          <p className="text-green-400 break-all">{hash}</p>
          <p className="text-orange-400 break-all">{compareHash}</p>
        </div>

        {compareHash && (
          <p className="mt-2 text-red-400">
            Differences: {getDifferenceCount()}
          </p>
        )}
      </div>

      {/* Hash vs Encryption */}
      <div className="mt-6">
        <h3 className="font-bold mb-2">🔄 Hash vs Encryption</h3>
        <p>Hashing → One-way</p>
        <p>Encryption → Two-way</p>
      </div>
    </div>
  );
}

export default HashVisualizer;