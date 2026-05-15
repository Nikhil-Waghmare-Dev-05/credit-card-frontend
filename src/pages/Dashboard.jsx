import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  TrendingUp, TrendingDown, AlertTriangle, ShieldCheck,
  CreditCard, Activity, ArrowUpRight, ArrowDownRight, RefreshCw
} from 'lucide-react';
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell
} from 'recharts';
import Header from '../components/Header';
import API from '../services/api';

const StatCard = ({ title, value, change, icon: Icon, color, prefix = '' }) => {
  const isPositive = change >= 0;
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="stat-card"
    >
      <div className="flex items-start justify-between mb-4">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${color}`}>
          <Icon size={20} className="text-white" />
        </div>
        <span className={`flex items-center gap-1 text-xs font-medium ${isPositive ? 'text-brand-green' : 'text-brand-red'}`}>
          {isPositive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
          {Math.abs(change)}%
        </span>
      </div>
      <p className="text-zinc-400 text-sm">{title}</p>
      <p className="text-white text-2xl font-bold mt-1">{prefix}{typeof value === 'number' ? value.toLocaleString() : value}</p>
    </motion.div>
  );
};

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload?.length) {
    return (
      <div className="glass-card px-4 py-3 text-sm shadow-xl">
        <p className="text-zinc-400 mb-1">{label}</p>
        {payload.map((p, i) => (
          <p key={i} style={{ color: p.color }} className="font-semibold">{p.name}: {p.value}</p>
        ))}
      </div>
    );
  }
  return null;
};

const PIE_COLORS = ['#22c55e', '#eab308', '#f97316', '#ef4444'];

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [trends, setTrends] = useState([]);
  const [recentTxns, setRecentTxns] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [statsRes, trendsRes, txnsRes] = await Promise.all([
        API.get('/analytics/stats'),
        API.get('/analytics/trends'),
        API.get('/transactions?limit=5&sort=-createdAt'),
      ]);
      setStats(statsRes.data.data || statsRes.data);
      setTrends(trendsRes.data.data || trendsRes.data || []);
      setRecentTxns(txnsRes.data.data || txnsRes.data || []);
    } catch (err) {
      console.error('Dashboard fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const riskDistribution = [
    { name: 'Low', value: stats?.riskDistribution?.low || 60 },
    { name: 'Medium', value: stats?.riskDistribution?.medium || 20 },
    { name: 'High', value: stats?.riskDistribution?.high || 12 },
    { name: 'Critical', value: stats?.riskDistribution?.critical || 8 },
  ];

  const statCards = [
    { title: 'Total Transactions', value: stats?.totalTransactions || 0, change: 12.5, icon: CreditCard, color: 'bg-brand-blue', prefix: '' },
    { title: 'Fraud Detected', value: stats?.fraudDetected || 0, change: -3.2, icon: AlertTriangle, color: 'bg-brand-red', prefix: '' },
    { title: 'Amount Processed', value: stats?.totalAmount || 0, change: 8.1, icon: TrendingUp, color: 'bg-brand-cyan', prefix: '$' },
    { title: 'Active Alerts', value: stats?.activeAlerts || 0, change: 5.4, icon: Activity, color: 'bg-brand-purple', prefix: '' },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Header title="Dashboard" subtitle="Real-time fraud monitoring overview" />
      <div className="flex-1 p-6 space-y-6">

        {/* Refresh */}
        <div className="flex justify-end">
          <button onClick={fetchData} className="flex items-center gap-2 text-zinc-400 hover:text-white text-sm transition-colors">
            <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
            Refresh
          </button>
        </div>

        {/* Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {statCards.map((card, i) => (
            <motion.div key={card.title} transition={{ delay: i * 0.05 }}>
              <StatCard {...card} />
            </motion.div>
          ))}
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
          {/* Area Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-card p-5 xl:col-span-2"
          >
            <h3 className="text-white font-semibold text-sm mb-4">Transaction Volume & Fraud Trends</h3>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={trends.length ? trends : MOCK_TRENDS}>
                <defs>
                  <linearGradient id="colorTxn" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorFraud" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="hour" tick={{ fill: '#52525b', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#52525b', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="transactions" name="Transactions" stroke="#3b82f6" fill="url(#colorTxn)" strokeWidth={2} dot={false} />
                <Area type="monotone" dataKey="fraud" name="Fraud" stroke="#ef4444" fill="url(#colorFraud)" strokeWidth={2} dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Pie Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="glass-card p-5"
          >
            <h3 className="text-white font-semibold text-sm mb-4">Risk Distribution</h3>
            <ResponsiveContainer width="100%" height={160}>
              <PieChart>
                <Pie data={riskDistribution} cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={3} dataKey="value">
                  {riskDistribution.map((_, i) => <Cell key={i} fill={PIE_COLORS[i]} />)}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-2 gap-2 mt-2">
              {riskDistribution.map((item, i) => (
                <div key={item.name} className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: PIE_COLORS[i] }} />
                  <span className="text-zinc-400 text-xs">{item.name}: <span className="text-white font-medium">{item.value}%</span></span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Recent Transactions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card p-5"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-semibold text-sm">Recent Transactions</h3>
            <a href="/transactions" className="text-brand-blue text-xs hover:underline">View all →</a>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-zinc-500 text-xs border-b border-white/5">
                  <th className="text-left pb-3 font-medium">Transaction ID</th>
                  <th className="text-left pb-3 font-medium">Amount</th>
                  <th className="text-left pb-3 font-medium">Location</th>
                  <th className="text-left pb-3 font-medium">Risk Score</th>
                  <th className="text-left pb-3 font-medium">Risk Level</th>
                  <th className="text-left pb-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {(recentTxns.length ? recentTxns : MOCK_TXNS).map((txn, i) => (
                  <tr key={txn._id || i} className="border-b border-white/[0.03] hover:bg-white/[0.02] transition-colors">
                    <td className="py-3 font-mono text-zinc-300 text-xs">{txn.transactionId || `TXN-${1000 + i}`}</td>
                    <td className="py-3 text-white font-semibold">${(txn.amount || 0).toLocaleString()}</td>
                    <td className="py-3 text-zinc-400">{txn.location?.city || 'New York'}, {txn.location?.country || 'US'}</td>
                    <td className="py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-1.5 bg-dark-700 rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all"
                            style={{
                              width: `${txn.fraudScore || 20}%`,
                              background: txn.fraudScore > 75 ? '#ef4444' : txn.fraudScore > 50 ? '#f97316' : txn.fraudScore > 25 ? '#eab308' : '#22c55e'
                            }}
                          />
                        </div>
                        <span className="text-zinc-400 text-xs">{txn.fraudScore || 20}</span>
                      </div>
                    </td>
                    <td className="py-3">
                      <span className={`risk-badge-${txn.riskLevel || 'low'}`}>
                        {(txn.riskLevel || 'low').toUpperCase()}
                      </span>
                    </td>
                    <td className="py-3">
                      <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                        txn.status === 'flagged' ? 'bg-red-500/15 text-red-400' :
                        txn.status === 'completed' ? 'bg-green-500/15 text-green-400' :
                        'bg-zinc-700/50 text-zinc-400'
                      }`}>
                        {txn.status || 'completed'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

const MOCK_TRENDS = Array.from({ length: 12 }, (_, i) => ({
  hour: `${i * 2}:00`, transactions: Math.floor(Math.random() * 80 + 20), fraud: Math.floor(Math.random() * 15 + 2)
}));

const MOCK_TXNS = Array.from({ length: 5 }, (_, i) => ({
  transactionId: `TXN-${1000 + i}`,
  amount: Math.floor(Math.random() * 10000 + 500),
  location: { city: ['New York', 'London', 'Tokyo', 'Dubai', 'Paris'][i], country: ['US', 'UK', 'JP', 'AE', 'FR'][i] },
  fraudScore: Math.floor(Math.random() * 100),
  riskLevel: ['low', 'medium', 'high', 'critical', 'low'][i],
  status: ['completed', 'flagged', 'completed', 'pending', 'completed'][i],
}));

export default Dashboard;
