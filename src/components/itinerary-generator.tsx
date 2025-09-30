'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { useEffect } from 'react';

import { getItinerary } from '@/app/actions';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : 'Generate Ideas'}
    </Button>
  );
}

export default function ItineraryGenerator() {
  const initialState = { data: null, error: null };
  const [state, formAction] = useFormState(getItinerary, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: state.error,
      });
    }
  }, [state.error, toast]);

  return (
    <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
       <div className="flex flex-col justify-center">
        <h2 className="text-3xl font-bold font-headline leading-tight md:text-4xl">Plan Your Perfect Trip</h2>
        <p className="mt-4 text-muted-foreground md:text-lg">
          Stuck on what to do? Enter a destination and how long you're staying, and our AI will draft some exciting itinerary ideas to get you started.
        </p>
      </div>
      <Card className="shadow-lg">
        <form action={formAction}>
          <CardHeader>
            <CardTitle>AI Itinerary Generator</CardTitle>
            <CardDescription>Let AI spark your travel plans.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="destination">Destination</Label>
              <Input id="destination" name="destination" placeholder="e.g., Paris" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="duration">Duration (days)</Label>
              <Input id="duration" name="duration" type="number" placeholder="e.g., 7" min="1" max="30" required />
            </div>
          </CardContent>
          <CardFooter>
            <SubmitButton />
          </CardFooter>
        </form>
        {state.data && (
          <CardContent className="mt-4 border-t pt-6">
            <h3 className="font-semibold">Suggested Itinerary:</h3>
            <p className="mt-2 text-sm text-muted-foreground">{state.data.itineraryIdeas}</p>
          </CardContent>
        )}
      </Card>
    </div>
  );
}
