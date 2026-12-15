// src/constants/index.jsx
/**
 * Core data definitions for the Axel AI site.
 * Only exports plain constants, no React components,
 * so Fast Refresh stays happy.
 */

export const navLinks = [
  { id: "product", label: "Product" },
  { id: "who", label: "Who it's for" },
  { id: "pricing", label: "Pricing" },
  { id: "faq", label: "FAQ" },
];

export const tourViews = [
  {
    id: "chat",
    label: "Chat",
    title: "One thread from question to finished work",
    text: "Ask in plain language. Axel answers from your own project, not the open web, and lists the decisions it found so you can check them.",
    filters: ["Project", "Docs", "Meeting notes", "Summaries"],
  },
  {
    id: "video",
    label: "Video",
    title: "A 40-minute recording, five posts by lunch",
    text: "Axel finds the strong moments, trims them, writes captions and exports every clip in the format you picked. No timeline, no scrubbing.",
    filters: ["Clips", "Captions", "Exports"],
  },
  {
    id: "plan",
    label: "Plan",
    title: "A launch plan you can assign today",
    text: "A rough goal becomes a checklist with owners and due dates. Axel keeps it up to date as the work lands, so the plan stays true.",
    filters: ["Checklist", "Owners", "Due dates"],
  },
];

export const askAxel = [
  {
    id: "0",
    question: "How do I invite my team?",
    answer:
      "Go to your dashboard, then Team Settings, then Invite Members. Each user gets their own secure access credentials.",
  },
  {
    id: "1",
    question: "Is my data encrypted?",
    answer:
      "Yes. Encryption protocols protect your work and your customers' data, and nothing is deleted without your explicit permission.",
  },
  {
    id: "2",
    question: "Which platforms does Axel run on?",
    answer:
      "iOS, Android, Windows and Web. It is one account, and your projects stay in sync across all four.",
  },
  {
    id: "3",
    question: "Can I upgrade my plan?",
    answer:
      "Absolutely. Plan upgrades are instant and pro-rated to ensure cost efficiency.",
  },
  {
    id: "4",
    question: "How often do you ship new features?",
    answer:
      "We deploy improvements weekly and roll out major feature updates every quarter, based on roadmap priorities and customer feedback.",
  },
  {
    id: "5",
    question: "Do you offer corporate plans?",
    answer:
      "Yes. Tailored enterprise plans include SSO, an SLA, onboarding assistance and volume discounts. Contact sales for details.",
  },
];

export const steps = [
  {
    id: "0",
    title: "Connect your tools",
    text: "Plug in the apps you already use, or start from a ready-made template.",
  },
  {
    id: "1",
    title: "Tell Axel what to do",
    text: "Describe the outcome in plain language, or pick a workflow and adjust it.",
  },
  {
    id: "2",
    title: "Review and ship",
    text: "Check the result, approve it, and Axel handles the rest, from start to finish.",
  },
];

export const faq = [
  {
    id: "1",
    question: "Can I integrate Axel AI with other platforms?",
    answer:
      "Yes. Axel supports integrations with major platforms through APIs, webhooks, and third-party connectors like Zapier and Make.",
  },
  {
    id: "2",
    question: "How often do you release new features?",
    answer:
      "We deploy improvements weekly and roll out major feature updates every quarter, based on roadmap priorities and customer feedback.",
  },
  {
    id: "3",
    question: "What is your refund policy?",
    answer:
      "We offer a 14-day money-back guarantee on all paid plans. No questions asked.",
  },
  {
    id: "4",
    question: "Do you offer corporate plans?",
    answer:
      "Yes. We offer tailored enterprise plans with SSO, SLA, onboarding assistance, and volume discounts. Contact sales for details.",
  },
  {
    id: "5",
    question: "What happens when I run out of storage?",
    answer:
      "You will be notified proactively and can upgrade or archive files. Axel never deletes your data without explicit permission.",
  },
  {
    id: "6",
    question: "Can I upgrade my plan at any time?",
    answer:
      "Absolutely. Plan upgrades are instant and pro-rated to ensure cost efficiency.",
  },
  {
    id: "7",
    question: "How do I invite my team?",
    answer:
      "Go to your dashboard, then Team Settings, then Invite Members. Each user gets their own secure access credentials.",
  },
  {
    id: "8",
    question: "Do you offer training for teams?",
    answer:
      "Yes. We provide both self-serve tutorials and live training sessions for teams of all sizes.",
  },
  {
    id: "9",
    question: "I am locked out of my account, what now?",
    answer:
      "Click Forgot Password on the login screen. If you are still locked out, contact support via chat or email.",
  },
];

