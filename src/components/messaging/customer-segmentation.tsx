"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { useEffect } from "react";
import { Users, Loader, Wand2, Lightbulb } from "lucide-react";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { suggestMessagingAction } from "@/lib/actions";
import { businessTypes } from "@/lib/types";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? (
        <>
          <Loader className="mr-2 h-4 w-4 animate-spin" /> Suggesting Messages
        </>
      ) : (
        <>
          <Wand2 className="mr-2 h-4 w-4" />
          Suggest Messages
        </>
      )}
    </Button>
  );
}

export function CustomerSegmentation() {
  const { toast } = useToast();
  const [state, formAction] = useActionState(suggestMessagingAction, {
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

  const hasData = state.data && (state.data.newCustomerMessages.length > 0 || state.data.repeatCustomerMessages.length > 0 || state.data.lostCustomerMessages.length > 0)

  return (
    <Card>
      <form action={formAction}>
        <CardHeader>
          <CardTitle>Customer Segmentation Messaging</CardTitle>
          <CardDescription>
            Generate tailored messaging ideas for different customer segments.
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
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="newCustomerCount">New Customers</Label>
              <Input
                id="newCustomerCount"
                name="newCustomerCount"
                type="number"
                defaultValue="50"
                placeholder="e.g., 50"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="repeatCustomerCount">Repeat Customers</Label>
              <Input
                id="repeatCustomerCount"
                name="repeatCustomerCount"
                type="number"
                defaultValue="200"
                placeholder="e.g., 200"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="lostCustomerCount">Lost Customers</Label>
              <Input
                id="lostCustomerCount"
                name="lostCustomerCount"
                type="number"
                defaultValue="25"
                placeholder="e.g., 25"
              />
            </div>
          </div>
          {hasData && (
            <Tabs defaultValue="new" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="new">New</TabsTrigger>
                <TabsTrigger value="repeat">Repeat</TabsTrigger>
                <TabsTrigger value="lost">Lost</TabsTrigger>
              </TabsList>
              <TabsContent value="new">
                <div className="p-4 bg-background rounded-lg border space-y-3">
                    <h3 className="font-semibold text-lg">For New Customers</h3>
                    {state.data?.newCustomerMessages.map((msg, index) => (
                        <div key={`new-${index}`} className="flex items-start gap-3">
                            <Lightbulb className="h-5 w-5 mt-1 text-primary flex-shrink-0" />
                            <p className="text-muted-foreground">{msg}</p>
                        </div>
                    ))}
                </div>
              </TabsContent>
              <TabsContent value="repeat">
                <div className="p-4 bg-background rounded-lg border space-y-3">
                    <h3 className="font-semibold text-lg">For Repeat Customers</h3>
                    {state.data?.repeatCustomerMessages.map((msg, index) => (
                        <div key={`repeat-${index}`} className="flex items-start gap-3">
                            <Lightbulb className="h-5 w-5 mt-1 text-primary flex-shrink-0" />
                            <p className="text-muted-foreground">{msg}</p>
                        </div>
                    ))}
                </div>
              </TabsContent>
              <TabsContent value="lost">
                <div className="p-4 bg-background rounded-lg border space-y-3">
                    <h3 className="font-semibold text-lg">For Lost Customers</h3>
                    {state.data?.lostCustomerMessages.map((msg, index) => (
                        <div key={`lost-${index}`} className="flex items-start gap-3">
                           <Lightbulb className="h-5 w-5 mt-1 text-primary flex-shrink-0" />
                            <p className="text-muted-foreground">{msg}</p>
                        </div>
                    ))}
                </div>
              </TabsContent>
            </Tabs>
          )}
        </CardContent>
        <CardFooter>
          <SubmitButton />
        </CardFooter>
      </form>
    </Card>
  );
}
