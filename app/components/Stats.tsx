'use client';

import { motion } from 'framer-motion';
import { formatCurrency, formatPercentage } from '../lib/utils';
import { TrendingUp, TrendingDown, Wallet, Activity, Target } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  change?: number;
  icon: 'wallet' | 'activity' | 'target';
  prefix?: string;
  suffix?: string;
}

const icons = {
  wallet: Wallet,
  activity: Activity,
  target: Target,
};

export function StatCard({ title, value, change, icon, prefix = '', suffix = '' }: StatCardProps) {
  const Icon = icons[icon];
  const isPositive = change && change >= 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl border border-gray-200 p-6"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-500 mb-1">{title}</p>
          <p className="text-2xl font-bold text-gray-900">
            {prefix}{value}{suffix}
          </p>
          {change !== undefined && (
            <div className={`flex items-center gap-1 mt-2 text-sm ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
              {isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
              <span>{formatPercentage(change)}</span>
            </div>
          )}
        </div>
        <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-xl flex items-center justify-center">
          <Icon className="w-6 h-6 text-blue-600" />
        </div>
      </div>
    </motion.div>
  );
}

interface StatsGridProps {
  totalValue: number;
  totalInvested: number;
  activeStrategies: number;
  totalProfit: number;
}

export function StatsGrid({ totalValue, totalInvested, activeStrategies, totalProfit }: StatsGridProps) {
  const profitPercentage = totalInvested > 0 ? (totalProfit / totalInvested) * 100 : 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard
        title="Total Portfolio Value"
        value={formatCurrency(totalValue).replace('$', '')}
        prefix="$"
        change={profitPercentage}
        icon="wallet"
      />
      <StatCard
        title="Total Invested"
        value={formatCurrency(totalInvested).replace('$', '')}
        prefix="$"
        icon="activity"
      />
      <StatCard
        title="Active Strategies"
        value={activeStrategies}
        icon="target"
      />
      <StatCard
        title="Total Profit/Loss"
        value={formatCurrency(totalProfit).replace('$', '')}
        prefix="$"
        change={profitPercentage}
        icon="wallet"
      />
    </div>
  );
}
