import { useState } from "react";

function EncryptionVisualizer() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [algorithm, setAlgorithm] = useState("caesar");

  const [shift, setShift] = useState(3);
  const [key, setKey] = useState("KEY");

  const keyMatrix = [
    [3, 3],
    [2, 5],
  ];

  // ===== INFO =====
  const cipherDetails = {
    caesar: {
      title: "Caesar Cipher",
      formula: "E(x) = (x + k) mod 26",
      difference: "Uses a fixed shift for all letters. Very simple and easy to break.",
      strength: "Weak",
      width: "25%",
      color: "bg-red-500",
    },
    vigenere: {
      title: "Vigenère Cipher",
      formula: "E(x) = (x + k[i]) mod 26",
      difference: "Uses a repeating key. Each letter shifts differently.",
      strength: "Medium",
      width: "55%",
      color: "bg-yellow-400",
    },
    playfair: {
      title: "Playfair Cipher",
      formula: "5x5 matrix rules (row, column, rectangle)",
      difference: "Encrypts pairs of letters, harder than Caesar.",
      strength: "Medium+",
      width: "70%",
      color: "bg-orange-400",
    },
    hill: {
      title: "Hill Cipher",
      formula: "E(X) = KX mod 26",
      difference: "Uses matrix multiplication (linear algebra).",
      strength: "Strong",
      width: "90%",
      color: "bg-green-500",
    },
  };

  // ===== CAESAR =====
  const caesar = (text, shift) => {
    shift = Number(shift);

    return text
      .split("")
      .map((c) => {
        if (/[a-z]/i.test(c)) {
          let code = c.charCodeAt(0);
          let base = code >= 65 && code <= 90 ? 65 : 97;

          let newCode = (code - base + shift) % 26;
          if (newCode < 0) newCode += 26;

          return String.fromCharCode(newCode + base);
        }
        return c;
      })
      .join("");
  };

  // ===== VIGENERE =====
  const vigenere = (text, key) => {
    if (!key || key.trim() === "") return "Enter valid key";

    text = text.toUpperCase();
    key = key.toUpperCase().replace(/[^A-Z]/g, "");

    if (key.length === 0) return "Invalid key";

    let res = "";
    let j = 0;

    for (let i = 0; i < text.length; i++) {
      let c = text[i];

      if (/[A-Z]/.test(c)) {
        let shift = key[j % key.length].charCodeAt(0) - 65;
        let code = c.charCodeAt(0) - 65;

        res += String.fromCharCode((code + shift) % 26 + 65);
        j++;
      } else {
        res += c;
      }
    }

    return res;
  };

  // ===== PLAYFAIR =====
  const generateMatrix = (key) => {
    key = key.toUpperCase().replace(/J/g, "I");

    let used = new Set();
    let matrix = [];

    key += "ABCDEFGHIKLMNOPQRSTUVWXYZ";

    for (let c of key) {
      if (!used.has(c)) {
        matrix.push(c);
        used.add(c);
      }
    }

    return Array.from({ length: 5 }, (_, i) =>
      matrix.slice(i * 5, i * 5 + 5)
    );
  };

  const playfair = (text, key) => {
    const matrix = generateMatrix(key);

    text = text.toUpperCase().replace(/[^A-Z]/g, "");

    let pairs = [];

    for (let i = 0; i < text.length; i += 2) {
      let a = text[i];
      let b = text[i + 1] || "X";

      if (a === b) {
        b = "X";
        i--;
      }

      pairs.push([a, b]);
    }

    const find = (ch) => {
      for (let r = 0; r < 5; r++)
        for (let c = 0; c < 5; c++)
          if (matrix[r][c] === ch) return [r, c];
    };

    return pairs
      .map(([a, b]) => {
        let [r1, c1] = find(a);
        let [r2, c2] = find(b);

        if (r1 === r2)
          return matrix[r1][(c1 + 1) % 5] +
                 matrix[r2][(c2 + 1) % 5];

        if (c1 === c2)
          return matrix[(r1 + 1) % 5][c1] +
                 matrix[(r2 + 1) % 5][c2];

        return matrix[r1][c2] + matrix[r2][c1];
      })
      .join("");
  };

  // ===== HILL =====
  const hill = (text, m) => {
    let clean = text.toUpperCase().replace(/[^A-Z]/g, "");

    if (clean.length % 2 !== 0) {
      clean += "X";
    }

    let res = "";

    for (let i = 0; i < clean.length; i += 2) {
      let x = clean.charCodeAt(i) - 65;
      let y = clean.charCodeAt(i + 1) - 65;

      let r1 = (m[0][0] * x + m[0][1] * y) % 26;
      let r2 = (m[1][0] * x + m[1][1] * y) % 26;

      res +=
        String.fromCharCode(r1 + 65) +
        String.fromCharCode(r2 + 65);
    }

    return res;
  };

  // ===== MAIN =====
  const handleEncrypt = () => {
    if (!input.trim()) {
      setOutput("Enter text");
      return;
    }

    let result =
      algorithm === "caesar"
        ? caesar(input, shift)
        : algorithm === "vigenere"
        ? vigenere(input, key)
        : algorithm === "playfair"
        ? playfair(input, key)
        : hill(input, keyMatrix);

    setOutput(result);
  };

  return (
    <div className="min-h-screen bg-slate-950 p-6 text-white">
      <div className="max-w-3xl mx-auto bg-slate-900 p-6 rounded-2xl">

        <h2 className="text-2xl mb-4">🔐 Encryption Dashboard</h2>

        {/* TABS */}
        <div className="flex gap-3 mb-4">
          {["caesar", "vigenere", "playfair", "hill"].map((a) => (
            <button
              key={a}
              onClick={() => setAlgorithm(a)}
              className={`px-4 py-2 rounded ${
                algorithm === a ? "bg-purple-600" : "bg-gray-700"
              }`}
            >
              {a}
            </button>
          ))}
        </div>

        {/* INPUT */}
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="w-full p-3 bg-gray-800 rounded mb-3"
          placeholder="Enter text"
        />

        {algorithm === "caesar" && (
          <input
            type="number"
            value={shift}
            onChange={(e) => setShift(e.target.value)}
            className="w-full p-2 bg-gray-800 rounded mb-3"
          />
        )}

        {(algorithm === "vigenere" || algorithm === "playfair") && (
          <input
            value={key}
            onChange={(e) => setKey(e.target.value)}
            className="w-full p-2 bg-gray-800 rounded mb-3"
          />
        )}

        <button
          onClick={handleEncrypt}
          className="bg-blue-500 px-4 py-2 rounded"
        >
          Encrypt
        </button>

        {/* OUTPUT */}
        <div className="mt-4 bg-gray-800 p-3 rounded min-h-15">
          {output}
        </div>

        {/* INFO */}
        <div className="mt-6">
          <h3 className="text-lg font-bold">
            {cipherDetails[algorithm].title}
          </h3>

          <p className="text-gray-300">
            {cipherDetails[algorithm].difference}
          </p>

          <p className="text-blue-400 mt-2">
            {cipherDetails[algorithm].formula}
          </p>

          {/* STRENGTH */}
          <div className="w-full bg-gray-700 h-2 rounded mt-3">
            <div
              className={`${cipherDetails[algorithm].color} h-full`}
              style={{ width: cipherDetails[algorithm].width }}
            ></div>
          </div>

          <p className="mt-1 text-sm">
            Strength: {cipherDetails[algorithm].strength}
          </p>
        </div>

      </div>
    </div>
  );
}

export default EncryptionVisualizer;