import Link from 'next/link';
import { Mountain } from 'lucide-react';
import { Button } from './ui/button';

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-14 items-center px-4 md:px-6">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <Mountain className="h-6 w-6 text-primary" />
          <span className="font-bold font-headline sm:inline-block">RoamRight</span>
        </Link>
        <nav className="flex flex-1 items-center space-x-6 text-sm font-medium">
          <Link
            href="/#destinations"
            className="text-foreground/60 transition-colors hover:text-foreground/80"
          >
            Destinations
          </Link>
          <Link
            href="/#recommendations"
            className="text-foreground/60 transition-colors hover:text-foreground/80"
          >
            Recommendations
          </Link>
          <Link
            href="/#itinerary"
            className="text-foreground/60 transition-colors hover:text-foreground/80"
          >
            Planner
          </Link>
        </nav>
      </div>
    </header>
  );
}
