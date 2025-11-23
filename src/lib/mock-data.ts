import type { ChartConfig } from "@/components/ui/chart";

export const marketTrendsData = [
  { month: "January", "Foot Traffic": 186, "Avg. Spend": 80 },
  { month: "February", "Foot Traffic": 305, "Avg. Spend": 200 },
  { month: "March", "Foot Traffic": 237, "Avg. Spend": 120 },
  { month: "April", "Foot Traffic": 73, "Avg. Spend": 190 },
  { month: "May", "Foot Traffic": 209, "Avg. Spend": 130 },
  { month: "June", "Foot Traffic": 214, "Avg. Spend": 140 },
];

export const marketTrendsConfig = {
  "Foot Traffic": {
    label: "Foot Traffic",
    color: "hsl(var(--chart-1))",
  },
  "Avg. Spend": {
    label: "Avg. Spend ($)",
    color: "hsl(var(--chart-2))",
  },
} satisfies ChartConfig;

export const segmentData = [
  { segment: "New", customers: 275, fill: "var(--color-new)" },
  { segment: "Repeat", customers: 450, fill: "var(--color-repeat)" },
  { segment: "Lost", customers: 120, fill: "var(--color-lost)" },
];

export const segmentConfig = {
  customers: {
    label: "Customers",
  },
  new: {
    label: "New",
    color: "hsl(var(--chart-1))",
  },
  repeat: {
    label: "Repeat",
    color: "hsl(var(--chart-2))",
  },
  lost: {
    label: "Lost",
    color: "hsl(var(--chart-3))",
  },
} satisfies ChartConfig;


export const localEvents = [
    { date: new Date(new Date().getFullYear(), new Date().getMonth(), 3), name: "Downtown Art Walk" },
    { date: new Date(new Date().getFullYear(), new Date().getMonth(), 15), name: "City Marathon" },
    { date: new Date(new Date().getFullYear(), new Date().getMonth(), 22), name: "Summer Food Festival" },
    { date: new Date(new Date().getFullYear(), new Date().getMonth() + 1, 4), name: "Independence Day Parade" },
    { date: new Date(new Date().getFullYear(), new Date().getMonth() + 1, 19), name: "Music in the Park" },
];
