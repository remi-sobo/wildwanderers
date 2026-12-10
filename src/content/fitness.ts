/**
 * Wild Wanderers Fitness copy. Words are data so edits never touch components.
 *
 * Same brand, same person, different buyer: this section sells an adult on
 * Gabe. Voice is plain and direct: no em dashes, no exclamation marks, no
 * slogan constructions, never a client framed as broken.
 *
 * Guardrails held in the copy, not just the components:
 *  - Scope: Gabe is a fitness trainer, not a doctor, dietitian, or mental
 *    health professional. Food and the mental side read as guidance and
 *    habits, never treatment, diagnosis, or a medical or meal plan.
 *  - Proof: no invented testimonials, names, numbers, or before-and-afters.
 *  - Pricing: no fitness prices anywhere on the site (decided Oct 5). The
 *    only number is the $25 Sunday pop-up.
 */
import { listCopy, type Cta, type HeadlineLine } from "@/content/home";

// ===========================================================================
// v2 (October 2026 handoff). Copy is verbatim from the approved prototypes.
// Four tabs now: Overview, Training Options (replaces Offers), About Gabe, and
// Pop-Ups. Decided Oct 5: no fitness prices anywhere on the site; the only
// number is the $25 pop-up. The testimonial section is gone. Gabe confirmed
// the open items Oct 6: certified, 20 years coaching, and the pop-ups start
// at 8. Nov 25: pop-ups moved from Saturday to Sunday and live at /popups.
// ===========================================================================

export const fitnessTabItems = [
  { label: "Overview", href: "/fitness" },
  { label: "Training Options", href: "/fitness/training-options" },
  { label: "About Gabe", href: "/fitness/about" },
  { label: "Sunday Pop-Ups", href: "/popups" },
  { label: "For Companies", href: "/companies" },
] as const;

// The two announced pop-up Sundays, display only. After these, add no more
// hardcoded dates: pop-ups run about monthly and the dates travel by email,
// so the site never goes stale.
export const popupDates: { month: string; day: string; note?: string }[] = [
  { month: "Dec", day: "6" },
  { month: "Dec", day: "20", note: "Christmas edition" },
];

// The closing band every fitness page shares.
export const consultCta = {
  headline: [[{ text: "Book a free " }, { text: "fitness consult.", em: true }]] as HeadlineLine[],
  body: "Tell Gabe what you're looking for. He'll follow up to talk through your goals and the best way to start.",
  primary: { label: "Book a free consult", href: "/free-session" } as Cta,
};

