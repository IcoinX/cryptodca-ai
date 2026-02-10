'use client';

import { motion } from 'framer-motion';
import { formatCurrency, formatPercentage, formatAddress } from '../lib/utils';
import type { TokenBalance } from '../types';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface TokenListProps {
  tokens: TokenBalance[];
}

export function TokenList({ tokens }: TokenListProps) {
  if (tokens.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        <p>No tokens found in your portfolio</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {tokens.map((token, index) => (
        <motion.div
          key={token.address}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.05 }}
          className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
        >
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center text-white font-bold text-sm">
              {token.symbol.slice(0, 2)}
            </div>
            <div>
              <p className="font-semibold text-gray-900">{token.symbol}</p>
              <p className="text-sm text-gray-500">{formatAddress(token.address)}</p>
            </div>
          </div>

          <div className="text-right">
            <p className="font-semibold text-gray-900">{formatCurrency(token.value)}</p>
            <div className={`flex items-center gap-1 text-sm ${token.change24h >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {token.change24h >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
              <span>{formatPercentage(token.change24h)}</span>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
