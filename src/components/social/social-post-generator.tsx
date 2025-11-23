"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { useEffect, useState } from "react";
import Image from "next/image";
import { Image as ImageIcon, MessageSquare, Loader, Wand2, Copy } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import {
  generateSocialImageAction,
  generateSocialTextAction,
} from "@/lib/actions";

function SubmitButton({
  text,
  icon: Icon,
  formAction,
}: {
  text: string;
  icon: React.ElementType;
  formAction: (formData: FormData) => void;
}) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" formAction={formAction} disabled={pending}>
      {pending ? (
        <>
          <Loader className="mr-2 h-4 w-4 animate-spin" /> Generating...
        </>
      ) : (
        <>
          <Icon className="mr-2 h-4 w-4" />
          {text}
        </>
      )}
    </Button>
  );
}

export function SocialPostGenerator() {
  const { toast } = useToast();
  const [imageState, imageAction] = useActionState(generateSocialImageAction, {
    data: null,
    error: null,
  });
  const [textState, textAction] = useActionState(generateSocialTextAction, {
    data: null,
    error: null,
  });

  const [activeForm, setActiveForm] = useState<"image" | "text" | null>(null);

  useEffect(() => {
    if (imageState.error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: imageState.error,
      });
    }
  }, [imageState, toast]);

  useEffect(() => {
    if (textState.error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: textState.error,
      });
    }
  }, [textState, toast]);

  const handleCopyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied!",
      description: "Message copied to clipboard.",
    });
  };

  return (
    <Card>
      <form>
        <CardHeader>
          <CardTitle>Social Media Post Generator</CardTitle>
          <CardDescription>
            Create posters and messages for your social media channels.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-6">
          <div className="space-y-2">
            <Label htmlFor="details">Post Details</Label>
            <Textarea
              id="details"
              name="details"
              placeholder="e.g., 'Grand opening this Saturday! 50% off all coffee.' or 'Summer sale on all handmade jewelry.'"
              required
              rows={3}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="platform">Platform</Label>
            <Select name="platform" defaultValue="Groups">
              <SelectTrigger id="platform">
                <SelectValue placeholder="Select a platform" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Groups">Groups (e.g., Facebook, WhatsApp)</SelectItem>
                <SelectItem value="Channels">Channels (e.g., Telegram, Instagram Broadcast)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          {imageState.data?.imageUrl && (
            <div>
              <h3 className="font-semibold mb-2">Generated Poster:</h3>
              <div className="rounded-lg border overflow-hidden">
                <Image
                  src={imageState.data.imageUrl}
                  alt="Generated social media poster"
                  width={512}
                  height={512}
                  className="w-full h-auto"
                />
              </div>
            </div>
          )}
          {textState.data?.messages && textState.data.messages.length > 0 && (
            <div className="space-y-4">
              <h3 className="font-semibold">Generated Messages:</h3>
              {textState.data.messages.map((msg, index) => (
                <div key={index} className="rounded-lg border bg-secondary/50 p-4 flex items-start gap-4">
                  <div className="flex-grow">
                    <p className="text-muted-foreground">{msg}</p>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleCopyToClipboard(msg)}
                  >
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
        <CardFooter className="flex gap-4">
          <SubmitButton
            text="Generate Poster"
            icon={ImageIcon}
            formAction={imageAction}
          />
          <SubmitButton
            text="Generate Messages"
            icon={MessageSquare}
            formAction={textAction}
          />
        </CardFooter>
      </form>
    </Card>
  );
}
