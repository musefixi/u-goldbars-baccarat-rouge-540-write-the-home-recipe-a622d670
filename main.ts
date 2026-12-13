import { mkdirSync, writeFileSync } from "node:fs";

const lines = [
  "Baccarat Rouge 540, Home Edition (not the secret formula - just a respectful nod)",
  "Makes 30 ml eau de parfum, about 18% oils. Gloves on; your kitchen is now Grasse, with worse lighting.",
  "",
  "You need:",
  "- 24.6 ml perfumer's alcohol",
  "- 1.8 ml amberwood-style accord (ambroxan / amber woods)",
  "- 1.2 ml ethyl maltol 10% in alcohol (that spun-sugar glow)",
  "- 0.9 ml hedione / jasmine accord",
  "- 0.6 ml cedarwood oil (Virginia or Atlas)",
  "- 0.45 ml saffron accord, about 9 drops (real saffron costs rent)",
  "- 0.45 ml fir resin / moss accord",
  "- 2 drops bergamot and 1 drop bitter almond accord, optional sparkle",
  "",
  "Method:",
  "1. Add the oils to amber glass, saffron last so you can admire the colour.",
  "2. Top up with alcohol, cap, and shake 30 seconds like it owes you money.",
  "3. Macerate dark and cool for 14-21 days; shake gently every 2-3 days. Sniff at day 7 only for morale.",
  "4. Chill 24 hours, paper-filter if hazy, rest 48 hours, then bottle.",
  "5. Spray once and wait 20 minutes: saffron and jasmine first, then amber-cedar warmth. Two sprays max - this is perfume, not fumigation.",
  "Patch-test first and keep away from flame. If it smells like a luxury hotel lobby, congratulations: home chemistry wins.",
];
const output: string = lines.join("\n");
mkdirSync(process.env.MAKEFUN_OUTPUT_DIR || "/output", { recursive: true });
writeFileSync((process.env.MAKEFUN_OUTPUT_DIR || "/output") + "/entry.txt", output, "utf8");
process.stdout.write(output);
