/** All site copy lives here, so wording can change without touching markup. */
interface Site {
  name: string;
  title: string;
  description: string;
  headline: string[];
  intro: string;
  /** Main button. Hidden until it has somewhere real to go. */
  cta?: { label: string; href: string };
}

export const site: Site = {
  name: "OffLeash AI",
  title: "OffLeash AI",
  description: "OffLeash AI is on its way.",
  headline: ["AI,", "off the", "leash."],
  intro: "OffLeash AI is on its way. We’re just finding our shoes.",
};
