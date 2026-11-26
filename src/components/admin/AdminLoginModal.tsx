import React, { useState } from 'react';
import {
  Lock,
  ShieldCheck,
  KeyRound,
  ArrowRight,
  Sparkles,
  AlertCircle,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';

interface AdminLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AdminLoginModal: React.FC<AdminLoginModalProps> = ({ isOpen, onClose }) => {
  const { adminUser, loginAsAdmin, showToast, storeConfig } = useStore();

  const [email, setEmail] = useState('concierge@kashiffragrances.com');
  const [password, setPassword] = useState('attar2026');
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const success = loginAsAdmin(email, password);
    if (success) {
      showToast('Authenticated as Administrator.', 'success');
      onClose();
    } else {
      setError('Invalid administrator email or password.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl border border-[#D4AF37]/40 space-y-6 animate-in fade-in zoom-in-95 duration-200">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-[#121212] text-[#D4AF37] flex items-center justify-center mx-auto border border-[#3E3524] shadow-sm">
            <Lock className="w-6 h-6 stroke-[1.8]" />
          </div>
          <h2 className="font-serif text-2xl font-bold text-[#141414]">
            {storeConfig.brandName} Atelier Admin
          </h2>
          <p className="text-xs text-[#7A705E]">
            Secure administrative control portal for order dispatch, inventory & catalog
          </p>
        </div>

        {error && (
          <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl flex items-center gap-2 text-rose-700 text-xs">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-[#141414] block">Admin Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@kashiffragrances.com"
              className="w-full bg-[#FAF9F5] border border-[#DDD7C9] rounded-xl px-3.5 py-2.5 text-xs text-[#141414] focus:outline-none focus:border-[#8C6D2C]"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-[#141414] block">Passcode</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-[#FAF9F5] border border-[#DDD7C9] rounded-xl px-3.5 py-2.5 text-xs text-[#141414] focus:outline-none focus:border-[#8C6D2C]"
            />
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="w-full py-3 bg-[#121212] hover:bg-[#8C6D2C] text-[#FAF8F5] text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Unlock Admin Panel</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>

        <div className="pt-4 border-t border-[#F0EDE6] flex items-center justify-between text-[11px] text-[#7A705E]">
          <span className="flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>Encrypted Session</span>
          </span>
          <button
            type="button"
            onClick={onClose}
            className="hover:text-[#111] font-semibold cursor-pointer"
          >
            Cancel & Return to Store
          </button>
        </div>
      </div>
    </div>
  );
};
