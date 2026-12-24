import { site } from "@/config/site";

/** The rules for the form. The page and the server both use them. */
export const isName = (v: string) => v.trim().length > 0;
export const isPhone = (v: string) =>
  /^[\d\s().+-]+$/.test(v.trim()) && /^1?\d{10}$/.test(v.replace(/\D/g, ""));
export const isZip = (v: string) => /^\d{5}$/.test(v.trim());
/** Is it somewhere you work? */
export const isNear = (v: string) => site.area.zips.some((start) => v.trim().startsWith(start));
