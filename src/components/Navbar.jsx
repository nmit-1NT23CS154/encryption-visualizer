import { ShieldCheck } from "lucide-react";

function Navbar() {
  return (
    <nav className="flex items-center justify-between px-8 py-5 border-b border-slate-700 bg-slate-950">
      <div className="flex items-center gap-3">
        <ShieldCheck className="text-blue-400" size={32} />
        <h1 className="text-2xl font-bold">HashGuard</h1>
      </div>

      <p className="text-slate-400 text-sm">
        Hashing vs Encryption Visualizer
      </p>
    </nav>
  );
}

export default Navbar;