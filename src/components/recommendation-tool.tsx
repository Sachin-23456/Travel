'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { useEffect } from 'react';

import { getRecommendations } from '@/app/actions';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Trees, Footprints } from 'lucide-react';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : 'Get Recommendations'}
    </Button>
  );
}

export default function RecommendationTool() {
  const initialState = { data: null, error: null };
  const [state, formAction] = useFormState(getRecommendations, initialState);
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
        <h2 className="text-3xl font-bold font-headline leading-tight md:text-4xl">Find Your Next Adventure</h2>
        <p className="mt-4 text-muted-foreground md:text-lg">
          Tell us what you're looking for in a trip. Are you dreaming of sunny beaches, historic cities, or thrilling mountain hikes? Let our AI be your guide.
        </p>
      </div>
      <Card className="shadow-lg">
        <form action={formAction}>
          <CardHeader>
            <CardTitle>AI Recommendation Tool</CardTitle>
            <CardDescription>Describe your ideal vacation below.</CardDescription>
          </CardHeader>
          <CardContent>
            <Textarea
              id="preferences"
              name="preferences"
              placeholder="e.g., 'I want a relaxing beach vacation with good food and opportunities for snorkeling. I'm interested in somewhere in Southeast Asia.'"
              rows={5}
              required
            />
          </CardContent>
          <CardFooter>
            <SubmitButton />
          </CardFooter>
        </form>
        {state.data && (
          <CardContent className="mt-4 border-t pt-6">
            <div className="space-y-4">
              <div>
                <h3 className="flex items-center font-semibold">
                  <Trees className="mr-2 h-5 w-5 text-primary" /> Recommended Destinations
                </h3>
                <ul className="mt-2 list-disc list-inside text-sm text-muted-foreground">
                  {state.data.destinations.map((dest) => <li key={dest}>{dest}</li>)}
                </ul>
              </div>
              <div>
                <h3 className="flex items-center font-semibold">
                  <Footprints className="mr-2 h-5 w-5 text-primary" /> Suggested Activities
                </h3>
                <ul className="mt-2 list-disc list-inside text-sm text-muted-foreground">
                  {state.data.activities.map((act) => <li key={act}>{act}</li>)}
                </ul>
              </div>
            </div>
          </CardContent>
        )}
      </Card>
    </div>
  );
}