export const plans = [
  {
    id: "0",
    title: "Core",
    caption: "Best for solo creators",
    priceMonthly: 19,
    priceYearly: 12,
    features: [
      "100 MB cloud storage",
      "100+ prompt templates",
      "5 projects",
      "24/7 support",
    ],
  },
  {
    id: "1",
    title: "Overdrive",
    caption: "Most popular plan",
    priceMonthly: 79,
    priceYearly: 59,
    features: [
      "All Core features",
      "1 TB additional storage",
      "Unlimited projects",
      "Advanced analytics",
    ],
  },
  {
    id: "2",
    title: "Team",
    caption: "Optimized for teams",
    priceMonthly: 39,
    priceYearly: 29,
    features: [
      "All Overdrive features",
      "10 TB additional storage",
      "Team billing, 50% off per member",
      "Real-time collaboration",
    ],
  },
];

export const testimonials = [
  {
    id: "0",
    name: "Jessica Saunders",
    role: "Globalnomads",
    avatarUrl: "/images/testimonials/jessica-saunders.png",
    comment:
      "Axel's customer support is second to none. They are like tech superheroes, always on point and responsive.",
  },
  {
    id: "1",
    name: "Mark Erixon",
    role: "Vid Capital Intl",
    avatarUrl: "/images/testimonials/mark-erixon.png",
    comment:
      "I was skeptical at first, but now I cannot imagine our operations without it. It is a game changer.",
  },
  {
    id: "2",
    name: "Melanie Hurst",
    role: "Cyberleap",
    avatarUrl: "/images/testimonials/melanie-hurst.png",
    comment:
      "Adopting Axel was frictionless. It simplifies our entire content pipeline.",
  },
];

export const platforms = [
  { id: "0", title: "iOS", url: "#download" },
  { id: "1", title: "Android", url: "#download" },
  { id: "2", title: "Windows", url: "#download" },
  { id: "3", title: "Web", url: "#download" },
];

export const useCases = [
  {
    id: "0",
    icon: "pen",
    title: "Creators",
    text: "Cut, caption and export without living in a timeline.",
  },
  {
    id: "1",
    icon: "users",
    title: "Teams",
    text: "Share projects, assign work and keep everyone in sync.",
  },
  {
    id: "2",
    icon: "bolt",
    title: "Builders",
    text: "Automate the repetitive parts and ship the rest.",
  },
];

export const metrics = [
  { id: "0", value: 100, suffix: "+", label: "Prompt templates" },
  { id: "1", value: 4, suffix: "", label: "Platforms, one account" },
  { id: "2", value: 24, suffix: "/7", label: "Support that answers" },
  { id: "3", value: 14, suffix: "-day", label: "Money-back guarantee" },
];

export const demoPrompts = [
  {
    id: "0",
    label: "Summarize a report",
    user: "Summarize this 14-page report and pull out the action items.",
    reply: "Three things matter in the report. Here is what needs a decision:",
    items: [
      "Launch moves to March 4",
      "Budget cap raised to $48k",
      "Legal review is the blocker",
    ],
  },
  {
    id: "1",
    label: "Edit a video",
    user: "Cut this 40-minute recording into five clips with captions.",
    reply: "Done. I found five strong moments and captioned each one:",
    items: [
      "Intro, trimmed to 0:42",
      "Product demo, 3:10",
      "Customer quote, 1:05",
      "Pricing walkthrough, 2:24",
      "Q&A, 6:12",
    ],
  },
  {
    id: "2",
    label: "Plan a launch",
    user: "Draft a launch checklist for the new feature.",
    reply: "Here is a checklist you can assign today:",
    items: [
      "Write the release note",
      "Update docs and the pricing page",
      "Email early users",
      "Schedule the demo",
    ],
  },
];

export const demoClips = demoPrompts[1].items.map((item) => {
  const match = item.match(/^(.*?)[\s,]*(\d+:\d+)$/);
  return match
    ? { name: match[1], duration: match[2] }
    : { name: item, duration: "" };
});

