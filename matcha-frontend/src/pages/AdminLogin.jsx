import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Leaf, Lock, Loader2, ArrowLeft } from 'lucide-react';
import { loginAdmin } from '../services/api';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setErrorMsg('');
      const { data } = await loginAdmin({ username, password });
      localStorage.setItem('matcharea_token', data.token);
      navigate('/admin/dashboard');
    } catch (err) {
      console.error(err);
      setErrorMsg(
        err.response?.data?.message || 'Username atau password salah.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-[#162413] via-[#21361B] to-[#537E39] flex items-center justify-center p-6 font-sans">
      <div className="w-full max-w-md space-y-6">
        {/* Kembali ke Beranda */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-wider font-semibold text-[#C5DAA9] hover:text-white transition"
        >
          <ArrowLeft className="w-4 h-4" /> Kembali ke Matcharea
        </Link>

        {/* Kartu Login */}
        <div className="rounded-3xl bg-white p-8 sm:p-10 shadow-2xl border border-[#DCD5BF]/60 space-y-6">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-[#F1F5EC] flex items-center justify-center mx-auto">
              <Leaf className="w-6 h-6 text-[#537E39]" />
            </div>
            <h1 className="font-serif text-2xl font-bold text-[#162413]">
              MATCHA<span className="text-[#537E39]">REA.</span> Admin
            </h1>
            <p className="text-xs text-[#21361B]/65">
              Masuk untuk mengelola pesanan dan daftar menu kafe.
            </p>
          </div>

          {errorMsg && (
            <div className="p-3 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs text-center">
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#21361B]/75 mb-1.5">
                Username
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Masukkan username admin"
                className="w-full px-4 py-2.5 rounded-full bg-[#F7F5EE] border border-[#DCD5BF] text-sm text-[#162413] placeholder:text-[#21361B]/40 focus:outline-none focus:border-[#537E39]"
                required
              />
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#21361B]/75 mb-1.5">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-2.5 rounded-full bg-[#F7F5EE] border border-[#DCD5BF] text-sm text-[#162413] placeholder:text-[#21361B]/40 focus:outline-none focus:border-[#537E39]"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-full bg-[#162413] text-white font-semibold py-3 text-sm hover:bg-[#537E39] transition flex items-center justify-center gap-2 shadow-md disabled:opacity-60 mt-2"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" /> Memproses...
                </>
              ) : (
                <>
                  <Lock className="w-4 h-4" /> Masuk Dashboard
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}