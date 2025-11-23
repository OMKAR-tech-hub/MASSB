"use client";

import * as React from "react";
import { Calendar } from "@/components/ui/calendar";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { localEvents } from "@/lib/mock-data";

export function EventCalendar() {
  const [date, setDate] = React.useState<Date | undefined>(new Date());
  const [selectedEvent, setSelectedEvent] = React.useState<
    { name: string; date: Date } | undefined
  >();

  React.useEffect(() => {
    if (date) {
      const event = localEvents.find(
        (e) => e.date.toDateString() === date.toDateString()
      );
      setSelectedEvent(event);
    }
  }, [date]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Festival & Event Calendar</CardTitle>
        <CardDescription>
          Plan promotions around local happenings.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-6 md:grid-cols-2">
        <Calendar
          mode="single"
          selected={date}
          onSelect={setDate}
          className="rounded-md border justify-center"
          modifiers={{
            event: localEvents.map((e) => e.date),
          }}
          modifiersStyles={{
            event: {
              border: "2px solid hsl(var(--primary))",
              borderRadius: "var(--radius)",
            },
          }}
        />
        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed bg-secondary/50 p-6">
          <h3 className="text-lg font-semibold mb-2">
            {date?.toLocaleDateString("en-US", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </h3>
          {selectedEvent ? (
            <div className="text-center">
              <p className="text-muted-foreground mb-3">Event on this day:</p>
              <Badge variant="secondary" className="text-lg py-2 px-4 bg-accent text-accent-foreground">
                {selectedEvent.name}
              </Badge>
            </div>
          ) : (
            <p className="text-muted-foreground">No event scheduled.</p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
