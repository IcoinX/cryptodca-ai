'use client';

import { useAccount } from 'wagmi';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Navbar } from '../components/Navbar';
import { Web3Provider } from '../components/Web3Provider';
import { Card } from '../components/Card';
import { StrategyForm } from '../components/StrategyForm';
import { StrategyCard } from '../components/StrategyCard';
import { SubscriptionModal } from '../components/SubscriptionModal';
import { Plus, Filter } from 'lucide-react';
import type { DCAStrategy } from '../types';

function StrategiesPage() {
  const { isConnected, address } = useAccount();
  const [showForm, setShowForm] = useState(false);
  const [showSubscription, setShowSubscription] = useState(false);
  const [hasSubscription, setHasSubscription] = useState(false);
  const [filter, setFilter] = useState<'all' | 'active' | 'paused'>('all');

  const [strategies, setStrategies] = useState<DCAStrategy[]>([
    {
      id: '1',
      userAddress: '0x1234...5678',
      fromToken: 'USDC',
      toToken: 'ETH',
      amount: '100',
      frequency: 'weekly',
      startDate: new Date('2026-01-01'),
      isActive: true,
      totalInvested: '800',
      totalBought: '0.25',
      nextExecution: new Date('2026-02-15'),
    },
    {
      id: '2',
      userAddress: '0x1234...5678',
      fromToken: 'USDC',
      toToken: 'cbETH',
      amount: '50',
      frequency: 'daily',
      startDate: new Date('2026-02-01'),
      isActive: false,
      totalInvested: '200',
      totalBought: '0.08',
      nextExecution: new Date('2026-02-11'),
    },
  ]);

  const filteredStrategies = strategies.filter((s) => {
    if (filter === 'active') return s.isActive;
    if (filter === 'paused') return !s.isActive;
    return true;
  });

  const handleCreateStrategy = (strategy: any) => {
    if (!hasSubscription && strategies.length >= 1) {
      setShowSubscription(true);
      setShowForm(false);
      return;
    }

    const newStrategy: DCAStrategy = {
      id: Math.random().toString(36).substr(2, 9),
      userAddress: address || '',
      ...strategy,
      amount: strategy.amount.toString(),
      startDate: new Date(strategy.startDate),
      isActive: true,
      totalInvested: '0',
      totalBought: '0',
      nextExecution: new Date(strategy.startDate),
    };
    setStrategies([...strategies, newStrategy]);
    setShowForm(false);
  };

  const handleToggleStrategy = (id: string) => {
    setStrategies(strategies.map((s) =>
      s.id === id ? { ...s, isActive: !s.isActive } : s
    ));
  };

  const handleDeleteStrategy = (id: string) => {
    setStrategies(strategies.filter((s) => s.id !== id));
  };

  const handleSubscribe = async () => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setHasSubscription(true);
    setShowSubscription(false);
  };

  const totalInvested = strategies.reduce((acc, s) => acc + parseFloat(s.totalInvested), 0);
  const activeCount = strategies.filter((s) => s.isActive).length;

  if (!isConnected) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 flex items-center justify-center">
        <p className="text-gray-600">Please connect your wallet to view strategies</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <Navbar />
      
      <main className="pt-20 pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">DCA Strategies</h1>
              <p className="text-gray-500 mt-1">Manage your automated investment plans</p>
            </div>
            <button
              onClick={() => setShowForm(true)}
              className="flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors"
            >
              <Plus className="w-4 h-4" />
              New Strategy
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-4 mb-8">
            <Card className="bg-gradient-to-br from-blue-500 to-indigo-600 text-white border-none">
              <div className="text-3xl font-bold">{strategies.length}</div>
              <div className="text-blue-100">Total Strategies</div>
            </Card>
            <Card>
              <div className="text-3xl font-bold text-gray-900">{activeCount}</div>
              <div className="text-gray-500">Active</div>
            </Card>
            <Card>
              <div className="text-3xl font-bold text-gray-900">${totalInvested.toLocaleString()}</div>
              <div className="text-gray-500">Total Invested</div>
            </Card>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="flex items-center gap-2 bg-white rounded-xl border border-gray-200 p-1">
              {(['all', 'active', 'paused'] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-colors ${
                    filter === f
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          {showForm && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8"
            >
              <StrategyForm onSubmit={handleCreateStrategy} />
            </motion.div>
          )}

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredStrategies.map((strategy) => (
              <StrategyCard
                key={strategy.id}
                strategy={strategy}
                onToggle={handleToggleStrategy}
                onDelete={handleDeleteStrategy}
              />
            ))}
          </div>

          {filteredStrategies.length === 0 && (
            <div className="text-center py-16 bg-white rounded-2xl border border-gray-200">
              <p className="text-gray-500 mb-4">No strategies found</p>
              <button
                onClick={() => setShowForm(true)}
                className="text-blue-600 hover:underline"
              >
                Create your first strategy
              </button>
            </div>
          )}
        </div>
      </main>

      <SubscriptionModal
        isOpen={showSubscription}
        onClose={() => setShowSubscription(false)}
        onSubscribe={handleSubscribe}
      />
    </div>
  );
}

export default function Strategies() {
  return (
    <Web3Provider>
      <StrategiesPage />
    </Web3Provider>
  );
}
