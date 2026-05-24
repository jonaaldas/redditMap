// A Pin is a Reddit post that has been geo-tagged via the gazetteer.
// Stored in Devvit redis as JSON, served to the iframe over /api/pins.

export type Pin = {
  postId: string;       // T3 id (e.g. t3_abc123)
  title: string;
  permalink: string;    // path on reddit.com, e.g. /r/AskNYC/comments/.../...
  upvotes: number;
  numComments: number;
  createdUtc: number;   // seconds since epoch
  hood: string;         // matched neighborhood name (or place_name from LLM)
  lat: number;
  lng: number;
  /** Which city the venue was matched against (shortName). Optional. */
  city?: string;
};

export type PinsResponse = { pins: Pin[] };
