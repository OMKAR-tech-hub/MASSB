"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { useEffect } from "react";
import { FileText, Loader, Wand2 } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { generateOfflineTextAction } from "@/lib/actions";
import { businessTypes, seasons, offlineFormats } from "@/lib/types";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? (
        <>
          <Loader className="mr-2 h-4 w-4 animate-spin" /> Generating Text
        </>
      ) : (
        <>
          <Wand2 className="mr-2 h-4 w-4" />
          Generate Text
        </>
      )}
    </Button>
  );
}

export function OfflineToolkit() {
  const { toast } = useToast();
  const [state, formAction] = useActionState(generateOfflineTextAction, {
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

  return (
    <Card>
      <form action={formAction}>
        <CardHeader>
          <CardTitle>Offline Marketing Toolkit</CardTitle>
          <CardDescription>
            Generate text for your flyers, posters, and standees.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="format">Material Format</Label>
              <Select name="format" defaultValue={offlineFormats[0]}>
                <SelectTrigger id="format">
                  <SelectValue placeholder="Select a format" />
                </SelectTrigger>
                <SelectContent>
                  {offlineFormats.map((format) => (
                    <SelectItem key={format} value={format}>
                      {format.charAt(0).toUpperCase() + format.slice(1)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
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
              <Label htmlFor="season">Season</Label>
              <Select name="season" defaultValue={seasons[0]}>
                <SelectTrigger id="season">
                  <SelectValue placeholder="Select a season" />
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
          <div className="space-y-2">
            <Label htmlFor="offerDetails">Offer Details</Label>
            <Textarea
              id="offerDetails"
              name="offerDetails"
              placeholder="e.g., '20% off all summer drinks' or 'Buy one, get one free on Tuesdays.'"
              required
            />
          </div>
          {state.data?.marketingText && (
            <div className="rounded-lg border bg-secondary/50 p-4">
                <div className="flex items-start gap-4">
                    <div className="bg-accent rounded-full p-2">
                        <FileText className="h-5 w-5 text-accent-foreground"/>
                    </div>
                    <div>
                        <p className="font-semibold text-foreground">
                        Your AI-Generated Marketing Text:
                        </p>
                        <p className="text-muted-foreground">{state.data.marketingText}</p>
                    </div>
                </div>
            </div>
          )}
        </CardContent>
        <CardFooter>
          <SubmitButton />
        </CardFooter>
      </form>
    </Card>
  );
}