export const fitnessCopy = {
  hero: {
    eyebrow: "Wild Wanderers Fitness",
    headline: [
      [{ text: "Personal training and wellness coaching " }, { text: "for busy adults.", em: true }],
    ] as HeadlineLine[],
    sub: "One-on-one training, small-group training, and six-month coaching with Gabe on the Peninsula.",
    tagline: "Strong for the long haul.",
    primary: { label: "Book a free consult", href: "/free-session" } as Cta,
    photo: "/photos/gabe-training-outdoor.jpg",
    photoAlt: "Gabe driving a knee up against a cable machine, training outdoors in the sun",
  },
  // Dec 4: The Grizzly, a free follow-along workout on YouTube.
  grizzly: {
    eyebrow: "Start with The Grizzly",
    headline: [[{ text: "A free 30-minute workout. " }, { text: "Outside.", em: true }]] as HeadlineLine[],
    body: "Thirty minutes, no equipment, out in the open air. 3 rounds, 3 moves each, 45 seconds on and 15 off. The timer and what's up next are on screen, so just press play and follow Gabe.",
    video: {
      id: "AzbbhH12JNc",
      title: "The Grizzly, a 30-minute outdoor workout with Coach Gabe",
      poster: "/video/posters/the-grizzly.jpg",
      duration: "29:33",
    },
    link: { label: "Train with Gabe in person at a Sunday pop-up", href: "/popups" } as Cta,
  },
  inMotion: {
    eyebrow: "In Motion",
    headline: [[{ text: "This is what the work " }, { text: "looks like.", em: true }]] as HeadlineLine[],
    pause: "Pause clips",
    play: "Play clips",
    clips: [
      { src: "/video/ladder.mp4", poster: "/video/ladder-poster.jpg", title: "Agility ladder", alt: "Gabe running quick feet through an agility ladder on an open dirt field" },
      { src: "/video/sled-push.mp4", poster: "/video/sled-push-poster.jpg", title: "Sled push", alt: "Gabe driving a weighted sled across turf at golden hour" },
      { src: "/video/boxing.mp4", poster: "/video/boxing-poster.jpg", title: "Boxing training", alt: "Gabe coaching a client through boxing training" },
      { src: "/video/track-sprints.mp4", poster: "/video/track-sprints-poster.jpg", title: "Track sprints", alt: "Gabe sprinting down a track lane at sunset" },
    ],
  },
  options: {
    eyebrow: "Training options",
    headline: [[{ text: "Three ways to train " }, { text: "with Gabe.", em: true }]] as HeadlineLine[],
    items: [
      { name: "One-on-one training", line: "Private sessions with Gabe, built around your goals and schedule." },
      { name: "Small-group training", line: "Train with a few other people, or bring your own group." },
      { name: "Wellness coaching", line: "Six months of training, eating guidance, habits, and check-ins." },
    ],
    note: "Plans and pricing come after your free first session.",
    link: { label: "Compare training options", href: "/fitness/training-options" } as Cta,
  },
  whoFor: {
    eyebrow: "Who it's for",
    headline: [[{ text: "Who the coaching " }, { text: "is for.", em: true }]] as HeadlineLine[],
    body: "Gabe works with adults who have a job, a family, and not much spare time, and who want to get stronger and stay consistent. You don't need to be fit to start. He'll build the plan around where you are now and the schedule you actually have.",
    photo: "/photos/gabe-training-turf.jpg",
    photoAlt: "Gabe in a low crawl position on turf, hands planted, mid-drill",
  },
  saturday: {
    eyebrow: "Sunday pop-ups",
    headline: [
      [{ text: "A real workout. Outside." }],
      [{ text: "Somewhere good.", em: true }],
    ] as HeadlineLine[],
    body: "Group workouts on Sundays, about monthly. All levels. $25 a session.",
    cta: { label: "Join the pop-up list", href: "/popups" } as Cta,
  },
  gabe: {
    eyebrow: "Your coach",
    name: "Gabe Brewer",
    body: "Certified fitness trainer based on the Peninsula, with 20 years of coaching. Gabe coaches strength, movement, and everyday habits, in person and outdoors.",
    link: { label: "About Gabe", href: "/fitness/about" } as Cta,
    photo: "/photos/gabe-sierra-selfie.jpg",
    photoAlt: "Gabe smiling on a high Sierra slope",
  },
  cta: consultCta,
};

