export const SITE_CONFIG = {
  name: "Emiel Bloem",
  firstName: "Emiel",
  lastName: "Bloem",
  roleLine: "Full-Stack Engineer",
  subtitle:
    "Specialising in AI, from developer tooling to AI‑powered applications.",
  brand: "bloem.dev",
  description:
    "I’m Emiel Bloem, a full-stack engineer from Assen specialising in AI. I build web platforms for the Dutch government and share my Drupal modules and side projects here.",
};

export const drupalGit = {
  id: "drupal-git",
  label: "Drupal Git",
  href: "https://git.drupalcode.org/emielb",
  hint: "emielb",
} as const;

export const SOCIAL = [
  drupalGit,
  {
    id: "github",
    label: "GitHub",
    href: "https://github.com/Bethamil",
    hint: "Bethamil",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/emiel-bloem-01239261",
    hint: "Emiel Bloem",
  },
  {
    id: "drupal",
    label: "Drupal",
    href: "https://www.drupal.org/u/emielb",
    hint: "emielb",
  },
] as const;
