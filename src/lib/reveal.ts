// Spread onto any element to fade it up when it scrolls into view.
// The animation itself lives in components/layout/ScrollReveal.tsx.
export const reveal = (delay = 0) => ({
  "data-reveal": "",
  ...(delay ? { "data-delay": String(delay) } : {}),
});
