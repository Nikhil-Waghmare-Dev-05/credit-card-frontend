import React from 'react';
import { motion } from 'framer-motion';
import { FileSearch, Clock, CheckCircle, AlertCircle, User, ChevronRight } from 'lucide-react';
import Header from '../components/Header';

const STATUS_STYLES = {
  open:        { color: 'text-red-400',    bg: 'bg-red-500/10 border-red-500/20',    icon: AlertCircle  },
  investigating:{ color: 'text-blue-400',  bg: 'bg-blue-500/10 border-blue-500/20',  icon: Clock        },
  resolved:    { color: 'text-green-400',  bg: 'bg-green-500/10 border-green-500/20',icon: CheckCircle  },
};

const MOCK_INVESTIGATIONS = Array.from({ length: 6 }, (_, i) => ({
  _id: i,
  caseId: `CASE-${2024 + i}`,
  transactionId: `TXN-${1000 + i}`,
  assignedTo: ['Alice Johnson', 'Bob Martinez', 'Carol White'][i % 3],
  status: ['open', 'investigating', 'resolved', 'open', 'investigating', 'resolved'][i],
  priority: ['critical', 'high', 'medium', 'critical', 'high', 'medium'][i],
  summary: [
    'Large cross-border transfer flagged for velocity check',
    'Suspicious login from new device followed by high-value purchase',
    'Card used simultaneously in two countries — resolved as false positive',
    'Compromised card detected via darkweb monitoring feed',
    'Unusual merchant category with high chargeback rate',
    'Account takeover attempt blocked — user notified',
  ][i],
  createdAt: new Date(Date.now() - i * 86400000 * 2).toISOString(),
}));

const Investigations = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header title="Investigations" subtitle="Active fraud case management" />
      <div className="flex-1 p-6 space-y-4">

        {/* Pipeline Summary */}
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: 'Open Cases',          count: 4, color: 'text-red-400',   border: 'border-red-500/20' },
            { label: 'Under Investigation', count: 7, color: 'text-blue-400',  border: 'border-blue-500/20' },
            { label: 'Resolved',            count: 23, color: 'text-green-400', border: 'border-green-500/20' },
          ].map((s, i) => (
            <motion.div key={s.label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
              className={`glass-card p-4 border ${s.border}`}>
              <p className="text-zinc-400 text-xs">{s.label}</p>
              <p className={`text-3xl font-bold mt-1 ${s.color}`}>{s.count}</p>
            </motion.div>
          ))}
        </div>

        {/* Cases List */}
        <div className="space-y-3">
          {MOCK_INVESTIGATIONS.map((inv, i) => {
            const st = STATUS_STYLES[inv.status] || STATUS_STYLES.open;
            const StIcon = st.icon;
            return (
              <motion.div key={inv._id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                className="glass-card-hover p-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4 flex-1 min-w-0">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center border shrink-0 ${st.bg}`}>
                      <StIcon size={18} className={st.color} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center flex-wrap gap-2 mb-1">
                        <span className="text-white font-semibold text-sm">{inv.caseId}</span>
                        <span className="font-mono text-brand-cyan text-xs">{inv.transactionId}</span>
                        <span className={`text-xs px-2 py-0.5 rounded-full border font-medium ${st.bg} ${st.color}`}>
                          {inv.status.toUpperCase()}
                        </span>
                        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                          inv.priority === 'critical' ? 'bg-red-500/10 text-red-400' :
                          inv.priority === 'high' ? 'bg-orange-500/10 text-orange-400' :
                          'bg-amber-500/10 text-amber-400'
                        }`}>{inv.priority.toUpperCase()}</span>
                      </div>
                      <p className="text-zinc-300 text-sm mb-2">{inv.summary}</p>
                      <div className="flex items-center gap-4 text-zinc-500 text-xs">
                        <span className="flex items-center gap-1"><User size={12} /> {inv.assignedTo}</span>
                        <span className="flex items-center gap-1"><Clock size={12} /> {new Date(inv.createdAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                  <button className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-brand-blue/10 text-brand-blue border border-brand-blue/20 text-xs font-medium hover:bg-brand-blue/20 transition-colors shrink-0">
                    View <ChevronRight size={12} />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Investigations;
