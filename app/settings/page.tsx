'use client';

import { useAccount } from 'wagmi';
import { useState } from 'react';
import { Navbar } from '../components/Navbar';
import { Web3Provider } from '../components/Web3Provider';
import { Card } from '../components/Card';
import { SubscriptionModal } from '../components/SubscriptionModal';
import { 
  Shield, 
  Bell, 
  Sparkles,
  Wallet
} from 'lucide-react';
import { formatAddress } from '../lib/utils';

function SettingsPage() {
  const { isConnected, address } = useAccount();
  const [showSubscription, setShowSubscription] = useState(false);
  const [hasSubscription, setHasSubscription] = useState(false);

  const [settings, setSettings] = useState({
    email: 'user@example.com',
    notifications: true,
    autoExecute: true,
    slippage: '0.5',
    gasPreference: 'standard',
  });

  const handleSubscribe = async () => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setHasSubscription(true);
    setShowSubscription(false);
  };

  if (!isConnected) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 flex items-center justify-center">
        <p className="text-gray-600">Please connect your wallet to access settings</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <Navbar />
      
      <main className="pt-20 pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
            <p className="text-gray-500 mt-1">Manage your account and preferences</p>
          </div>

          <div className="space-y-6">
            {/* Account Section */}
            <Card title="Account" subtitle="Your wallet and subscription">
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                      <Wallet className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Connected Wallet</p>
                      <p className="font-medium text-gray-900">{formatAddress(address || '')}</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl border border-amber-200">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center">
                      <Sparkles className="w-5 h-5 text-amber-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Subscription</p>
                      <p className="font-medium text-gray-900">
                        {hasSubscription ? 'Pro Plan' : 'Free Plan'}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowSubscription(true)}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                      hasSubscription
                        ? 'bg-green-100 text-green-700'
                        : 'bg-amber-500 text-white hover:bg-amber-600'
                    }`}
                  >
                    {hasSubscription ? 'Active' : 'Upgrade'}
                  </button>
                </div>

                {hasSubscription && (
                  <div className="p-4 bg-gray-50 rounded-xl">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-600">Next billing date</span>
                      <span className="font-medium text-gray-900">March 10, 2026</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Amount</span>
                      <span className="font-medium text-gray-900">$19.00/month</span>
                    </div>
                  </div>
                )}
              </div>
            </Card>

            {/* Trading Settings */}
            <Card title="Trading Settings" subtitle="Configure your DCA preferences">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Default Slippage Tolerance
                  </label>
                  <div className="flex items-center gap-4">
                    {['0.5', '1.0', '2.0'].map((value) => (
                      <button
                        key={value}
                        onClick={() => setSettings({ ...settings, slippage: value })}
                        className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                          settings.slippage === value
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        {value}%
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Gas Price Preference
                  </label>
                  <select
                    value={settings.gasPreference}
                    onChange={(e) => setSettings({ ...settings, gasPreference: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                  >
                    <option value="slow">Slow (Cheaper)</option>
                    <option value="standard">Standard</option>
                    <option value="fast">Fast (More Expensive)</option>
                  </select>
                </div>

                <label className="flex items-center justify-between p-4 bg-gray-50 rounded-xl cursor-pointer">
                  <div>
                    <p className="font-medium text-gray-900">Auto-Execute Trades</p>
                    <p className="text-sm text-gray-500">Automatically execute DCA trades when scheduled</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={settings.autoExecute}
                    onChange={(e) => setSettings({ ...settings, autoExecute: e.target.checked })}
                    className="w-5 h-5 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                  />
                </label>
              </div>
            </Card>

            {/* Notification Settings */}
            <Card title="Notifications" subtitle="Manage your alert preferences">
              <div className="space-y-4">
                <label className="flex items-center justify-between p-4 bg-gray-50 rounded-xl cursor-pointer">
                  <div>
                    <p className="font-medium text-gray-900">Email Notifications</p>
                    <p className="text-sm text-gray-500">Receive updates via email</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={settings.notifications}
                    onChange={(e) => setSettings({ ...settings, notifications: e.target.checked })}
                    className="w-5 h-5 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                  />
                </label>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={settings.email}
                    onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                    placeholder="your@email.com"
                  />
                </div>
              </div>
            </Card>

            {/* Danger Zone */}
            <Card className="border-red-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center">
                  <Shield className="w-5 h-5 text-red-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Danger Zone</h3>
                  <p className="text-sm text-gray-500">Irreversible actions</p>
                </div>
              </div>
              
              <div className="space-y-3">
                <button className="w-full p-4 border border-red-200 rounded-xl text-left hover:bg-red-50 transition-colors">
                  <p className="font-medium text-red-600">Pause All Strategies</p>
                  <p className="text-sm text-gray-500">Temporarily stop all DCA executions</p>
                </button>
              </div>
            </Card>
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

export default function Settings() {
  return (
    <Web3Provider>
      <SettingsPage />
    </Web3Provider>
  );
}
