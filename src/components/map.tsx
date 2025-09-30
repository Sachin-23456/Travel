'use client';

import { APIProvider, Map, Marker } from '@vis.gl/react-google-maps';
import { Card, CardContent } from './ui/card';

type InteractiveMapProps = {
  coords: { lat: number; lng: number };
  name: string;
};

export default function InteractiveMap({ coords, name }: InteractiveMapProps) {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  if (!apiKey) {
    return (
      <Card>
        <CardContent className="pt-6">
          <p className="text-center text-muted-foreground">
            Google Maps API key is not configured. Please set the NEXT_PUBLIC_GOOGLE_MAPS_API_KEY environment variable.
          </p>
        </CardContent>
      </Card>
    );
  }
  
  return (
    <APIProvider apiKey={apiKey}>
      <div style={{ height: '400px', width: '100%' }}>
        <Map
          defaultCenter={coords}
          defaultZoom={12}
          gestureHandling={'greedy'}
          disableDefaultUI={true}
          mapId={'roamright-map'}
        >
          <Marker position={coords} title={name} />
        </Map>
      </div>
    </APIProvider>
  );
}
