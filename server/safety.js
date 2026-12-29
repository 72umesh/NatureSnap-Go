const RISKY =
  /\b(touch(?:ing)?|pluck(?:ing)?|taste|tasting|eat(?:ing)?|squeeze|sniff(?:ing)?|smell(?:ing)?|strok(?:e|ing)|petting|pet\s+(?:it|them|the)|handle|handling|collect(?:ing)?|catch(?:ing)?(?!\s+(?:a\s+)?(?:glimpse|sight))|feed(?:ing)?\s+(?:it|them|the|a|an|some)|pick(?:ing)?\s+(?:up|it|them|some|any|fallen|(?:(?:a|an|the|one|two|three|a\s+few)\s+)?(?:\w+\s+)?(?:leaf|leaves|flowers?|berry|berries|fruit|twig|stone|mushrooms?)))\b/gi;
const NEGATION = /\b(don'?t|do not|never|avoid|without|not|no need to|instead of)\b/i;

export const SAFE_MISSION =
  "Step outside and look for something similar from a safe distance. Notice its shape, colour and texture without touching it.";

export function findRiskyAdvice(text) {
  const source = String(text || "");
  const found = [];

  for (const m of source.matchAll(RISKY)) {
    const before = source
      .slice(Math.max(0, m.index - 30), m.index)
      .split(/[.!?;]/)
      .pop()
      .replace(/\b(?:don['’]?t|do not|never) forget(?: to)?\b/i, "");

    if (!NEGATION.test(before)) {
      found.push(m[0].toLowerCase());
    }
  }

  return found;
}
