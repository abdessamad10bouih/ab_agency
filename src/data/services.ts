export type Service = { title: string; text: string };

export const serviceGroups: { name: string; items: Service[] }[] = [
  {
    name: "Content & social",
    items: [
      { title: "Scripts & hooks", text: "Short-form scripts written to be watched, not skipped — for Reels, TikTok and Shorts." },
      { title: "Content strategy", text: "What to post, why, and how every piece moves your brand toward growth." },
      { title: "Social media management", text: "Planning, publishing, community management and monthly KPI reports across IG, TikTok, LinkedIn and Facebook." },
      { title: "Video editing", text: "Raw footage and podcasts turned into hook-first clips with animated captions." },
      { title: "Content combo", text: "AI + human video content every month — 8 to 12 videos, planned, scripted and delivered." },
      { title: "UGC videos", text: "Real creator UGC and AI UGC videos that feel native to the feed and sell your product." },
      { title: "AI visuals", text: "Realistic product images and campaign visuals — without the cost of a photoshoot." },
    ],
  },
  {
    name: "Websites & AI",
    items: [
      { title: "WordPress & landing pages", text: "Clean, fast 5–8 page websites and landing pages built to convert visitors." },
      { title: "Custom websites", text: "Custom-built, animated websites in Next.js, designed around your brand and your audience." },
      { title: "E-commerce", text: "Online stores on WooCommerce or Shopify, ready to sell from day one." },
      { title: "SaaS & web app MVPs", text: "From idea to a working product — we design and build your first version." },
      { title: "AI agents", text: "WhatsApp and website bots that answer, qualify and convert your customers 24/7 — with hosting and monthly updates." },
      { title: "SEO", text: "Local and monthly SEO so the right people find you on Google." },
      { title: "Website maintenance & hosting", text: "We keep your site fast, secure, updated and online — so you don’t have to." },
    ],
  },
];

export const processSteps = [
  { title: "Discover", text: "We learn your brand, your audience and what they actually care about." },
  { title: "Strategize", text: "A clear content plan: pillars, formats, hooks and posting rhythm." },
  { title: "Create", text: "Scripts, videos, designs and AI visuals — produced and polished." },
  { title: "Grow", text: "We track the numbers, learn what works and double down." },
];

export const reasons: { icon: "pen" | "chart" | "zap"; title: string; text: string }[] = [
  { icon: "pen", title: "Writing first", text: "Great content starts with the script. We obsess over the first 3 seconds." },
  { icon: "chart", title: "Results you can see", text: "We measure views, engagement and growth — not just “nice posts”." },
  { icon: "zap", title: "Faster with AI", text: "AI visuals, AI agents and smart workflows — more done, faster, at a lower cost." },
];
