"use client";

import { TrendingUp } from "lucide-react";
import { Line, LineChart, CartesianGrid, XAxis, Tooltip } from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { marketTrendsData, marketTrendsConfig } from "@/lib/mock-data";

export function TrendsChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Local Market Trends</CardTitle>
        <CardDescription>January - June 2024</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={marketTrendsConfig} className="min-h-[200px] w-full">
          <LineChart
            accessibilityLayer
            data={marketTrendsData}
            margin={{
              left: 12,
              right: 12,
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => value.slice(0, 3)}
            />
             <Tooltip cursor={false} content={<ChartTooltipContent indicator="dot" />} />
            <Line
              dataKey="Foot Traffic"
              type="monotone"
              stroke="var(--color-Foot Traffic)"
              strokeWidth={2}
              dot={false}
            />
            <Line
              dataKey="Avg. Spend"
              type="monotone"
              stroke="var(--color-Avg. Spend)"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
