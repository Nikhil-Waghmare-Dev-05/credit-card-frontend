import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, CheckCircle, Clock, XCircle, Bell } from 'lucide-react';
import Header from '../components/Header';

const MOCK_ALERTS = Array.from({ length: 10 }, (_, i) => ({
  _id: i,
  transactionId: `TXN-${1000 + i}`,
  severity: ['high', 'critical', 'medium', 'critical', 'high'][i % 5],
  reason: [
    'Transaction amount exceeds threshold ($10,000)',
    'Multiple transactions from different countries in 1 hour',
    'New device detected for user',
    'Velocity check failed — 8 transactions in 10 minutes',
    'IP address flagged in fraud database',
  ][i % 5],
  status: ['open', 'investigating', 'resolved', 'open', 'dismissed'][i % 5],
  createdAt: new Date(Date.now() - i * 1800000).toISOString(),
}));

const severityStyles = {
  low:      { badge: 'bg-green-500/15 text-green-400 border-green-500/20',  icon: CheckCircle,     iconColor: 'text-green-400' },
  medium:   { badge: 'bg-amber-500/15 text-amber-400 border-amber-500/20',  icon: Clock,           iconColor: 'text-amber-400' },
  high:     { badge: 'bg-orange-500/15 text-orange-400 border-orange-500/20', icon: AlertTriangle, iconColor: 'text-orange-400' },
  critical: { badge: 'bg-red-500/15 text-red-400 border-red-500/20',        icon: XCircle,         iconColor: 'text-red-400' },
};

const Alerts = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header title="Alerts" subtitle="Active fraud alerts and notifications" />
      <div className="flex-1 p-6 space-y-4">

        {/* Summary Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Critical', count: 3, color: 'text-red-400', bg: 'bg-red-500/10 border-red-500/20' },
            { label: 'High', count: 5, color: 'text-orange-400', bg: 'bg-orange-500/10 border-orange-500/20' },
            { label: 'Medium', count: 8, color: 'text-amber-400', bg: 'bg-amber-500/10 border-amber-500/20' },
            { label: 'Resolved', count: 24, color: 'text-green-400', bg: 'bg-green-500/10 border-green-500/20' },
          ].map((s, i) => (
            <motion.div key={s.label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
              className={`glass-card p-4 border ${s.bg}`}>
              <p className="text-zinc-400 text-xs mb-1">{s.label} Alerts</p>
              <p className={`text-3xl font-bold ${s.color}`}>{s.count}</p>
            </motion.div>
          ))}
        </div>

        {/* Alert List */}
        <div className="space-y-3">
          {MOCK_ALERTS.map((alert, i) => {
            const sev = severityStyles[alert.severity] || severityStyles.medium;
            const SevIcon = sev.icon;
            return (
              <motion.div key={alert._id} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}
                className="glass-card-hover p-4 flex items-start gap-4">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border ${sev.badge}`}>
                  <SevIcon size={18} className={sev.iconColor} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-mono text-brand-cyan text-xs">{alert.transactionId}</span>
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${sev.badge}`}>
                      {alert.severity.toUpperCase()}
                    </span>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${
                      alert.status === 'resolved' ? 'bg-green-500/10 text-green-400' :
                      alert.status === 'investigating' ? 'bg-blue-500/10 text-blue-400' :
                      alert.status === 'dismissed' ? 'bg-zinc-700/50 text-zinc-500' :
                      'bg-red-500/10 text-red-400'
                    }`}>{alert.status}</span>
                  </div>
                  <p className="text-zinc-300 text-sm mt-1">{alert.reason}</p>
                  <p className="text-zinc-600 text-xs mt-1">{new Date(alert.createdAt).toLocaleString()}</p>
                </div>
                <div className="flex gap-2 shrink-0">
                  <button className="px-3 py-1.5 rounded-lg bg-brand-blue/10 text-brand-blue border border-brand-blue/20 text-xs font-medium hover:bg-brand-blue/20 transition-colors">
                    Investigate
                  </button>
                  <button className="px-3 py-1.5 rounded-lg bg-white/5 text-zinc-400 border border-white/10 text-xs font-medium hover:text-white transition-colors">
                    Dismiss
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

export default Alerts;
