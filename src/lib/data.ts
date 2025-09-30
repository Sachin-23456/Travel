export type Destination = {
  id: string;
  slug: string;
  name: string;
  description: string;
  image: string;
  coords: { lat: number; lng: number };
  gallery: string[];
  travelInfo: {
    weather: string;
    customs: string;
    currency: string;
    language: string;
  };
};

export const destinations: Destination[] = [
  {
    id: '1',
    slug: 'paris-france',
    name: 'Paris, France',
    description: 'The City of Light, known for its art, fashion, gastronomy, and culture. Iconic landmarks include the Eiffel Tower and the Louvre Museum.',
    image: 'paris-main',
    coords: { lat: 48.8566, lng: 2.3522 },
    gallery: ['paris-gallery-1', 'paris-gallery-2', 'paris-gallery-3'],
    travelInfo: {
      weather: 'Temperate climate with warm summers and cool winters. Spring and autumn are mild.',
      customs: 'Greetings are formal; a handshake is common. Politeness is valued. Tipping is appreciated but not always required.',
      currency: 'Euro (EUR)',
      language: 'French',
    },
  },
  {
    id: '2',
    slug: 'tokyo-japan',
    name: 'Tokyo, Japan',
    description: 'A bustling metropolis where ultramodern and traditional culture collide. Famous for its skyscrapers, imperial palace, and vibrant food scene.',
    image: 'tokyo-main',
    coords: { lat: 35.6895, lng: 139.6917 },
    gallery: ['tokyo-gallery-1', 'tokyo-gallery-2', 'tokyo-gallery-3'],
    travelInfo: {
      weather: 'Humid subtropical climate with hot summers and mild winters. Cherry blossom season in spring is a major attraction.',
      customs: 'Bowing is a traditional greeting. Punctuality is highly respected. Tipping is not customary.',
      currency: 'Japanese Yen (JPY)',
      language: 'Japanese',
    },
  },
  {
    id: '3',
    slug: 'bali-indonesia',
    name: 'Bali, Indonesia',
    description: 'An Indonesian paradise known for its forested volcanic mountains, iconic rice paddies, beaches, and coral reefs.',
    image: 'bali-main',
    coords: { lat: -8.4095, lng: 115.1889 },
    gallery: ['bali-gallery-1', 'bali-gallery-2', 'bali-gallery-3'],
    travelInfo: {
      weather: 'Tropical climate, hot and humid year-round. Dry season from April to October is the best time to visit.',
      customs: 'Balinese culture is deeply religious and artistic. Respect local traditions and dress modestly when visiting temples.',
      currency: 'Indonesian Rupiah (IDR)',
      language: 'Indonesian, Balinese',
    },
  },
];
