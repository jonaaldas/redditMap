export type CategoryKey = 'food' | 'safety' | 'gems' | 'cowork' | 'tips' | 'events';
export type FilterKey = CategoryKey | 'all';

export interface Thread {
  title: string;
  subreddit: string;
  upvotes: number;
  comments: number;
  time_ago: string;
  snippet: string;
  tag: CategoryKey;
  place_name?: string;
  lat: number;
  lng: number;
  permalink?: string;
}

export interface Hood {
  n: string;
  lat: number;
  lng: number;
}

export interface City {
  c: [number, number];
  z: number;
  subs: string[];
  bbox: string;
  /** [latLo, latHi, lngLo, lngHi] — used for validating LLM-returned coords. */
  bboxBounds: readonly [number, number, number, number];
  hoods: Hood[];
}

export type CityName =
  | 'San Francisco'
  | 'New York City'
  | 'Bogotá'
  | 'Quito'
  | 'Lima'
  | 'London'
  | 'Barcelona';

/**
 * Generic city shape used by the dynamic picker. Comes from a geocoder
 * (Nominatim) rather than the hardcoded CITIES record, so the name is a
 * free-form string and there's no curated hood list.
 *
 * `bbox` is [south, west, north, east] in decimal degrees.
 */
export type MapCity = {
  name: string;            // display label, e.g. "Quito, Pichincha, Ecuador"
  shortName: string;       // first segment, e.g. "Quito"
  lat: number;
  lng: number;
  bbox: [number, number, number, number];
};
