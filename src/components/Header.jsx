import React, { useState } from 'react';
import { Bell, Search, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Header = ({ title, subtitle }) => {
  const [showNotif, setShowNotif] = useState(false);

  return (
    <header className="h-16 flex items-center justify-between px-6 border-b border-white/[0.06] bg-dark-900/80 backdrop-blur-md sticky top-0 z-20">
      <div>
        <h2 className="text-white font-semibold text-lg leading-none">{title}</h2>
        {subtitle && <p className="text-zinc-500 text-xs mt-0.5">{subtitle}</p>}
      </div>

      <div className="flex items-center gap-3">
        {/* Search */}
        <div className="relative hidden md:flex items-center">
          <Search size={14} className="absolute left-3 text-zinc-500" />
          <input
            type="text"
            placeholder="Search transactions..."
            className="input-field pl-9 py-2 text-sm w-56"
          />
        </div>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setShowNotif(!showNotif)}
            className="relative w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/10 transition-all"
          >
            <Bell size={16} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-brand-red border border-dark-900"></span>
          </button>

          <AnimatePresence>
            {showNotif && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.95 }}
                className="absolute right-0 top-12 w-80 glass-card shadow-2xl p-4 z-50"
              >
                <p className="text-white font-semibold text-sm mb-3">Notifications</p>
                {[
                  { msg: 'Critical alert: TXN-1042 flagged', time: '2m ago', color: 'bg-red-500' },
                  { msg: 'New transaction: $8,450 from UK', time: '8m ago', color: 'bg-amber-500' },
                  { msg: 'Investigation #7 resolved', time: '1h ago', color: 'bg-green-500' },
                ].map((n, i) => (
                  <div key={i} className="flex items-start gap-3 py-2.5 border-b border-white/5 last:border-0">
                    <span className={`w-2 h-2 rounded-full ${n.color} mt-1.5 shrink-0`}></span>
                    <div>
                      <p className="text-zinc-300 text-xs">{n.msg}</p>
                      <p className="text-zinc-600 text-xs mt-0.5">{n.time}</p>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Avatar */}
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-purple to-brand-blue flex items-center justify-center text-white text-sm font-bold cursor-pointer">
          A
        </div>
      </div>
    </header>
  );
};

export default Header;
