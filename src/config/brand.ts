// ─────────────────────────────────────────────────
//  CRAFT SHERINZ — Brand Config
//  Change WA_NUMBER to update all WhatsApp links
// ─────────────────────────────────────────────────

export const BRAND = {
  name: "Craft Sherinz",
  tagline: "Handmade happiness for every occasion",
  location: "Thennala, Malappuram, Kerala",
  delivery: "Delivering across Kerala",
  instagram: "https://instagram.com/craftsherinz", // update with real handle
} as const;

/** WhatsApp number with country code — no spaces, no + */
export const WA_NUMBER = "919999999999";

/** Build a wa.me link with a pre-filled message */
export function waLink(message: string): string {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
}

/** Generic "hi I want to order" link */
export const WA_GENERIC = waLink(
  "Hi Craft Sherinz! 🎀 I'd love to place a custom gift order. Can you help me?"
);

/** Per-product link */
export function waProductLink(productName: string): string {
  return waLink(
    `Hi Craft Sherinz! 🎀 I'm interested in a *${productName}*. Can you share more details and pricing?`
  );
}
