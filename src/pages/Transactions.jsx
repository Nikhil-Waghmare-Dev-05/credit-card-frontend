import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { Search, Filter, Download, Eye, ChevronLeft, ChevronRight } from 'lucide-react';
import Header from '../components/Header';
import API from '../services/api';

const RISK_COLORS = {
  low: 'risk-badge-low', medium: 'risk-badge-medium',
  high: 'risk-badge-high', critical: 'risk-badge-critical',
};

const fetchTransactions = async ({ page, search, riskLevel }) => {
  const params = new URLSearchParams({ page, limit: 15, ...(search && { search }), ...(riskLevel && { riskLevel }) });
  const res = await API.get(`/transactions?${params}`);
  return res.data;
};

const Transactions = () => {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [riskFilter, setRiskFilter] = useState('');

  const { data, isLoading } = useQuery({
    queryKey: ['transactions', page, search, riskFilter],
    queryFn: () => fetchTransactions({ page, search, riskLevel: riskFilter }),
    placeholderData: (prev) => prev,
  });

  const transactions = data?.data || MOCK_TXNS;
  const total = data?.total || MOCK_TXNS.length;
  const totalPages = Math.ceil(total / 15) || 1;

  return (
    <div className="flex flex-col min-h-screen">
      <Header title="Transactions" subtitle={`${total.toLocaleString()} total transactions`} />
      <div className="flex-1 p-6 space-y-4">

        {/* Filters */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-4 flex flex-wrap gap-3 items-center">
          <div className="relative flex-1 min-w-[200px]">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
            <input
              type="text"
              placeholder="Search by ID or user..."
              value={search}
              onChange={e => { setSearch(e.target.value); setPage(1); }}
              className="input-field pl-9 py-2 text-sm"
            />
          </div>
          <div className="relative">
            <Filter size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
            <select
              value={riskFilter}
              onChange={e => { setRiskFilter(e.target.value); setPage(1); }}
              className="input-field pl-9 py-2 text-sm pr-8 appearance-none cursor-pointer"
            >
              <option value="">All Risk Levels</option>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="critical">Critical</option>
            </select>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-zinc-400 hover:text-white text-sm transition-colors">
            <Download size={14} /> Export
          </button>
        </motion.div>

        {/* Table */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="glass-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-zinc-500 text-xs border-b border-white/[0.06] bg-white/[0.02]">
                  {['Transaction ID','User ID','Amount','Location','Device','Risk Score','Risk Level','Status','Time'].map(h => (
                    <th key={h} className="text-left px-4 py-3 font-medium whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {isLoading ? (
                  Array.from({ length: 8 }).map((_, i) => (
                    <tr key={i} className="border-b border-white/[0.03]">
                      {Array.from({ length: 9 }).map((_, j) => (
                        <td key={j} className="px-4 py-3">
                          <div className="h-3 bg-white/5 rounded animate-pulse" style={{ width: `${60 + Math.random() * 40}%` }} />
                        </td>
                      ))}
                    </tr>
                  ))
                ) : transactions.map((txn, i) => (
                  <motion.tr
                    key={txn._id || i}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.02 }}
                    className="border-b border-white/[0.03] hover:bg-white/[0.03] transition-colors group"
                  >
                    <td className="px-4 py-3 font-mono text-brand-cyan text-xs">{txn.transactionId}</td>
                    <td className="px-4 py-3 text-zinc-400 text-xs truncate max-w-[100px]">{txn.userId}</td>
                    <td className="px-4 py-3 text-white font-semibold">${(txn.amount||0).toLocaleString()}</td>
                    <td className="px-4 py-3 text-zinc-400">{txn.location?.city}, {txn.location?.country}</td>
                    <td className="px-4 py-3 text-zinc-500 text-xs">{txn.device?.os || 'Unknown'}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-12 h-1.5 bg-dark-700 rounded-full overflow-hidden">
                          <div className="h-full rounded-full" style={{
                            width: `${txn.fraudScore}%`,
                            background: txn.fraudScore > 75 ? '#ef4444' : txn.fraudScore > 50 ? '#f97316' : txn.fraudScore > 25 ? '#eab308' : '#22c55e'
                          }} />
                        </div>
                        <span className="text-zinc-300 text-xs w-6">{txn.fraudScore}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className={RISK_COLORS[txn.riskLevel] || 'risk-badge-low'}>{(txn.riskLevel||'low').toUpperCase()}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                        txn.status==='flagged' ? 'bg-red-500/15 text-red-400' :
                        txn.status==='completed' ? 'bg-green-500/15 text-green-400' :
                        txn.status==='pending' ? 'bg-amber-500/15 text-amber-400' :
                        'bg-zinc-700/50 text-zinc-400'
                      }`}>{txn.status}</span>
                    </td>
                    <td className="px-4 py-3 text-zinc-500 text-xs whitespace-nowrap">
                      {txn.createdAt ? new Date(txn.createdAt).toLocaleString() : '—'}
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between px-4 py-3 border-t border-white/[0.06]">
            <p className="text-zinc-500 text-xs">Page {page} of {totalPages}</p>
            <div className="flex items-center gap-2">
              <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
                className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors">
                <ChevronLeft size={14} />
              </button>
              <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}
                className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors">
                <ChevronRight size={14} />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

const MOCK_TXNS = Array.from({ length: 15 }, (_, i) => ({
  _id: i, transactionId: `TXN-${1000 + i}`, userId: `USER-${Math.floor(Math.random()*500)}`,
  amount: Math.floor(Math.random()*12000+100),
  location: { city: ['New York','London','Tokyo','Dubai','Paris','Berlin','Sydney'][i%7], country: ['US','UK','JP','AE','FR','DE','AU'][i%7] },
  device: { os: ['Windows','macOS','iOS','Android'][i%4] },
  fraudScore: Math.floor(Math.random()*100),
  riskLevel: ['low','medium','high','critical','low','medium','low'][i%7],
  status: ['completed','flagged','completed','pending','completed'][i%5],
  createdAt: new Date(Date.now() - i * 3600000).toISOString(),
}));

export default Transactions;
