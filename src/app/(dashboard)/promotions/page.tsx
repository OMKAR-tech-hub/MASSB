import { AppHeader } from "@/components/layout/app-header";
import { OfferGenerator } from "@/components/promotions/offer-generator";
import { EventCalendar } from "@/components/promotions/event-calendar";
import { Separator } from "@/components/ui/separator";

export default function PromotionsPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <AppHeader title="Promotions" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <OfferGenerator />
        <Separator className="my-4"/>
        <EventCalendar />
      </main>
    </div>
  );
}
