'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card } from './Card';
import { SUPPORTED_TOKENS, FREQUENCY_OPTIONS, formatCurrency } from '../lib/utils';
import { ArrowRight, Calendar, Clock, Wallet } from 'lucide-react';

interface StrategyFormProps {
  onSubmit: (strategy: {
    fromToken: string;
    toToken: string;
    amount: string;
    frequency: string;
    startDate: string;
  }) => void;
}

export function StrategyForm({ onSubmit }: StrategyFormProps) {
  const [fromToken, setFromToken] = useState('');
  const [toToken, setToToken] = useState('');
  const [amount, setAmount] = useState('');
  const [frequency, setFrequency] = useState('weekly');
  const [startDate, setStartDate] = useState(new Date().toISOString().split('T')[0]);
  const [step, setStep] = useState(1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ fromToken, toToken, amount, frequency, startDate });
  };

  const fromTokenInfo = SUPPORTED_TOKENS.find((t) => t.symbol === fromToken);
  const toTokenInfo = SUPPORTED_TOKENS.find((t) => t.symbol === toToken);

  return (
    <Card title="Create DCA Strategy" subtitle="Set up automated recurring purchases">
      <form onSubmit={handleSubmit} className="space-y-6">
        {step === 1 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <div className="flex items-center gap-2">
                  <Wallet className="w-4 h-4" />
                  From Token
                </div>
              </label>
              <div className="grid grid-cols-3 gap-3">
                {SUPPORTED_TOKENS.filter((t) => ['USDC', 'USDbC', 'DAI'].includes(t.symbol)).map((token) => (
                  <button
                    key={token.symbol}
                    type="button"
                    onClick={() => setFromToken(token.symbol)}
                    className={`p-3 rounded-xl border-2 text-sm font-medium transition-all ${
                      fromToken === token.symbol
                        ? 'border-blue-500 bg-blue-50 text-blue-700'
                        : 'border-gray-200 hover:border-gray-300 text-gray-700'
                    }`}
                  >
                    {token.symbol}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <div className="flex items-center gap-2">
                  <ArrowRight className="w-4 h-4" />
                  To Token (What you want to buy)
                </div>
              </label>
              <div className="grid grid-cols-3 gap-3">
                {SUPPORTED_TOKENS.filter((t) => ['ETH', 'WETH', 'cbETH'].includes(t.symbol)).map((token) => (
                  <button
                    key={token.symbol}
                    type="button"
                    onClick={() => setToToken(token.symbol)}
                    className={`p-3 rounded-xl border-2 text-sm font-medium transition-all ${
                      toToken === token.symbol
                        ? 'border-blue-500 bg-blue-50 text-blue-700'
                        : 'border-gray-200 hover:border-gray-300 text-gray-700'
                    }`}
                  >
                    {token.symbol}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setStep(2)}
              disabled={!fromToken || !toToken}
              className="w-full py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
            >
              Continue
            </button>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Investment Amount
              </label>
              <div className="relative">
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="100"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500">
                  {fromTokenInfo?.symbol}
                </span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  Frequency
                </div>
              </label>
              <div className="space-y-2">
                {FREQUENCY_OPTIONS.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setFrequency(option.value)}
                    className={`w-full p-3 rounded-xl border-2 text-left transition-all ${
                      frequency === option.value
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="font-medium text-gray-900">{option.label}</div>
                    <div className="text-sm text-gray-500">{option.description}</div>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  Start Date
                </div>
              </label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              />
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="flex-1 py-3 border border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-colors"
              >
                Back
              </button>
              <button
                type="submit"
                disabled={!amount}
                className="flex-1 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
              >
                Create Strategy
              </button>
            </div>
          </motion.div>
        )}
      </form>
    </Card>
  );
}
