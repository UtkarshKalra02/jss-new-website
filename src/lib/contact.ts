import { company } from "@/content/company";

export const telHref = `tel:${company.phoneHref}`;
export const mailHref = `mailto:${company.email}`;

/** Prefilled WhatsApp deep link. Keeps the 5-minute response path open. */
export function whatsappHref(message?: string) {
  const text = message ?? defaultWhatsappMessage();
  return `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(text)}`;
}

export function defaultWhatsappMessage(context?: string) {
  return context
    ? `Hello JSS The Print Zone — I'd like to discuss a packaging requirement for ${context}.`
    : "Hello JSS The Print Zone — I'd like to discuss a packaging requirement.";
}

export const fullAddress = `${company.address.street}, ${company.address.locality}, ${company.address.city} ${company.address.postalCode}`;

/**
 * "Get directions" link.
 *
 * `query_place_id` pins this to the company's actual Google Business Profile
 * rather than letting Maps guess from the address text. Okhla Phase-II has
 * several hundred DSIDC sheds and a text search lands on the wrong one often
 * enough to matter; the Place ID cannot be ambiguous. The text query is still
 * sent because Maps uses it for the label before the place resolves.
 */
export const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${company.name}, ${fullAddress}`
)}&query_place_id=${company.googleBusinessProfile.placeId}`;

/**
 * The Business Profile itself, in canonical Place ID form.
 *
 * Used in structured data as `hasMap` and `sameAs`. This is the single
 * strongest statement the website can make that it and that listing are the
 * same business — which is what lets reviews, photos and category signals on
 * the listing reinforce the site rather than compete with it.
 */
export const googleListingHref = `https://www.google.com/maps/place/?q=place_id:${company.googleBusinessProfile.placeId}`;
