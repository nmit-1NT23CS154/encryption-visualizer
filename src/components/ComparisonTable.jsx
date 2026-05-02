function ComparisonTable() {
  const data = [
    { algo: "SHA-256", type: "Hash", reversible: "No", security: "High" },
    { algo: "MD5", type: "Hash", reversible: "No", security: "Low" },
    { algo: "SHA-1", type: "Hash", reversible: "No", security: "Medium" },
    { algo: "Caesar", type: "Cipher", reversible: "Yes", security: "Very Low" },
    { algo: "Playfair", type: "Cipher", reversible: "Yes", security: "Low" },
    { algo: "Hill", type: "Cipher", reversible: "Yes", security: "Low-Medium" },
  ];

  return (
    <div className="mt-10 bg-slate-900 p-6 rounded-2xl">
      <h2 className="text-xl font-bold mb-4">Algorithm Comparison</h2>

      <table className="w-full text-left">
        <thead>
          <tr className="text-slate-400">
            <th>Algorithm</th>
            <th>Type</th>
            <th>Reversible</th>
            <th>Security</th>
          </tr>
        </thead>

        <tbody>
          {data.map((item, i) => (
            <tr key={i} className="border-t border-slate-700">
              <td>{item.algo}</td>
              <td>{item.type}</td>
              <td>{item.reversible}</td>
              <td>{item.security}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ComparisonTable;