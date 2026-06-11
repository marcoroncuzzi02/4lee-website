export interface EventItem {
  id: string;
  title: string;
  date: string; // ISO date, es. "2026-07-18"
  venue: string;
  city: string;
  lineup: string[];
  image: string;
  ticketUrl?: string;
}

export const events: EventItem[] = [
  {
    id: "summer-opening-2026",
    title: "Summer Opening",
    date: "2026-06-21",
    venue: "Circolo Bega",
    city: "Ravenna",
    lineup: ["DJ Marco", "Nina Ross", "Tape Echo"],
    image: "/src/assets/images/event-placeholder-1.jpg",
    ticketUrl: "https://www.instagram.com/4lee.events/",
  },
  {
    id: "midnight-sessions-vol1",
    title: "Midnight Sessions Vol. 1",
    date: "2026-07-18",
    venue: "Hangar 21",
    city: "Bologna",
    lineup: ["Lowkey", "Mara V", "Sundial"],
    image: "/src/assets/images/event-placeholder-2.jpg",
    ticketUrl: "https://www.instagram.com/4lee.events/",
  },
  {
    id: "rooftop-closing",
    title: "Rooftop Closing Party",
    date: "2026-09-05",
    venue: "Terrazza Aurora",
    city: "Rimini",
    lineup: ["DJ Marco", "Coast2Coast"],
    image: "/src/assets/images/event-placeholder-3.jpg",
    ticketUrl: "https://www.instagram.com/4lee.events/",
  },
];
