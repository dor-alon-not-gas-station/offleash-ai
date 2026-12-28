/** All site copy lives here, so wording can change without touching markup. */
interface Site {
  name: string;
  title: string;
  description: string;
  headline: string[];
  intro: string;
  /** Main button. Hidden until it has somewhere real to go. */
  cta?: { label: string; href: string };
  /** `empty` is shown on the blog page until there is a published post. */
  blog: { title: string; description: string; empty: string };
}

export const site: Site = {
  name: "OffLeash AI",
  title: "OffLeash AI",
  description: "OffLeash AI is on its way.",
  headline: ["AI,", "off the", "leash."],
  intro: "OffLeash AI is on its way. We’re just finding our shoes.",
  blog: {
    title: "Blog",
    description: "News and notes from OffLeash AI.",
    empty: "No posts yet. We’re still sniffing around for a good one.",
  },
};
