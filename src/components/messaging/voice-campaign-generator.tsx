"use client";

import { useState, useRef, useEffect } from "react";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { Mic, Square, Loader, Wand2, BotMessageSquare } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { generateVoiceCampaignAction } from "@/lib/actions";
import { businessTypes, seasons } from "@/lib/types";
import { cn } from "@/lib/utils";

type RecordingStatus = "idle" | "recording" | "processing";

function SubmitButton({
  status,
  hasRecording,
}: {
  status: RecordingStatus;
  hasRecording: boolean;
}) {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" disabled={pending || !hasRecording}>
      {pending ? (
        <>
          <Loader className="mr-2 h-4 w-4 animate-spin" /> Generating...
        </>
      ) : (
        <>
          <Wand2 className="mr-2 h-4 w-4" />
          Generate Campaign
        </>
      )}
    </Button>
  );
}

export function VoiceCampaignGenerator() {
  const { toast } = useToast();
  const [status, setStatus] = useState<RecordingStatus>("idle");
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  const [state, formAction] = useActionState(generateVoiceCampaignAction, {
    data: null,
    error: null,
  });

  useEffect(() => {
    if (state.error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: state.error,
      });
    }
  }, [state, toast]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      setStatus("recording");
      const recorder = new MediaRecorder(stream);
      mediaRecorderRef.current = recorder;
      audioChunksRef.current = [];

      recorder.ondataavailable = (event) => {
        audioChunksRef.current.push(event.data);
      };

      recorder.onstop = () => {
        const blob = new Blob(audioChunksRef.current, { type: "audio/wav" });
        setAudioBlob(blob);
        setStatus("idle");
      };

      recorder.start();
    } catch (err) {
      toast({
        variant: "destructive",
        title: "Microphone Access Denied",
        description:
          "Please allow microphone access in your browser settings to use this feature.",
      });
      setStatus("idle");
    }
  };

  const stopRecording = () => {
    if (
      mediaRecorderRef.current &&
      mediaRecorderRef.current.state === "recording"
    ) {
      mediaRecorderRef.current.stop();
    }
  };

  const handleRecordClick = () => {
    if (status === "recording") {
      stopRecording();
    } else {
      startRecording();
    }
  };

  const handleFormAction = (formData: FormData) => {
    if (audioBlob) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const dataUri = e.target?.result as string;
        formData.append("voiceRecordingDataUri", dataUri);
        formAction(formData);
      };
      reader.readAsDataURL(audioBlob);
    } else {
      toast({
        variant: "destructive",
        title: "No Recording",
        description: "Please record your campaign idea first.",
      });
    }
  };

  return (
    <Card>
      <form action={handleFormAction}>
        <CardHeader>
          <CardTitle>Voice-to-Marketing Campaign</CardTitle>
          <CardDescription>
            Record your idea, and let AI write the marketing copy for you.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="businessType">Business Type</Label>
              <Select name="businessType" defaultValue={businessTypes[0]}>
                <SelectTrigger id="businessType">
                  <SelectValue placeholder="Select a type" />
                </SelectTrigger>
                <SelectContent>
                  {businessTypes.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type.charAt(0).toUpperCase() + type.slice(1)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="seasonalContext">Seasonal Context</Label>
              <Select name="seasonalContext" defaultValue={seasons[0]}>
                <SelectTrigger id="seasonalContext">
                  <SelectValue placeholder="Select a context" />
                </SelectTrigger>
                <SelectContent>
                  {seasons.map((season) => (
                    <SelectItem key={season} value={season}>
                      {season}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="flex flex-col items-center gap-4 rounded-lg border border-dashed p-6">
            <Button
              type="button"
              size="icon"
              variant={status === "recording" ? "destructive" : "default"}
              className="h-16 w-16 rounded-full"
              onClick={handleRecordClick}
            >
              {status === "recording" ? (
                <Square className="h-8 w-8" />
              ) : (
                <Mic className="h-8 w-8" />
              )}
            </Button>
            <p className="text-sm text-muted-foreground">
              {status === "recording"
                ? "Recording... Click to stop."
                : audioBlob
                ? "Recording complete. Ready to generate."
                : "Click to start recording your idea."}
            </p>
          </div>

          {state.data?.marketingText && (
            <div className="rounded-lg border bg-secondary/50 p-4">
                <div className="flex items-start gap-4">
                    <div className="bg-accent rounded-full p-2">
                        <BotMessageSquare className="h-5 w-5 text-accent-foreground"/>
                    </div>
                    <div>
                        <p className="font-semibold text-foreground">
                        Your AI-Generated Campaign Text:
                        </p>
                        <p className="text-muted-foreground">{state.data.marketingText}</p>
                    </div>
                </div>
            </div>
          )}
        </CardContent>
        <CardFooter>
          <SubmitButton status={status} hasRecording={!!audioBlob} />
        </CardFooter>
      </form>
    </Card>
  );
}