export const trainingOptionsCopy = {
  hero: {
    eyebrow: "Fitness",
    headline: [[{ text: "Training " }, { text: "options.", em: true }]] as HeadlineLine[],
    sub: "Three ways to train with Gabe on the Peninsula. Every option starts with a free consult.",
  },
  labels: { bestFor: "Best for", get: "What you get", pricing: "Plans and pricing" },
  pricingLine: "Plans and pricing come after your free first session, built around your goals.",
  items: [
    { name: "One-on-one training", bestFor: "People who want a plan built around their own body, goals, and schedule.", get: "Private sessions with Gabe on the Peninsula, indoors or outdoors. Strength, movement, and form coaching at your pace." },
    { name: "Small-group training", bestFor: "Friends, family, or coworkers who want to train together, or anyone who likes working out with others.", get: "Semi-private sessions with a few people. The same coaching at a lower cost per person." },
    { name: "Wellness coaching", bestFor: "Anyone who wants help with training, eating habits, and consistency over a longer stretch.", get: "Six months of coaching: a personal training plan, eating guidance, habit goals, and regular check-ins." },
  ],
  packagesLine:
    "Packages are available. Ask about them during your consult. Your plan, habits, and check-ins live in the Wild Wanderers app.",
  cta: { label: "Book a free consult", href: "/free-session" } as Cta,
  faq: {
    eyebrow: "Questions",
    headline: [[{ text: "Common " }, { text: "questions.", em: true }]] as HeadlineLine[],
    items: [
      { q: "Do I need to be fit already?", a: "No. Gabe starts where you are and builds from there." },
      { q: "Where do we train?", a: "In person on the Peninsula, and outdoors when it makes sense. Between sessions, your plan lives in the Wild Wanderers app." },
      { q: "Is this only for adults?", a: "Mainly, yes. Gabe also works with families and teens, so reach out if that's what you're looking for." },
      { q: "Is the eating guidance a diet or a meal plan?", a: "No. It's guidance toward healthier habits around food, not a medical or dietary prescription. For anything medical, talk to your doctor." },
      { q: "How long is the commitment?", a: "Wellness coaching runs six months. One-on-one and small-group training can be booked by the session or as a package." },
    ],
  },
  closing: consultCta,
};

export const fitnessAboutCopy = {
  hero: {
    eyebrow: "About Gabe",
    headline: [[{ text: "Meet " }, { text: "Gabe.", em: true }]] as HeadlineLine[],
    sub: "Certified fitness trainer and coach on the Peninsula.",
  },
  photo: "/photos/gabe-sierra-selfie.jpg",
  photoAlt: "Gabe smiling on a high Sierra scree slope with a snowfield behind him",
  blocks: [
    {
      title: "Qualifications and experience",
      body: "Gabe is a certified fitness trainer. He grew up as an athlete and has been coaching for 20 years.",
    },
    {
      title: "What he coaches",
      body: "Strength, movement, and conditioning, plus the everyday habits around eating and rest that help you stay consistent.",
    },
    {
      title: "How he works",
      body: "In person on the Peninsula, and outdoors when it makes sense. He starts with where you are today and builds a plan you can keep up with your job and family.",
    },
  ],
  scope: {
    title: "Scope",
    body: "Gabe is a fitness trainer, not a doctor, dietitian, or mental health professional. He offers guidance on training and healthy habits, not medical, dietary, or mental health treatment. For medical questions, talk to your doctor.",
  },
  process: {
    eyebrow: "Wellness coaching",
    headline: [[{ text: "The six-month " }, { text: "process.", em: true }]] as HeadlineLine[],
    steps: [
      { time: "Week one", title: "Assessment", body: "You and Gabe go over your history, schedule, goals, and what has and hasn't worked before." },
      { time: "After the assessment", title: "Your plan", body: "You get a training plan, eating guidance, and two or three habits to work on." },
      { time: "Every couple of weeks", title: "Check-ins", body: "You meet to review progress and adjust the plan as your schedule and goals change." },
      { time: "Month six", title: "Wrap-up", body: "You review the six months together and set you up to keep going on your own." },
    ],
  },
  cta: consultCta,
};

