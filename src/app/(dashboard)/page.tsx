import { AppHeader } from "@/components/layout/app-header";
import { StatCard } from "@/components/dashboard/stat-card";
import { TrendsChart } from "@/components/dashboard/trends-chart";
import { SegmentChart } from "@/components/dashboard/segment-chart";
import { DollarSign, Users, ShoppingBag, TrendingUp } from "lucide-react";
import { Separator } from "@/components/ui/separator";

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <AppHeader title="Dashboard" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Total Revenue"
            value="$45,231.89"
            description="+20.1% from last month"
            icon={DollarSign}
          />
          <StatCard
            title="Customers"
            value="+2350"
            description="+180.1% from last month"
            icon={Users}
          />
          <StatCard
            title="Sales"
            value="+12,234"
            description="+19% from last month"
            icon={ShoppingBag}
          />
          <StatCard
            title="Foot Traffic"
            value="573"
            description="+2% from last month"
            icon={TrendingUp}
          />
        </div>
        <Separator />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
          <div className="lg:col-span-4">
            <TrendsChart />
          </div>
          <div className="lg:col-span-3">
            <SegmentChart />
          </div>
        </div>
      </main>
    </div>
  );
}
