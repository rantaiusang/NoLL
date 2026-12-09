
import type { SocialLink } from "@/types/content";

/**
 * NoL — Future Technology Studio
 * Main website identity and public contact information.
 */

export const site = {
  brand: "NoL",

  category: "Future Technology Studio",

  position: "Quantum & Emerging Technology | Digital Engineering",

  tagline: "Exploring Tomorrow. Building Today.",

  description:
    "NoL is an independent technology studio exploring quantum computing, artificial intelligence, and emerging technologies while developing practical digital products and platforms.",

  introduction:
    "We explore the technologies shaping tomorrow and build practical digital solutions for today. From quantum computing and emerging systems to digital engineering and platform development, NoL connects technological exploration with real-world applications.",

  /** Public identity. Leave empty if you prefer to use the NoL brand only. */
  publicName: "",

  /** Add a biography when the public profile is ready. */
  biography: [] as string[],

  /** Public contact email. */
  email: "nol.kontak@gmail.com",

  /** Main website URL. */
  domain: "https://noldevzer.vercel.app",

  /** Only add social profiles that are active and publicly accessible. */
  socials: [
    {
      label: "GitHub",
      url: "https://github.com/rantaiusang",
    },
  ] as SocialLink[],
};
