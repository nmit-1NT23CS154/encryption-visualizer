function ComparisonCards() {
  const data = [
    {
      title: "Hashing",
      points: [
        "One-way process",
        "Cannot be decrypted",
        "Used for passwords",
        "Same input gives same hash",
      ],
    },
    {
      title: "Encryption",
      points: [
        "Two-way process",
        "Can be decrypted",
        "Requires secret key",
        "Used for secure communication",
      ],
    },
  ];

  return (
    <div className="grid md:grid-cols-2 gap-6 mt-8">
      {data.map((item) => (
        <div
          key={item.title}
          className="bg-slate-900 border border-slate-700 rounded-2xl p-6"
        >
          <h2 className="text-xl font-bold mb-4 text-blue-400">
            {item.title}
          </h2>

          <ul className="space-y-3 text-slate-300">
            {item.points.map((point) => (
              <li key={point}>✅ {point}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default ComparisonCards;