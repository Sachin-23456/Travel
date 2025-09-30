import { notFound } from 'next/navigation';
import Image from 'next/image';
import { destinations } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Wind, Users, DollarSign, Languages } from 'lucide-react';
import InteractiveMap from '@/components/map';

type DestinationPageProps = {
  params: {
    slug: string;
  };
};

export async function generateStaticParams() {
  return destinations.map((destination) => ({
    slug: destination.slug,
  }));
}

export default function DestinationPage({ params }: DestinationPageProps) {
  const { slug } = params;
  const destination = destinations.find((d) => d.slug === slug);

  if (!destination) {
    notFound();
  }

  const mainImage = PlaceHolderImages.find((img) => img.id === destination.image);
  const galleryImages = destination.gallery.map((id) => PlaceHolderImages.find((img) => img.id === id)).filter(Boolean);
  
  const infoCards = [
    { icon: Wind, title: 'Weather', content: destination.travelInfo.weather },
    { icon: Users, title: 'Local Customs', content: destination.travelInfo.customs },
    { icon: DollarSign, title: 'Currency', content: destination.travelInfo.currency },
    { icon: Languages, title: 'Language', content: destination.travelInfo.language },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <section className="relative h-[50vh] w-full">
          {mainImage && (
            <Image
              src={mainImage.imageUrl}
              alt={mainImage.description}
              fill
              className="object-cover"
              data-ai-hint={mainImage.imageHint}
              priority
            />
          )}
          <div className="absolute inset-0 bg-black/40" />
          <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-white">
            <h1 className="font-headline text-5xl font-bold md:text-7xl">{destination.name}</h1>
          </div>
        </section>

        <div className="container mx-auto max-w-5xl py-12 md:py-20">
          <section id="about">
            <h2 className="font-headline text-3xl font-bold">About {destination.name}</h2>
            <p className="mt-4 text-lg text-muted-foreground">{destination.description}</p>
          </section>

          <section id="gallery" className="mt-12">
            <h2 className="mb-6 font-headline text-3xl font-bold">Gallery</h2>
            <Carousel className="w-full">
              <CarouselContent>
                {galleryImages.map((image, index) => image && (
                  <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                    <div className="p-1">
                      <Card className="overflow-hidden">
                        <CardContent className="flex aspect-video items-center justify-center p-0">
                          <Image
                            src={image.imageUrl}
                            alt={image.description}
                            width={600}
                            height={400}
                            className="h-full w-full object-cover"
                            data-ai-hint={image.imageHint}
                          />
                        </CardContent>
                      </Card>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious />
              <CarouselNext />
            </Carousel>
          </section>

          <section id="travel-info" className="mt-12">
            <h2 className="mb-6 font-headline text-3xl font-bold">Travel Information</h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {infoCards.map((item, index) => (
                <Card key={index}>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">{item.title}</CardTitle>
                    <item.icon className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{item.content}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          <section id="map" className="mt-12">
             <h2 className="mb-6 font-headline text-3xl font-bold">Location on Map</h2>
             <Card className="overflow-hidden">
               <InteractiveMap coords={destination.coords} name={destination.name} />
             </Card>
          </section>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
