// Single source of truth for the official wedding event details.
// Update values here rather than editing text across components.

const mapsSearch = (query: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

export const SITE_URL = "https://blessdeon2026.vercel.app";

export const HASHTAG = "BlessDeon 2026";

export const wedding = {
  bride: "Blessing Gabriel",
  groom: "Gideon Ihieve",
  dateLabel: "Wednesday, 23 December 2026",
  // Church service start, West Africa Time (UTC+1). Used by the countdown.
  ceremonyStartISO: "2026-12-23T10:00:00+01:00",
  church: {
    time: "10:00 AM",
    name: "RCCG Christ The Life Parish",
    address: "John Agaba Street, Agwan-Tiv, Apo Resettlement, Abuja, FCT, Nigeria",
    mapUrl: mapsSearch(
      "RCCG Christ The Life Parish, John Agaba Street, Agwan-Tiv, Apo Resettlement, Abuja"
    ),
  },
  reception: {
    timing: "Immediately after the church service",
    name: "Hotel De Bently",
    address: "892 Ngozi Okonjo-Iweala Way, Utako, Abuja, Nigeria",
    mapUrl: mapsSearch("Hotel De Bently, 892 Ngozi Okonjo-Iweala Way, Utako, Abuja"),
  },
  rsvpPhones: ["08057605778", "08073552084"],
} as const;
