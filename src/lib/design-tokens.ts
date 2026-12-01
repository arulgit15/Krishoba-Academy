export interface ColorToken {
  name: string;
  token: string;
  hex: string;
  role: string;
  contrastNote: string;
}

export const BRAND_COLOR_TOKENS: readonly ColorToken[] = [
  {
    name: "Warm Ivory",
    token: "--color-ivory",
    hex: "#FAF8F2",
    role: "Primary page canvas (replaces sterile pure white)",
    contrastNote: "13.3:1 with Deep Navy ink",
  },
  {
    name: "Soft Paper",
    token: "--color-paper",
    hex: "#FFFDF8",
    role: "Elevated editorial cards & content blocks",
    contrastNote: "13.9:1 with Deep Navy ink",
  },
  {
    name: "Warm Sand",
    token: "--color-sand",
    hex: "#F1E8D7",
    role: "Alternating section bands & study callouts",
    contrastNote: "11.5:1 with Deep Navy ink",
  },
  {
    name: "Light Academic Blue",
    token: "--color-academic-tint",
    hex: "#EAF1FA",
    role: "TNPSC notice highlights & info surfaces",
    contrastNote: "11.7:1 with Deep Navy ink",
  },
  {
    name: "Deep Navy",
    token: "--color-navy",
    hex: "#183153",
    role: "Primary display headings, footer anchor & high-contrast ink",
    contrastNote: "Primary authoritative ink",
  },
  {
    name: "Academic Blue",
    token: "--color-primary",
    hex: "#2457A7",
    role: "Primary buttons, interactive links & section eyebrows",
    contrastNote: "6.9:1 with Soft Paper text",
  },
  {
    name: "Muted Saffron",
    token: "--color-saffron",
    hex: "#E7A33E",
    role: "Achievement badges, accent rules & energetic highlights",
    contrastNote: "7.4:1 with Deep Navy ink on Saffron",
  },
  {
    name: "Soft Teal",
    token: "--color-teal",
    hex: "#6CABA1",
    role: "Secondary decorative accents & subject tags (pair with #27645B ink)",
    contrastNote: "6.4:1 for Teal Ink (#27645B) on Ivory",
  },
] as const;

export const TYPOGRAPHY_ROLES = [
  {
    role: "Display Serif",
    family: "Source Serif 4 + Noto Sans Tamil",
    className: "type-display",
    usage: "Hero headlines & editorial feature titles",
  },
  {
    role: "Section Heading",
    family: "Source Serif 4 + Noto Sans Tamil",
    className: "type-h2",
    usage: "Major section headers & course/exam page titles",
  },
  {
    role: "Card / Subheading",
    family: "Plus Jakarta Sans + Noto Sans Tamil",
    className: "type-h3",
    usage: "Course cards, faculty names & notification titles",
  },
  {
    role: "Body Copy",
    family: "Plus Jakarta Sans + Noto Sans Tamil",
    className: "type-body",
    usage: "Readable descriptions, eligibility criteria & mixed Tamil-English prose",
  },
  {
    role: "Metadata & Dates",
    family: "Plus Jakarta Sans (tabular-nums)",
    className: "type-meta",
    usage: "Deadlines, vacancy counts, verified dates & breadcrumbs",
  },
] as const;
