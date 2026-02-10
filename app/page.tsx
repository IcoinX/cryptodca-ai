'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Web3Provider, useAccount } from './components/Web3Provider';
import { StatsGrid } from './components/Stats';
import { Card } from './components/Card';
import { PortfolioChart } from './components/PortfolioChart';
import { StrategyForm } from './components/StrategyForm';
import { StrategyCard } from './components/StrategyCard';
import { SubscriptionModal } from './components/SubscriptionModal';
import { TokenList } from './components/TokenList';
import { Plus, Sparkles, Wallet } from 'lucide-react';
import type { DCAStrategy, TokenBalance, PortfolioHistory } from './types';

function Dashboard() {
  const { isConnected, address } = useAccount();
  const [showSubscription, setShowSubscription] = useState(false);
  const [showStrategyForm, setShowStrategyForm] = useState(false);
  const [hasSubscription, setHasSubscription] = useState(false);

  // Mock data - would come from API/smart contracts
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
  ]);

  const portfolioHistory: PortfolioHistory[] = [
    { date: 'Jan 1', value: 1000, invested: 1000 },
    { date: 'Jan 8', value: 1050, invested: 1100 },
    { date: 'Jan 15', value: 980, invested: 1200 },
    { date: 'Jan 22', value: 1100, invested: 1300 },
    { date: 'Jan 29', value: 1150, invested: 1400 },
    { date: 'Feb 5', value: 1200, invested: 1500 },
    { date: 'Feb 10', value: 1250, invested: 1600 },
  ];

  const tokens: TokenBalance[] = [
    { symbol: 'ETH', address: '0x...', balance: '0.5', value: 1250, price: 2500, change24h: 2.5 },
    { symbol: 'USDC', address: '0x...', balance: '500', value: 500, price: 1, change24h: 0 },
  ];

  const totalValue = tokens.reduce((acc, t) => acc + t.value, 0);
  const totalInvested = 1600;
  const activeStrategies = strategies.filter((s) => s.isActive).length;
  const totalProfit = totalValue - totalInvested;

  const handleCreateStrategy = (strategy: any) => {
    if (!hasSubscription && strategies.length >= 1) {
      setShowSubscription(true);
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
    setShowStrategyForm(false);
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
    // In production, this would integrate with Stripe
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setHasSubscription(true);
    setShowSubscription(false);
  };

  if (!isConnected) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl">
            <Sparkles className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">CryptoDCA AI</h1>
          <p className="text-gray-600 mb-8 max-w-md mx-auto">
            Automate your crypto investments with dollar-cost averaging on Base network. 
            Set it and forget it.
          </p>
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
            <p className="text-gray-700 mb-4">Connect your wallet to get started</p>
            <button className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors mx-auto">
              <Wallet className="w-5 h-5" />
              Connect MetaMask
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <Navbar />
      
      <main className="pt-20 pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
              <p className="text-gray-500 mt-1">Track your investments and strategies</p>
            </div>
            {!hasSubscription && (
              <button
                onClick={() => setShowSubscription(true)}
                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-xl font-medium hover:from-amber-600 hover:to-orange-600 transition-all shadow-lg"
              >
                <Sparkles className="w-4 h-4" />
                Upgrade to Pro
              </button>
            )}
          </div>

          <StatsGrid
            totalValue={totalValue}
            totalInvested={totalInvested}
            activeStrategies={activeStrategies}
            totalProfit={totalProfit}
          />

          <div className="grid lg:grid-cols-3 gap-6 mt-8">
            <div className="lg:col-span-2">
              <Card title="Portfolio Performance" subtitle="Track your investment growth over time">
                <PortfolioChart data={portfolioHistory} />
              </Card>
            </div>

            <div>
              <Card title="Your Assets" subtitle="Current token balances">
                <TokenList tokens={tokens} />
              </Card>
            </div>
          </div>

          <div className="mt-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Active Strategies</h2>
              <button
                onClick={() => setShowStrategyForm(!showStrategyForm)}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors"
              >
                <Plus className="w-4 h-4" />
                New Strategy
              </button>
            </div>

            {showStrategyForm && (
              <div className="mb-6">
                <StrategyForm onSubmit={handleCreateStrategy} />
              </div>
            )}

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {strategies.map((strategy) => (
                <StrategyCard
                  key={strategy.id}
                  strategy={strategy}
                  onToggle={handleToggleStrategy}
                  onDelete={handleDeleteStrategy}
                />
              ))}
            </div>

            {strategies.length === 0 && (
              <div className="text-center py-12 bg-white rounded-2xl border border-gray-200">
                <p className="text-gray-500">No active strategies. Create your first DCA strategy!</p>
              </div>
            )}
          </div>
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

export default function Home() {
  return (
    <Web3Provider>
      <Dashboard />
    </Web3Provider>
  );
}
