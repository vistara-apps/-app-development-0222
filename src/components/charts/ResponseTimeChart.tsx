import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface ResponseTimeChartProps {
  data: Array<{
    time: string;
    value: number;
  }>;
}

export function ResponseTimeChart({ data }: ResponseTimeChartProps) {
  return (
    <div className="h-48">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(214, 30%, 25%)" />
          <XAxis 
            dataKey="time" 
            stroke="hsl(0, 0%, 75%)"
            fontSize={12}
          />
          <YAxis 
            stroke="hsl(0, 0%, 75%)" 
            fontSize={12}
            tickFormatter={(value) => `${value}ms`}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: 'hsl(214, 30%, 15%)',
              border: '1px solid hsl(214, 30%, 25%)',
              borderRadius: '8px',
              color: 'hsl(0, 0%, 95%)'
            }}
            formatter={(value) => [`${value}ms`, 'Response Time']}
          />
          <Line
            type="monotone"
            dataKey="value"
            stroke="hsl(160, 70%, 45%)"
            strokeWidth={3}
            dot={{ fill: 'hsl(160, 70%, 45%)', strokeWidth: 2, r: 4 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}