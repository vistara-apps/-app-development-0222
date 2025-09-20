import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface DeploymentChartProps {
  data: Array<{
    date: string;
    successful: number;
    failed: number;
  }>;
}

export function DeploymentChart({ data }: DeploymentChartProps) {
  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(214, 30%, 25%)" />
          <XAxis 
            dataKey="date" 
            stroke="hsl(0, 0%, 75%)"
            fontSize={12}
            tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
          />
          <YAxis stroke="hsl(0, 0%, 75%)" fontSize={12} />
          <Tooltip
            contentStyle={{
              backgroundColor: 'hsl(214, 30%, 15%)',
              border: '1px solid hsl(214, 30%, 25%)',
              borderRadius: '8px',
              color: 'hsl(0, 0%, 95%)'
            }}
          />
          <Area
            type="monotone"
            dataKey="successful"
            stackId="1"
            stroke="hsl(140, 60%, 40%)"
            fill="hsl(140, 60%, 40%)"
            fillOpacity={0.6}
          />
          <Area
            type="monotone"
            dataKey="failed"
            stackId="1"
            stroke="hsl(0, 70%, 50%)"
            fill="hsl(0, 70%, 50%)"
            fillOpacity={0.6}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}