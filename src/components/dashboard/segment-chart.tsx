"use client";

import { Pie, PieChart, Cell, Tooltip } from "recharts";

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
import { segmentData, segmentConfig } from "@/lib/mock-data";

export function SegmentChart() {
  return (
    <Card className="flex flex-col">
      <CardHeader>
        <CardTitle>Customer Segments</CardTitle>
        <CardDescription>Distribution of customer types</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        <ChartContainer
          config={segmentConfig}
          className="mx-auto aspect-square h-[250px]"
        >
          <PieChart>
             <Tooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
            <Pie
              data={segmentData}
              dataKey="customers"
              nameKey="segment"
              innerRadius={60}
              strokeWidth={5}
            >
                {segmentData.map((entry) => (
                    <Cell key={`cell-${entry.segment}`} fill={entry.fill} />
                ))}
            </Pie>
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
