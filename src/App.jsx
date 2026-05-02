import Navbar from "./components/Navbar";
import HashVisualizer from "./components/HashVisualizer";
import EncryptionVisualizer from "./components/EncryptionVisualizer";
import ComparisonCards from "./components/ComparisonCards";
import InfoSection from "./components/InfoSection";
import CipherVisualizer from "./components/CipherVisualizer";
import ComparisonTable from "./components/ComparisonTable";

function App() {
  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />

      <main className="max-w-7xl mx-auto px-6 py-10">
        <section className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
            Understand Security Visually
          </h1>

          <p className="text-slate-400 max-w-3xl mx-auto">
            A visual tool to compare hashing and encryption using real-time
            input, hash generation, encryption, decryption, and key-based
            transformation.
          </p>
        </section>

        <div className="grid lg:grid-cols-2 gap-8">
          <HashVisualizer />
          <EncryptionVisualizer />
        </div>
        

        <ComparisonTable />

        <ComparisonCards />
        <InfoSection />
      </main>
    </div>
  );
}

export default App;