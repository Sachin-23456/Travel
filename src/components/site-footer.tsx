import { Mountain } from 'lucide-react';

export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-2">
          <Mountain className="h-6 w-6 text-primary" />
          <span className="font-bold font-headline">RoamRight</span>
        </div>
        <p className="text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} RoamRight. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
