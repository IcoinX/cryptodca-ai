'use client';

import { motion } from 'framer-motion';
import { formatCurrency, formatPercentage, formatAddress } from '../lib/utils';
import { TrendingUp, TrendingDown, Clock, Play, Pause, Trash2 } from 'lucide-react';
import type { DCAStrategy } from '../types';

interface StrategyCardProps {
  strategy: DCAStrategy;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export function StrategyCard({ strategy, onToggle, onDelete }: StrategyCardProps) {
  const isProfitable = parseFloat(strategy.totalBought) > parseFloat(strategy.totalInvested);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white rounded-2xl border border-gray-200 p-6 hover:shadow-lg transition-shadow"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
            strategy.isActive ? 'bg-green-100' : 'bg-gray-100'
          }`}>
            {isProfitable ? (
              <TrendingUp className="w-5 h-5 text-green-600" />
            ) : (
              <TrendingDown className="w-5 h-5 text-red-600" />
            )}
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">
              {strategy.fromToken} → {strategy.toToken}
            </h3>
            <p className="text-sm text-gray-500">
              {strategy.frequency.charAt(0).toUpperCase() + strategy.frequency.slice(1)} • {formatCurrency(parseFloat(strategy.amount))}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => onToggle(strategy.id)}
            className={`p-2 rounded-lg transition-colors ${
              strategy.isActive
                ? 'bg-amber-100 text-amber-600 hover:bg-amber-200'
                : 'bg-green-100 text-green-600 hover:bg-green-200'
            }`}
          >
            {strategy.isActive ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>
          <button
            onClick={() => onDelete(strategy.id)}
            className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 py-4 border-y border-gray-100">
        <div>
          <p className="text-xs text-gray-500 uppercase">Invested</p>
          <p className="font-semibold text-gray-900">{formatCurrency(parseFloat(strategy.totalInvested))}</p>
        </div>
        <div>
          <p className="text-xs text-gray-500 uppercase">Bought</p>
          <p className="font-semibold text-gray-900">{parseFloat(strategy.totalBought).toFixed(4)} {strategy.toToken}</p>
        </div>
        <div>
          <p className="text-xs text-gray-500 uppercase">Avg Price</p>
          <p className="font-semibold text-gray-900">
            {formatCurrency(parseFloat(strategy.totalInvested) / parseFloat(strategy.totalBought || '1'))}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between mt-4 text-sm">
        <div className="flex items-center gap-2 text-gray-500">
          <Clock className="w-4 h-4" />
          <span>Next: {new Date(strategy.nextExecution).toLocaleDateString()}</span>
        </div>
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
          strategy.isActive
            ? 'bg-green-100 text-green-700'
            : 'bg-gray-100 text-gray-700'
        }`}>
          {strategy.isActive ? 'Active' : 'Paused'}
        </span>
      </div>
    </motion.div>
  );
}
