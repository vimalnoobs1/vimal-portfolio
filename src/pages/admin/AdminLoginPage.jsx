import { useState, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ShieldCheck, AlertCircle, ArrowLeft, Terminal, Delete } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function AdminLoginPage() {
  const { signInWithPin, user, isSuperAdmin } = useAuth();
  const navigate = useNavigate();
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    if (user && isSuperAdmin) {
      navigate('/admin/dashboard', { replace: true });
    }
  }, [user, isSuperAdmin, navigate]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const submitPin = async (value) => {
    setError('');
    setLoading(true);
    try {
      await signInWithPin(value);
      navigate('/admin/dashboard', { replace: true });
    } catch (err) {
      setError(err.message || 'Invalid PIN.');
      setPin('');
      inputRef.current?.focus();
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (pin.length !== 4) {
      setError('Enter your 4-digit access PIN.');
      return;
    }
    await submitPin(pin);
  };

  const handleDigit = (digit) => {
    if (loading || pin.length >= 4) return;
    const next = pin + digit;
    setPin(next);
    setError('');
    if (next.length === 4) {
      submitPin(next);
    }
  };

  const handleBackspace = () => {
    if (loading) return;
    setPin((prev) => prev.slice(0, -1));
    setError('');
  };

  return (
    <div className="min-h-screen bg-[#08080A] tech-grid-bg flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs font-mono text-[#A1A1AA] hover:text-red-400 transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to website
        </Link>

        <div className="rounded-2xl cyber-card-red p-8 shadow-2xl space-y-6">
          <div className="flex items-center gap-3">
            <div className="h-11 w-11 rounded-lg bg-red-600/15 border border-red-600/40 text-red-400 flex items-center justify-center">
              <Terminal className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-lg font-display font-bold text-white">Admin CMS Access</h1>
              <p className="text-xs font-mono text-[#A1A1AA]">Super Admin PIN — Vimal R</p>
            </div>
          </div>

          {error && (
            <div className="flex items-start gap-2 p-3 rounded-lg bg-red-600/10 border border-red-600/40 text-red-300 text-xs font-mono">
              <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-red-400 mb-2">
                Enter 4-Digit Access PIN
              </label>

              <div
                onClick={() => inputRef.current?.focus()}
                className="grid grid-cols-4 gap-3 cursor-text"
              >
                {[0, 1, 2, 3].map((idx) => {
                  const filled = idx < pin.length;
                  const active = idx === pin.length;
                  return (
                    <div
                      key={idx}
                      className={`h-14 rounded-xl border flex items-center justify-center font-mono text-2xl font-bold transition-all ${
                        filled
                          ? 'border-red-500 bg-red-600/15 text-red-400'
                          : active
                          ? 'border-red-500/60 bg-[#0D0D11] text-white'
                          : 'border-[#27272A] bg-[#0D0D11] text-zinc-600'
                      }`}
                    >
                      {filled ? '•' : active ? '_' : ''}
                    </div>
                  );
                })}
              </div>

              <input
                ref={inputRef}
                type="password"
                inputMode="numeric"
                maxLength={4}
                value={pin}
                onChange={(e) => {
                  const digits = e.target.value.replace(/\D/g, '').slice(0, 4);
                  setPin(digits);
                  setError('');
                  if (digits.length === 4) {
                    submitPin(digits);
                  }
                }}
                className="sr-only"
                aria-label="4-digit Admin PIN"
              />
            </div>

            <div className="grid grid-cols-3 gap-2.5 pt-1">
              {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((digit) => (
                <button
                  key={digit}
                  type="button"
                  onClick={() => handleDigit(digit)}
                  disabled={loading}
                  className="h-11 rounded-lg border border-[#27272A] bg-[#0D0D11] text-white font-mono text-base font-semibold hover:border-red-600/50 hover:text-red-400 active:scale-95 transition-all"
                >
                  {digit}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setPin('')}
                disabled={loading}
                className="h-11 rounded-lg border border-[#27272A] bg-[#0D0D11] text-[#A1A1AA] font-mono text-xs hover:border-red-600/40 hover:text-red-300 transition-all"
              >
                CLR
              </button>
              <button
                type="button"
                onClick={() => handleDigit('0')}
                disabled={loading}
                className="h-11 rounded-lg border border-[#27272A] bg-[#0D0D11] text-white font-mono text-base font-semibold hover:border-red-600/50 hover:text-red-400 active:scale-95 transition-all"
              >
                0
              </button>
              <button
                type="button"
                onClick={handleBackspace}
                disabled={loading}
                className="h-11 rounded-lg border border-[#27272A] bg-[#0D0D11] text-[#A1A1AA] flex items-center justify-center hover:border-red-600/40 hover:text-red-300 transition-all"
                aria-label="Backspace"
              >
                <Delete className="h-4 w-4" />
              </button>
            </div>

            <button
              type="submit"
              disabled={loading || pin.length !== 4}
              className="w-full py-2.5 rounded-lg bg-[#DC2626] text-white font-mono font-semibold text-sm hover:bg-[#EF4444] disabled:opacity-40 transition-colors flex items-center justify-center gap-2 shadow-red-glow-sm"
            >
              <ShieldCheck className="h-4 w-4" />
              {loading ? 'Authenticating...' : 'Unlock Admin Panel'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
