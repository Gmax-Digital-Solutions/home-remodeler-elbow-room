"use client";

import { site } from "@/config/site";
import { Fit } from "@/components/fit/fit";
import { useTrial } from "./store";

/** The builder's name and city. In the demo, a visitor can swap in their own. */
export function useNames() {
  const trial = useTrial();
  const city = trial.city.trim();
  return {
    company: trial.company.trim() || site.name,
    city: city || site.contact.city,
    area: city ? "and wherever you’ll drive to" : site.area.words,
    renamed: !!trial.company.trim(),
  };
}

/** A sentence from src/content with {company}, {city}, {area}, {phone} and {license} filled in. */
export function Fill({ text }: { text: string }) {
  const { company, city, area } = useNames();
  return text
    .replaceAll("{company}", company)
    .replaceAll("{city}, {area}", area === site.area.words ? `${city}, ${area}` : `${city} ${area}`)
    .replaceAll("{city}", city)
    .replaceAll("{phone}", site.contact.phone)
    .replaceAll("{license}", site.contact.license);
}

/** The logo: the name, squeezed. Point at it and it breathes out. */
export function Wordmark() {
  const { company } = useNames();
  return (
    <span className="logo" data-long={company.length > 16 ? "" : undefined}>
      {company}
    </span>
  );
}

/** The name as wide as the page. */
export function BigName() {
  const { company } = useNames();
  return (
    <Fit as="span" max={1.8} lines={[company]} className="block text-[clamp(90px,15vw,290px)]" />
  );
}

export function DemoNote() {
  const { company, renamed } = useNames();
  const samples = "The people, prices and timings are samples, and the photos are stock.";
  return renamed
    ? `Sample website by ${site.agency.name}, previewed as ${company}. ${samples}`
    : `Sample website by ${site.agency.name}. ${site.name} is a made-up builder. ${samples}`;
}
