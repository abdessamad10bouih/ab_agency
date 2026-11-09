export type WorkItem = {
  title: string;
  text: string;
  tag: string;
  video?: string;
  image?: string;
  poster?: string;
  alt?: string;
};

export const work: WorkItem[] = [
  {
    title: "Raeda",
    text: "Arabic motion content making AI simple for women entrepreneurs.",
    tag: "Motion",
    video: "/v/raeda.mp4",
    poster: "/v/raeda.jpg",
  },
  {
    title: "Elegant Saray",
    text: "Real estate video content for the Dubai market, built to generate leads.",
    tag: "Video",
    video: "/v/saray.mp4",
    poster: "/v/saray.jpg",
  },
  {
    title: "Elegant Saray",
    text: "Market news posts that position the brand as the Dubai expert.",
    tag: "Social",
    image: "/img/dubai.jpg",
    alt: "Dubai real estate news post",
  },
  {
    title: "Hôtel Carré Vieux Port",
    text: "Warm, on-brand social posts for a Marseille hotel.",
    tag: "Social",
    image: "/img/hotel.jpg",
    alt: "Hotel brand post",
  },
  {
    title: "AI UGC",
    text: "Realistic UGC-style product video — no shoot, no studio.",
    tag: "AI",
    video: "/v/aiugc.mp4",
    poster: "/v/aiugc.jpg",
  },
];

export type AiItem = { src: string; poster?: string; alt: string; label: string };

export const aiItems: AiItem[] = [
  { src: "/img/benefit.jpg", alt: "Mascara campaign visual", label: "100% AI-generated" },
  { src: "/v/aiugc.mp4", poster: "/v/aiugc.jpg", alt: "UGC-style product video", label: "100% AI-generated video" },
  { src: "/img/serum.jpg", alt: "Serum product visual", label: "100% AI-generated" },
  { src: "/img/moroccanoil.jpg", alt: "Body lotion UGC visual", label: "100% AI-generated" },
];
