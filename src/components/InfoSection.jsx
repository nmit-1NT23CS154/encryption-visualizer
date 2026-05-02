function InfoSection() {
  return (
    <section className="mt-10 bg-linear-to-r from-blue-950 to-slate-900 border border-blue-800 rounded-2xl p-6">
      <h2 className="text-2xl font-bold mb-3">Why this project is useful?</h2>

      <p className="text-slate-300 leading-relaxed">
        Many students confuse hashing and encryption. This project solves that
        problem by showing both concepts visually. It helps users understand why
        passwords are hashed, why messages are encrypted, and why encryption needs
        a key while hashing does not.
      </p>

      <div className="mt-5 grid md:grid-cols-3 gap-4">
        <div className="bg-slate-950 p-4 rounded-xl border border-slate-700">
          Password Security
        </div>
        <div className="bg-slate-950 p-4 rounded-xl border border-slate-700">
          Data Privacy
        </div>
        <div className="bg-slate-950 p-4 rounded-xl border border-slate-700">
          Cybersecurity Learning
        </div>
      </div>
    </section>
  );
}

export default InfoSection;