"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { useEffect } from "react";
import { DollarSign, Loader, Wand2 } from "lucide-react";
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
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { suggestPricingAction } from "@/lib/actions";
import { businessTypes } from "@/lib/types";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? (
        <>
          <Loader className="mr-2 h-4 w-4 animate-spin" /> Suggesting Price
        </>
      ) : (
        <>
          <Wand2 className="mr-2 h-4 w-4" />
          Suggest Price
        </>
      )}
    </Button>
  );
}

export function PricingEngine() {
  const { toast } = useToast();
  const [state, formAction] = useActionState(suggestPricingAction, {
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
          <CardTitle>AI Pricing Suggestion Engine</CardTitle>
          <CardDescription>
            Get competitive and profitable pricing suggestions for your
            products or services.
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
              <Label htmlFor="productOrService">Product/Service</Label>
              <Input
                id="productOrService"
                name="productOrService"
                placeholder="e.g., 'Artisan Coffee'"
                required
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="localMarketConditions">
              Local Market Conditions
            </Label>
            <Textarea
              id="localMarketConditions"
              name="localMarketConditions"
              placeholder="e.g., 'High tourist traffic, several nearby cafes, mid-range local economy.'"
              required
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="currentPrice">Current Price ($)</Label>
              <Input
                id="currentPrice"
                name="currentPrice"
                type="number"
                step="0.01"
                placeholder="e.g., 4.50"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="desiredProfitMargin">
                Desired Profit Margin (%)
              </Label>
              <Input
                id="desiredProfitMargin"
                name="desiredProfitMargin"
                type="number"
                placeholder="e.g., 60"
                required
              />
            </div>
          </div>
          {state.data && (
             <div className="rounded-lg border bg-secondary/50 p-4 space-y-4">
                <div className="flex items-center gap-4">
                    <div className="bg-accent rounded-full p-3">
                        <DollarSign className="h-6 w-6 text-accent-foreground"/>
                    </div>
                    <div>
                        <p className="text-muted-foreground">Suggested Price</p>
                        <p className="text-3xl font-bold text-foreground">
                            ${state.data.suggestedPrice.toFixed(2)}
                        </p>
                    </div>
                </div>
                <div>
                    <h4 className="font-semibold mb-2">Reasoning:</h4>
                    <p className="text-sm text-muted-foreground">{state.data.reasoning}</p>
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
