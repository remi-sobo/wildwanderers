/**
 * Wild Wanderers Kids (/kids). Decided Dec 10 with Gabe: kids fitness,
 * pop-up style, outdoors. Two groups: ages 3 to 5 on Thursdays at 11 AM
 * (30 minutes, $25 a session) and kindergarten to 2nd grade on Saturdays at
 * 11 AM (Remi, Dec 10). Each group keeps the same day and time every week; only the park
 * changes, always in Palo Alto or Menlo Park (Remi, Dec 10). Parents join a
 * list and the week's park comes by email.
 *
 * Guardrails held here:
 *  - Facts only from the Dec 10 meeting. The K to 2nd price and length are
 *    not set yet, so the page does not state them.
 *  - The location never appears on the site; it travels only by email.
 *  - A parent stays for every session. No eligibility, safety, or
 *    credential claims beyond what Gabe has confirmed (certified, 20 years
 *    coaching, school and camp work with kids).
 *  - Plain voice: no em dashes, no exclamation marks.
 */
import type { HeadlineLine } from "@/content/home";

export type KidsGroup = "kids_3to5" | "kids_k2";

export const kidsCopy = {
  hero: {
    eyebrow: "Wild Wanderers Kids",
    headline: [
      [{ text: "Run, climb, play." }],
      [{ text: "Outside with Coach Gabe.", em: true }],
    ] as HeadlineLine[],
    sub: "Pop-up movement sessions for little kids at parks in Palo Alto and Menlo Park. Same day and time every week. Join the list and the week's park comes by email.",
  },
  groupsTitle: "Two groups",
  groups: [
    {
      key: "kids_3to5" as KidsGroup,
      title: "Ages 3 to 5",
      details: [
        { label: "When", value: "Thursdays, 11:00 AM" },
        { label: "Length", value: "30 minutes" },
        { label: "Price", value: "$25 a session" },
      ],
      body: "Running games, balance, jumping, and a lot of play. Short enough to hold their attention, and there's a playground nearby for after.",
    },
    {
      key: "kids_k2" as KidsGroup,
      title: "Kindergarten to 2nd grade",
      details: [
        { label: "When", value: "Saturdays, 11:00 AM" },
        { label: "Length", value: "Shared in the email before the first one" },
        { label: "Price", value: "Shared in the email before the first one" },
      ],
      body: "Quick feet, ladders, tag games, and team challenges. The fun stays first, and they get faster and stronger along the way.",
    },
  ],
  howTitle: "How the kids list works",
  howSteps: [
    "Join the list and pick your child's group.",
    "Each group meets on the same day and time every week. Only the park changes.",
    "Before each session, an email tells you which park.",
    "RSVP from that email so Gabe knows who's coming.",
  ],
  parentsTitle: "For parents",
  parents: [
    { label: "Stay close", value: "A parent or guardian stays at the park for the whole session." },
    { label: "Waiver", value: "A parent signs one at the first session." },
    { label: "Bring", value: "Water, sneakers, and clothes that can get dirty." },
    { label: "Location", value: "A park in Palo Alto or Menlo Park. The week's park is only shared by email." },
  ],
  why: {
    eyebrow: "Why Gabe",
    headline: [[{ text: "Kids are " }, { text: "his sweet spot.", em: true }]] as HeadlineLine[],
    body: "Gabe is a certified trainer with 20 years of coaching. He grew up on the Baylands and has spent years working with kids at schools and camps. He keeps it simple: move, play, and get outside together. The kids have fun, and they get stronger without noticing.",
  },
  form: {
    headline: "Join the kids list.",
    nameLabel: "Your name",
    emailLabel: "Email",
    phoneLabel: "Phone (optional)",
    groupLabel: "Your child's group",
    groupHint: "Pick one or both.",
    groups: [
      { value: "kids_3to5" as KidsGroup, label: "Ages 3 to 5" },
      { value: "kids_k2" as KidsGroup, label: "K to 2nd grade" },
    ],
    submit: "Join the kids list",
    sending: "Sending...",
    note: "You're joining the Wild Wanderers Kids list. We'll email you about kids sessions, and you can unsubscribe any time.",
    errors: {
      name: "Please add your name.",
      email: "Please check your email address.",
      group: "Pick at least one group.",
    },
  },
  success: {
    eyebrow: "On the list",
    headline: (firstName: string) => `You're on the kids list, ${firstName}.`,
    body: "Watch your inbox for the first session.",
    reset: "Add someone else",
  },
  cta: {
    headline: [[{ text: "See you " }, { text: "at the park.", em: true }]] as HeadlineLine[],
    body: "Join the kids list and the first date comes by email.",
    primary: { label: "Join the kids list", href: "/kids#join" },
  },
};
