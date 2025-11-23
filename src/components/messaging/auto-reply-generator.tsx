"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { useEffect } from "react";
import { Bot, Loader, Wand2, MessageSquareReply } from "lucide-react";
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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { generateAutoReplyAction } from "@/lib/actions";
import { businessTypes } from "@/lib/types";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? (
        <>
          <Loader className="mr-2 h-4 w-4 animate-spin" /> Generating Reply
        </>
      ) : (
        <>
          <Wand2 className="mr-2 h-4 w-4" />
          Generate Reply
        </>
      )}
    </Button>
  );
}

export function AutoReplyGenerator() {
  const { toast } = useToast();
  const [state, formAction] = useActionState(generateAutoReplyAction, {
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
          <CardTitle>AI Customer Auto-Reply</CardTitle>
          <CardDescription>
            Generate automatic replies for common customer inquiries.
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
              <Label htmlFor="queryContext">Customer Query Context</Label>
              <Input
                id="queryContext"
                name="queryContext"
                placeholder="e.g., 'What are your hours?'"
                required
              />
            </div>
          </div>
          {state.data?.replyMessage && (
            <div className="rounded-lg border bg-secondary/50 p-4">
                <div className="flex items-start gap-4">
                    <div className="bg-accent rounded-full p-2">
                        <MessageSquareReply className="h-5 w-5 text-accent-foreground"/>
                    </div>
                    <div>
                        <p className="font-semibold text-foreground">
                        Your AI-Generated Auto-Reply:
                        </p>
                        <p className="text-muted-foreground">{state.data.replyMessage}</p>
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
