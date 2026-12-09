import type { SocialLink } from "@/types/content";

/**
 * EDIT ME: your identity and contact details.
 * Empty strings show an honest "not published yet" state on the site.
 */
export const site = {
  brand: "NoL",
  category: "Independent Personal Technology Brand",
  position: "Independent Technology Builder",
  tagline: "Building digital systems for the next computing era.",
  description:
    "NoL is an independent technology brand documenting real work and learning across software, security, cryptography, quantum computing and AI.",
  introduction:
    "NoL is where I build, study and document. It is an early-stage, independent effort to develop real engineering capability in public, one project and one note at a time.",

  /** Your public name, for example "Your Name". */
  publicName: "",
  /** Short biography. Each string is one paragraph. */
  biography: [] as string[],
  /** Public contact email. */
  email: "",
  /** Only used if NEXT_PUBLIC_SITE_URL is not set. Example: "https://example.com" */
  domain: "",

  socials: [
    { label: "GitHub", url: "" },
    { label: "LinkedIn", url: "" },
    { label: "X", url: "" },
  ] as SocialLink[],
};