export const securityPoints = [
  {
    id: "0",
    title: "End-to-end encryption",
    text: "Encryption protocols protect your work and your customers' data.",
  },
  {
    id: "1",
    title: "Your data, your call",
    text: "Nothing is deleted without your explicit permission.",
  },
  {
    id: "2",
    title: "Enterprise ready",
    text: "SSO, an SLA and onboarding assistance are available on request.",
  },
];

/*
  Legal copy shown in the footer dialogs. It is written for this demo
  product: no company address or email is invented, and the reader is
  pointed at support inside the app.
*/
export const legal = {
  privacy: {
    id: "privacy",
    title: "Privacy Policy",
    updated: "Updated 14 December 2026",
    intro:
      "This policy explains what Axel AI collects, why, and what you can do about it. It covers the Axel app on iOS, Android, Windows and Web, and this website.",
    sections: [
      {
        heading: "What we collect",
        text: "The details on your account, the content you add (projects, files, prompts and the answers Axel gives you), basic usage data such as which features you use, and device data such as platform and app version.",
      },
      {
        heading: "How we use it",
        text: "To run the assistant, keep your projects in sync across your devices, answer support requests, and improve the product. We do not sell your data, and we do not use your content to train models without your permission.",
      },
      {
        heading: "Who sees it",
        text: "You, the people you invite to your projects, and the service providers who host and support the product. We share data outside that group only when the law requires it, and we say so on your account when we can.",
      },
      {
        heading: "Security",
        text: "Your work is protected with end-to-end encryption, and access is limited to the people you invite. Nothing is deleted without your explicit permission.",
      },
      {
        heading: "Keeping and deleting it",
        text: "Your content stays until you delete it. You can export a project at any time. When you delete something it leaves the live service right away and drops out of backups within 30 days.",
      },
      {
        heading: "Your choices",
        text: "You can access, correct, export or delete your data from the app settings, or by asking support. Team owners choose what admins, members and viewers can see.",
      },
      {
        heading: "Children",
        text: "Axel is a workplace tool and is not intended for anyone under 13.",
      },
      {
        heading: "Changes",
        text: "If this policy changes in a way that matters, we tell you in the app before the change takes effect. Questions go to support in the app or on this site's FAQ.",
      },
    ],
  },
  terms: {
    id: "terms",
    title: "Terms of Use",
    updated: "Updated 14 December 2026",
    intro:
      "These terms are the agreement between you and Axel AI for using the Axel app and this website. By using them, you accept these terms.",
    sections: [
      {
        heading: "Your account",
        text: "You need an account to use Axel. Keep your credentials safe, and tell support if you think someone else has your access. You must be old enough to enter a contract where you live.",
      },
      {
        heading: "Teams",
        text: "Everyone on an account is an admin, a member or a viewer. Viewers can look and ask questions but cannot change anything. The account owner is responsible for who is invited.",
      },
      {
        heading: "Plans and billing",
        text: "Plans are billed monthly or yearly per the price shown at purchase. Upgrades are instant and pro-rated. You can cancel at any time and keep access until the end of the period you paid for.",
      },
      {
        heading: "Money-back guarantee",
        text: "If Axel is not for you, ask within 14 days of a paid purchase for a full refund. No questions asked.",
      },
      {
        heading: "Your content",
        text: "You own what you put in and what you export. You give us the limited permission we need to run, store and sync it for you. We do not claim ownership of your work.",
      },
      {
        heading: "AI output",
        text: "Axel can be wrong. Check its answers, files and edits before you rely on them, especially before anything is published or sent. You are responsible for the decisions you make with the output.",
      },
      {
        heading: "Acceptable use",
        text: "No unlawful content, no attempts to break or overload the service, and no using Axel to harm other people or infringe their rights.",
      },
      {
        heading: "Availability",
        text: "We keep Axel running and ship improvements regularly. Enterprise plans can include an SLA and onboarding assistance.",
      },
      {
        heading: "Ending the agreement",
        text: "You can stop using Axel and close your account at any time. We can suspend an account that breaks these terms, after telling you why when we can.",
      },
      {
        heading: "Liability",
        text: "Axel is provided as is, within what the law allows. Our total liability is limited to the amount you paid in the 12 months before a claim. Nothing here limits rights you have by law.",
      },
      {
        heading: "Changes",
        text: "We may update these terms. Material changes are announced in the app before they take effect. Continued use after that means you accept them.",
      },
    ],
  },
};
