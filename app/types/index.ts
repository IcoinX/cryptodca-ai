export interface DCAStrategy {
  id: string;
  userAddress: string;
  fromToken: string;
  toToken: string;
  amount: string;
  frequency: 'daily' | 'weekly' | 'monthly';
  startDate: Date;
  endDate?: Date;
  isActive: boolean;
  totalInvested: string;
  totalBought: string;
  nextExecution: Date;
}

export interface Portfolio {
  address: string;
  totalValue: number;
  tokens: TokenBalance[];
  strategies: DCAStrategy[];
  history: PortfolioHistory[];
}

export interface TokenBalance {
  symbol: string;
  address: string;
  balance: string;
  value: number;
  price: number;
  change24h: number;
}

export interface PortfolioHistory {
  date: string;
  value: number;
  invested: number;
}

export interface Transaction {
  id: string;
  strategyId: string;
  type: 'buy' | 'sell';
  fromToken: string;
  toToken: string;
  fromAmount: string;
  toAmount: string;
  price: number;
  timestamp: Date;
  status: 'pending' | 'completed' | 'failed';
  txHash?: string;
}

export interface Subscription {
  userAddress: string;
  isActive: boolean;
  startDate: Date;
  endDate: Date;
  plan: 'monthly';
  price: number;
}

export interface Notification {
  id: string;
  userAddress: string;
  type: 'trade' | 'alert' | 'subscription';
  title: string;
  message: string;
  read: boolean;
  createdAt: Date;
}
