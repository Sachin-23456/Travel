import Link from 'next/link';
import Image from 'next/image';
import { Search } from 'lucide-react';

import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { destinations } from '@/lib/data';
import DestinationCard from '@/components/destination-card';
import RecommendationTool from '@/components/recommendation-tool';
import ItineraryGenerator from '@/components/itinerary-generator';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero');

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <section className="relative h-[60vh] w-full">
          {heroImage && (
             <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover"
              data-ai-hint={heroImage.imageHint}
              priority
            />
          )}
          <div className="absolute inset-0 bg-black/50" />
          <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-white">
            <h1 className="font-headline text-5xl font-bold md:text-7xl">RoamRight</h1>
            <p className="mt-4 text-lg md:text-2xl">Your adventure starts here.</p>
            <div className="mt-8 w-full max-w-md px-4">
              <div className="relative">
                <Input
                  type="search"
                  placeholder="Search for destinations..."
                  className="h-12 w-full rounded-full bg-white/90 pr-12 text-foreground"
                />
                <Button
                  type="submit"
                  size="icon"
                  className="absolute right-1 top-1/2 -translate-y-1/2 rounded-full"
                  aria-label="Search"
                >
                  <Search className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section id="destinations" className="py-12 md:py-20">
          <div className="container mx-auto">
            <h2 className="mb-10 text-center font-headline text-3xl font-bold md:text-4xl">Featured Destinations</h2>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {destinations.map((destination) => (
                <DestinationCard key={destination.id} destination={destination} />
              ))}
            </div>
          </div>
        </section>

        <section id="recommendations" className="bg-white/50 py-12 md:py-20">
          <div className="container mx-auto">
            <RecommendationTool />
          </div>
        </section>

        <section id="itinerary" className="py-12 md:py-20">
          <div className="container mx-auto">
            <ItineraryGenerator />
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
