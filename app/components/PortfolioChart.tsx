'use client';

import { useMemo } from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { formatCurrency } from '../lib/utils';

interface PortfolioChartProps {
  data: { date: string; value: number; invested: number }[];
}

export function PortfolioChart({ data }: PortfolioChartProps) {
  const chartData = useMemo(() => {
    return data.map((item) => ({
      ...item,
      profit: item.value - item.invested,
    }));
  }, [data]);

  return (
    <div className="w-full h-[400px]">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#2563eb" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorInvested" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis
            dataKey="date"
            stroke="#6b7280"
            fontSize={12}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            stroke="#6b7280"
            fontSize={12}
            tickLine={false}
            axisLine={false}
            tickFormatter={(value) => `$${value}`}
          />
          <Tooltip
            content={({ active, payload, label }) => {
              if (active && payload && payload.length) {
                return (
                  <div className="bg-white p-4 rounded-xl shadow-lg border border-gray-200">
                    <p className="text-sm text-gray-500 mb-2">{label}</p>
                    <p className="text-sm font-semibold text-blue-600">
                      Portfolio: {formatCurrency(payload[0].value as number)}
                    </p>
                    <p className="text-sm font-semibold text-emerald-600">
                      Invested: {formatCurrency(payload[1].value as number)}
                    </p>
                    <p className="text-sm font-semibold text-gray-900 mt-1">
                      Profit: {formatCurrency((payload[0].value as number) - (payload[1].value as number))}
                    </p>
                  </div>
                );
              }
              return null;
            }}
          />
          <Area
            type="monotone"
            dataKey="value"
            stroke="#2563eb"
            strokeWidth={2}
            fillOpacity={1}
            fill="url(#colorValue)"
            name="Portfolio Value"
          />
          <Area
            type="monotone"
            dataKey="invested"
            stroke="#10b981"
            strokeWidth={2}
            fillOpacity={1}
            fill="url(#colorInvested)"
            name="Total Invested"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
