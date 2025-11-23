import { AppHeader } from "@/components/layout/app-header";
import { SocialPostGenerator } from "@/components/social/social-post-generator";

export default function SocialPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <AppHeader title="Social Media" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <SocialPostGenerator />
      </main>
    </div>
  );
}
