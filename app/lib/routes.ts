export type RouteRecord = {
  id: string;
  origin: string;
  destination: string;
  name: string;
  referenceUrl?: string;
  active: boolean;
  popular: boolean;
};

export const INITIAL_ROUTES: RouteRecord[] = [
  ["dar-es-salaam-arusha","Dar es Salaam","Arusha"],
  ["arusha-mwanza","Arusha","Mwanza"],
  ["arusha-shinyanga","Arusha","Shinyanga"],
  ["arusha-singida","Arusha","Singida"],
  ["dar-es-salaam-mwanza","Dar es Salaam","Mwanza"],
  ["arusha-dodoma","Arusha","Dodoma"],
  ["arusha-moshi","Arusha","Moshi"],
  ["mwanza-arusha","Mwanza","Arusha"],
  ["mwanza-dar-es-salaam","Mwanza","Dar es Salaam"],
  ["dodoma-arusha","Dodoma","Arusha"],
  ["mbeya-dar-es-salaam","Mbeya","Dar es Salaam"],
  ["moshi-arusha","Moshi","Arusha"],
].map(([id,origin,destination]) => ({
  id,
  origin,
  destination,
  name: `${origin} to ${destination}`,
  active: true,
  popular: ["dar-es-salaam-arusha","arusha-mwanza","mwanza-dar-es-salaam","arusha-moshi"].includes(id),
}));

export type BusService = {
  id: string;
  routeId: string;
  operator: string;
  busName: string;
  registration?: string;
  departureStation: string;
  arrivalStation: string;
  departureTime: string;
  arrivalTime: string;
  fare: number;
  seatsAvailable: number;
  amenities: string[];
  active: boolean;
};

export const INITIAL_SERVICES: BusService[] = [];
