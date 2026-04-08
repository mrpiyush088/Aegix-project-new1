"use client";

import { motion } from "framer-motion";
import { 
  Area, 
  AreaChart, 
  ResponsiveContainer, 
  Tooltip, 
  XAxis, 
  YAxis, 
  CartesianGrid 
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const data = [
  { time: "00:00", threats: 12 },
  { time: "04:00", threats: 8 },
  { time: "08:00", threats: 45 },
  { time: "12:00", threats: 32 },
  { time: "16:00", threats: 60 },
  { time: "20:00", threats: 25 },
  { time: "23:59", threats: 15 },
];

export function ThreatChart() {
  return (
    <Card className="border-aegis-border bg-aegis-surface/40 backdrop-blur-md">
      <CardHeader>
        <CardTitle className="text-lg font-medium text-white/90">Threat Analytics (24h)</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="colorThreats" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--color-aegis-cyan)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="var(--color-aegis-cyan)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
              <XAxis 
                dataKey="time" 
                stroke="rgba(255,255,255,0.3)" 
                fontSize={12} 
                tickLine={false}
                axisLine={false} 
              />
              <YAxis 
                stroke="rgba(255,255,255,0.3)" 
                fontSize={12} 
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => `${value}`}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: "#0d1526", 
                  border: "1px solid rgba(0, 255, 224, 0.2)",
                  borderRadius: "8px",
                  color: "#fff"
                }}
                itemStyle={{ color: "#00ffe0" }}
              />
              <Area
                type="monotone"
                dataKey="threats"
                stroke="var(--color-aegis-cyan)"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorThreats)"
                animationDuration={2000}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
