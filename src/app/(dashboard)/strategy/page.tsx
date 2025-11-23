import { AppHeader } from "@/components/layout/app-header";
import { PricingEngine } from "@/components/strategy/pricing-engine";
import { OfflineToolkit } from "@/components/strategy/offline-toolkit";
import { Separator } from "@/components/ui/separator";

export default function StrategyPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <AppHeader title="Strategy" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <PricingEngine />
        <Separator className="my-4" />
        <OfflineToolkit />
      </main>
    </div>
  );
}
