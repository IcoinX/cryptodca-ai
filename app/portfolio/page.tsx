'use client';

import { useAccount } from 'wagmi';
import { motion } from 'framer-motion';
import { Navbar } from '../components/Navbar';
import { Web3Provider } from '../components/Web3Provider';
import { Card } from '../components/Card';
import { PortfolioChart } from '../components/PortfolioChart';
import { TokenList } from '../components/TokenList';
import { StatsGrid } from '../components/Stats';
import { formatCurrency } from '../lib/utils';
import type { TokenBalance, PortfolioHistory, Transaction } from '../types';
import { Clock, CheckCircle, XCircle } from 'lucide-react';

function PortfolioPage() {
  const { isConnected } = useAccount();

  const tokens: TokenBalance[] = [
    { symbol: 'ETH', address: '0x...', balance: '0.5', value: 1250, price: 2500, change24h: 2.5 },
    { symbol: 'USDC', address: '0x...', balance: '500', value: 500, price: 1, change24h: 0 },
    { symbol: 'cbETH', address: '0x...', balance: '0.1', value: 260, price: 2600, change24h: 1.8 },
    { symbol: 'DAI', address: '0x...', balance: '200', value: 200, price: 1, change24h: -0.1 },
  ];

  const portfolioHistory: PortfolioHistory[] = [
    { date: 'Jan 1', value: 1000, invested: 1000 },
    { date: 'Jan 8', value: 1050, invested: 1100 },
    { date: 'Jan 15', value: 980, invested: 1200 },
    { date: 'Jan 22', value: 1100, invested: 1300 },
    { date: 'Jan 29', value: 1150, invested: 1400 },
    { date: 'Feb 5', value: 1200, invested: 1500 },
    { date: 'Feb 10', value: 1250, invested: 1600 },
  ];

  const transactions: Transaction[] = [
    {
      id: '1',
      strategyId: '1',
      type: 'buy',
      fromToken: 'USDC',
      toToken: 'ETH',
      fromAmount: '100',
      toAmount: '0.04',
      price: 2500,
      timestamp: new Date('2026-02-10'),
      status: 'completed',
      txHash: '0xabc123...',
    },
    {
      id: '2',
      strategyId: '1',
      type: 'buy',
      fromToken: 'USDC',
      toToken: 'ETH',
      fromAmount: '100',
      toAmount: '0.042',
      price: 2380,
      timestamp: new Date('2026-02-03'),
      status: 'completed',
      txHash: '0xdef456...',
    },
    {
      id: '3',
      strategyId: '2',
      type: 'buy',
      fromToken: 'USDC',
      toToken: 'cbETH',
      fromAmount: '50',
      toAmount: '0.02',
      price: 2500,
      timestamp: new Date('2026-02-09'),
      status: 'pending',
    },
  ];

  const totalValue = tokens.reduce((acc, t) => acc + t.value, 0);
  const totalInvested = 1600;
  const totalProfit = totalValue - totalInvested;
  const activeStrategies = 2;

  if (!isConnected) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 flex items-center justify-center">
        <p className="text-gray-600">Please connect your wallet to view your portfolio</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <Navbar />
      
      <main className="pt-20 pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Portfolio</h1>
            <p className="text-gray-500 mt-1">Track your assets and performance</p>
          </div>

          <StatsGrid
            totalValue={totalValue}
            totalInvested={totalInvested}
            activeStrategies={activeStrategies}
            totalProfit={totalProfit}
          />

          <div className="grid lg:grid-cols-3 gap-6 mt-8">
            <div className="lg:col-span-2">
              <Card title="Portfolio Value" subtitle="Performance over time">
                <PortfolioChart data={portfolioHistory} />
              </Card>
            </div>

            <div>
              <Card title="Asset Allocation" subtitle="Current token distribution">
                <div className="space-y-4">
                  {tokens.map((token) => {
                    const percentage = (token.value / totalValue) * 100;
                    return (
                      <div key={token.symbol}>
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-medium text-gray-900">{token.symbol}</span>
                          <span className="text-sm text-gray-500">{percentage.toFixed(1)}%</span>
                        </div>
                        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${percentage}%` }}
                            transition={{ duration: 0.5 }}
                            className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full"
                          />
                        </div>
                        <p className="text-sm text-gray-500 mt-1">{formatCurrency(token.value)}</p>
                      </div>
                    );
                  })}
                </div>
              </Card>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-6 mt-8">
            <Card title="Your Assets" subtitle="Token balances and values">
              <TokenList tokens={tokens} />
            </Card>

            <Card title="Recent Transactions" subtitle="Latest DCA executions">
              <div className="space-y-3">
                {transactions.map((tx, index) => (
                  <motion.div
                    key={tx.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-xl"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                        tx.status === 'completed' ? 'bg-green-100' : 
                        tx.status === 'pending' ? 'bg-amber-100' : 'bg-red-100'
                      }`}>
                        {tx.status === 'completed' ? (
                          <CheckCircle className="w-5 h-5 text-green-600" />
                        ) : tx.status === 'pending' ? (
                          <Clock className="w-5 h-5 text-amber-600" />
                        ) : (
                          <XCircle className="w-5 h-5 text-red-600" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">
                          Bought {parseFloat(tx.toAmount).toFixed(4)} {tx.toToken}
                        </p>
                        <p className="text-sm text-gray-500">
                          {tx.fromAmount} {tx.fromToken} • {tx.timestamp.toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-gray-900">${parseFloat(tx.fromAmount).toFixed(2)}</p>
                      <p className="text-sm text-gray-500">@${tx.price}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}

export default function Portfolio() {
  return (
    <Web3Provider>
      <PortfolioPage />
    </Web3Provider>
  );
}