// Sunday Pop-Ups (/popups). The list page has one job: join the list. The
// location never appears on the site; the email before each pop-up is the
// only place it goes. The export keeps its old name so the diff stays small.
export const saturdayCopy = {
  hero: {
    eyebrow: "Sunday pop-ups",
    headline: [
      [{ text: "A real workout. Outside." }],
      [{ text: "Somewhere good.", em: true }],
    ] as HeadlineLine[],
    sub: "Group workouts with Gabe on Sundays, about monthly. All levels welcome. $25 a session.",
  },
  datesTitle: "Dates",
  details: [
    { label: "Time", value: "8:00–9:30am" },
    { label: "Level", value: "All levels. Every exercise can be scaled." },
    { label: "Price", value: "$25 per session. Bring two friends and yours is free." },
    { label: "Dates", value: "Sunday, Dec 6 and Sunday, Dec 20. After that, about monthly. Dates come by email." },
    { label: "Location", value: "Outdoors on the Peninsula. Only ever shared by email." },
    { label: "Ages", value: "10 and up, with a parent." },
    { label: "Waiver", value: "Signed at check-in." },
  ],
  howTitle: "How the pop-up list works",
  howSteps: [
    "Join the list with your name and email.",
    "Before each pop-up, an email arrives with the date, time, and the spot.",
    "RSVP from that email so Gabe knows you're coming. The email includes a calendar invite.",
  ],
  locationNote: "The location is only ever shared by email.",
  // Recap of the last pop-up on YouTube (unlisted). Adults only on camera; family stays off it.
  recap: {
    eyebrow: "Last pop-up",
    headline: "Sunday, Dec 6",
    sub: "Here's a look at our Dec 6 pop-up. The next one is Sunday, Dec 20.",
    youtubeId: "0TI-Ih06RjM",
    title: "Sunday Pop-Up Recap, December 6",
    poster: "/video/posters/popup-dec6.jpg",
    duration: "1:19",
  },
  offer: {
    price: "$25",
    unit: "per session",
    line: "Bring two friends and your session is free.",
  },
  form: {
    headline: "Become a Wild Wanderer. Join the pop-up list.",
    nameLabel: "Your name",
    emailLabel: "Email",
    phoneLabel: "Phone (optional)",
    submit: "Join the pop-up list",
    sending: "Sending...",
    note: listCopy.popupNote,
    errors: {
      name: "Please add your name.",
      email: "Please check your email address.",
    },
  },
  success: {
    eyebrow: "On the list",
    // "You're on the list, {first name}."
    headline: (firstName: string) => `You're on the list, ${firstName}.`,
    body: "Watch your inbox before the next pop-up.",
    reset: "Add someone else",
  },
};

// The free consult (/free-session). Form first, then what happens next.
// Interest values match the app's lead_interest enum.
export const freeSessionCopy = {
  hero: {
    eyebrow: "Fitness",
    headline: [[{ text: "Book a free" }], [{ text: "fitness consult.", em: true }]] as HeadlineLine[],
    sub: "Tell Gabe what you're looking for. He'll follow up to talk through your goals and the best way to start.",
  },
  next: {
    eyebrow: "After you send this",
    headline: [[{ text: "What happens " }, { text: "next.", em: true }]] as HeadlineLine[],
    items: [
      { title: "Gabe follows up", body: "He'll reach out by email or phone to set up a time to talk." },
      { title: "You talk through your goals", body: "Where you are now, what you want, and which training option makes sense." },
      { title: "No pressure", body: "The consult is free, whatever you decide." },
    ],
  },
  form: {
    nameLabel: "Your name",
    contactHint: "Email or phone, whichever you'd rather hear back on.",
    emailLabel: "Email",
    phoneLabel: "Phone",
    interestLabel: "What you're interested in",
    interests: [
      { value: "one_on_one", label: "One-on-one training" },
      { value: "small_group", label: "Small-group training" },
      { value: "wellness", label: "Wellness coaching" },
      { value: "company", label: "Workouts for my company" },
    ],
    // Shown when "Workouts for my company" is picked. Stored as interest
    // "other" with these details at the top of the message, so Gabe's app
    // shows them with no schema change.
    company: {
      nameLabel: "Company",
      roleLabel: "Your role",
      rolePlaceholder: "People lead, office manager, founder...",
      sizeLabel: "Team size",
      sizes: ["Under 20", "20 to 50", "50 to 200", "200+"],
      cityLabel: "Office city",
      cityPlaceholder: "Palo Alto, San Mateo...",
      contactHint: "Your work email, and a phone if you'd like a call.",
      messagePlaceholder: "Your space, your office days, and what you'd like for your team.",
    },
    messageLabel: "What's going on",
    optional: "(optional)",
    messagePlaceholder: "What you want to work toward, in a sentence or two.",
    timesLabel: "When you're usually free",
    // Values are what Gabe sees in the app, so they read as plain phrases.
    times: [
      { value: "weekday mornings", label: "Weekday mornings" },
      { value: "weekday afternoons", label: "Weekday afternoons" },
      { value: "weekends", label: "Weekends" },
    ],
    submit: "Request a free consult",
    sending: "Sending...",
    note: "We'll only use this to contact you about training.",
    errors: {
      name: "Add your name so I know who I'm writing to.",
      contact: "Add an email or a phone number.",
      companyName: "Add your company's name.",
      companyRole: "Add your role so Gabe knows who he's talking to.",
      companyEmail: "Add a work email so Gabe can send details.",
    },
    success: {
      eyebrow: "Sent",
      headline: "Thanks. Gabe will be in touch.",
      body: "He reads every request himself and will follow up soon.",
    },
  },
};

