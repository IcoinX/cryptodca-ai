'use client';

import { useAccount } from 'wagmi';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Navbar } from '../components/Navbar';
import { Web3Provider } from '../components/Web3Provider';
import { Card } from '../components/Card';
import { Bell, Mail, Check, Trash2, ExternalLink } from 'lucide-react';

interface Notification {
  id: string;
  type: 'trade' | 'alert' | 'subscription';
  title: string;
  message: string;
  read: boolean;
  createdAt: Date;
  link?: string;
}

function NotificationsPage() {
  const { isConnected } = useAccount();
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      type: 'trade',
      title: 'DCA Executed',
      message: 'Successfully bought 0.04 ETH for 100 USDC',
      read: false,
      createdAt: new Date('2026-02-10T08:30:00'),
      link: 'https://basescan.org/tx/0xabc...',
    },
    {
      id: '2',
      type: 'alert',
      title: 'Price Alert',
      message: 'ETH price increased by 5% in the last 24 hours',
      read: false,
      createdAt: new Date('2026-02-10T06:15:00'),
    },
    {
      id: '3',
      type: 'trade',
      title: 'DCA Executed',
      message: 'Successfully bought 0.02 cbETH for 50 USDC',
      read: true,
      createdAt: new Date('2026-02-09T08:30:00'),
      link: 'https://basescan.org/tx/0xdef...',
    },
    {
      id: '4',
      type: 'subscription',
      title: 'Subscription Renewed',
      message: 'Your Pro subscription has been renewed for $19/month',
      read: true,
      createdAt: new Date('2026-02-01T00:00:00'),
    },
  ]);

  const [settings, setSettings] = useState({
    email: true,
    webhook: false,
    tradeNotifications: true,
    priceAlerts: true,
    subscriptionUpdates: true,
  });

  const markAsRead = (id: string) => {
    setNotifications(notifications.map((n) =>
      n.id === id ? { ...n, read: true } : n
    ));
  };

  const deleteNotification = (id: string) => {
    setNotifications(notifications.filter((n) => n.id !== id));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, read: true })));
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  if (!isConnected) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 flex items-center justify-center">
        <p className="text-gray-600">Please connect your wallet to view notifications</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <Navbar />
      
      <main className="pt-20 pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Notifications</h1>
              <p className="text-gray-500 mt-1">
                {unreadCount > 0 ? `${unreadCount} unread` : 'All caught up!'}
              </p>
            </div>
            {unreadCount > 0 && (
              <button
                onClick={markAllAsRead}
                className="text-sm text-blue-600 hover:underline"
              >
                Mark all as read
              </button>
            )}
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-4">
              {notifications.length === 0 ? (
                <div className="text-center py-12 bg-white rounded-2xl border border-gray-200">
                  <Bell className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">No notifications yet</p>
                </div>
              ) : (
                notifications.map((notification, index) => (
                  <motion.div
                    key={notification.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className={`p-4 rounded-xl border transition-all ${
                      notification.read
                        ? 'bg-white border-gray-200'
                        : 'bg-blue-50 border-blue-200'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-3">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                          notification.type === 'trade' ? 'bg-green-100' :
                          notification.type === 'alert' ? 'bg-amber-100' :
                          'bg-blue-100'
                        }`}>
                          <Bell className={`w-5 h-5 ${
                            notification.type === 'trade' ? 'text-green-600' :
                            notification.type === 'alert' ? 'text-amber-600' :
                            'text-blue-600'
                          }`} />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="font-semibold text-gray-900">{notification.title}</h3>
                            {!notification.read && (
                              <span className="w-2 h-2 bg-blue-600 rounded-full" />
                            )}
                          </div>
                          <p className="text-sm text-gray-600 mt-1">{notification.message}</p>
                          <div className="flex items-center gap-4 mt-2">
                            <span className="text-xs text-gray-400">
                              {notification.createdAt.toLocaleString()}
                            </span>
                            {notification.link && (
                              <a
                                href={notification.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-xs text-blue-600 hover:underline flex items-center gap-1"
                              >
                                View on Explorer
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {!notification.read && (
                          <button
                            onClick={() => markAsRead(notification.id)}
                            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                            title="Mark as read"
                          >
                            <Check className="w-4 h-4 text-gray-500" />
                          </button>
                        )}
                        <button
                          onClick={() => deleteNotification(notification.id)}
                          className="p-2 hover:bg-red-50 rounded-lg transition-colors"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4 text-red-500" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            <div>
              <Card title="Notification Settings" subtitle="Manage your preferences">
                <div className="space-y-4">
                  {[
                    { key: 'email', label: 'Email Notifications', icon: Mail },
                    { key: 'tradeNotifications', label: 'Trade Executions', icon: Bell },
                    { key: 'priceAlerts', label: 'Price Alerts', icon: Bell },
                    { key: 'subscriptionUpdates', label: 'Subscription Updates', icon: Bell },
                  ].map((setting) => (
                    <label
                      key={setting.key}
                      className="flex items-center justify-between p-3 bg-gray-50 rounded-xl cursor-pointer hover:bg-gray-100 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <setting.icon className="w-4 h-4 text-gray-500" />
                        <span className="text-sm font-medium text-gray-700">{setting.label}</span>
                      </div>
                      <input
                        type="checkbox"
                        checked={settings[setting.key as keyof typeof settings]}
                        onChange={(e) => setSettings({ ...settings, [setting.key]: e.target.checked })}
                        className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                      />
                    </label>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default function Notifications() {
  return (
    <Web3Provider>
      <NotificationsPage />
    </Web3Provider>
  );
}
