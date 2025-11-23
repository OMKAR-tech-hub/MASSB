import { AppHeader } from "@/components/layout/app-header";
import { CustomerSegmentation } from "@/components/messaging/customer-segmentation";
import { VoiceCampaignGenerator } from "@/components/messaging/voice-campaign-generator";
import { AutoReplyGenerator } from "@/components/messaging/auto-reply-generator";
import { Separator } from "@/components/ui/separator";

export default function MessagingPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <AppHeader title="Messaging" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <CustomerSegmentation />
        <Separator className="my-4" />
        <VoiceCampaignGenerator />
        <Separator className="my-4" />
        <AutoReplyGenerator />
      </main>
    </div>
  );
}