// Wild Wanderers for companies (/companies). Dec 10: Gabe brings a weekly
// one-hour group workout to a company's team. No prices on the page, same as
// the rest of fitness (decided Oct 5); rates travel in the one-pager and the
// conversation. Facts here are only what Gabe has confirmed: certified, 20
// years coaching, grew up on the Baylands, runs the Sunday pop-ups.
export const companiesCopy = {
  hero: {
    eyebrow: "Wild Wanderers for companies",
    headline: [
      [{ text: "An hour outside with your team," }],
      [{ text: "once a week.", em: true }],
    ] as HeadlineLine[],
    sub: "Gabe brings a one-hour group workout to your team every week. Bodyweight on your grounds, or he brings the equipment. All levels welcome.",
  },
  detailsTitle: "What it looks like",
  details: [
    { label: "Length", value: "One hour, once a week, on a day your team is in the office." },
    { label: "Where", value: "Outside on your grounds or at a park nearby. A large room works too." },
    { label: "Format", value: "Bodyweight, or Gabe brings the equipment for strength work." },
    { label: "Level", value: "All levels. Every exercise can be scaled, so nobody gets left behind." },
    { label: "Group", value: "Up to about 20 people a session." },
    { label: "Waiver", value: "Each person signs one before their first session." },
  ],
  waysTitle: "Two ways to run it",
  ways: [
    {
      title: "Bodyweight",
      body: "No equipment needed. Squats, lunges, push-ups, core work, and partner drills. It works on a lawn, a parking lot, or a big room.",
    },
    {
      title: "Traveling gym",
      body: "Gabe brings the equipment and sets up on site, for teams that want more strength and conditioning work.",
    },
  ],
  why: {
    eyebrow: "Why Gabe",
    headline: [[{ text: "A coach your team " }, { text: "will look forward to.", em: true }]] as HeadlineLine[],
    body: "Gabe is a certified trainer with 20 years of coaching. He grew up on the Baylands and does his best work outside. He already runs Sunday pop-up workouts on the Peninsula for people of every fitness level, and he coaches the same way at work: patient, clear, and steady week to week.",
  },
  stepsTitle: "How it starts",
  steps: [
    "Start a conversation. Tell Gabe about your team, your space, and your office days.",
    "Try one session. Gabe runs a first workout so your team can see what it's like.",
    "Run a four-week pilot. If it's working, keep going by the season.",
  ],
  recap: {
    eyebrow: "See it in action",
    headline: "A Sunday pop-up, Dec 6",
    sub: "This is a public pop-up, not a company session, but the coaching is the same.",
    youtubeId: "0TI-Ih06RjM",
    title: "Sunday Pop-Up Recap, December 6",
    poster: "/video/posters/popup-dec6.jpg",
    duration: "1:19",
  },
  cta: {
    headline: [[{ text: "Bring Gabe " }, { text: "to your team.", em: true }]] as HeadlineLine[],
    body: "Tell Gabe a little about your company and he'll follow up to set up a first session.",
    primary: { label: "Start a conversation", href: "/free-session?for=company" } as Cta,
  },
};
