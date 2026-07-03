import { siteConfig } from "@/data/siteConfig";

export type ContentSection = {
  heading: string;
  body?: string;
  items?: string[];
};

export type ContentPage = {
  title: string;
  description: string;
  seoTitle?: string;
  keywords?: string[];
  schemaType?: "AboutPage" | "Article" | "Blog" | "ContactPage" | "FAQPage" | "HowTo" | "PrivacyPolicy" | "TermsOfService" | "WebPage";
  eyebrow?: string;
  updated?: string;
  intro: string;
  sections: ContentSection[];
};

const contact = siteConfig.contactEmail;
const updated = "July 1, 2026";

export const pageContent = {
  about: {
    title: "About Pixel Flow",
    seoTitle: "About Pixel Flow - Free Online Color Puzzle",
    description: "Learn about Pixel Flow, the free browser puzzle game built around color matching, conveyor timing, and quick Playgama play.",
    keywords: ["about Pixel Flow", "Pixel Flow online", "color puzzle game"],
    schemaType: "AboutPage",
    intro: "Pixel Flow is a bright color puzzle for players who like clean rules and careful sequencing.",
    sections: [
      { heading: "What Pixel Flow Is", body: "Pixel Flow is a browser puzzle game about matching colors in the right order. The board gives you colored pixel blocks and moving pieces, then asks you to send the right color at the right moment." },
      { heading: "Why It Works", body: "The rules are simple enough for a short break, but the limited lanes and color order make each round feel tactical. Good play comes from reading the next colors before the conveyor becomes crowded." },
      { heading: "Site Focus", items: ["Instant no-download play through Playgama.", "Related Playgama games selected around color sorting, matching, and compact puzzle logic.", "Clear guides, FAQ, and support pages for browser players."] },
      { heading: "Contact", body: "Send feedback, broken route reports, accessibility notes, or partnership questions through the Contact page or by email at " + contact + "." },
    ],
  },
  accessibility: {
    title: "Accessibility Statement",
    seoTitle: "Accessibility Statement | Pixel Flow",
    description: "Read the Pixel Flow accessibility statement and learn how the site supports responsive, readable browser play.",
    keywords: ["Pixel Flow accessibility", "accessible browser game", "color puzzle accessibility"],
    schemaType: "WebPage",
    updated,
    intro: "We want Pixel Flow pages to be readable, navigable, and practical on modern devices.",
    sections: [
      { heading: "Our Commitment", body: "The site uses semantic HTML, readable text, keyboard-friendly navigation, and responsive layouts. The embedded game itself is provided by Playgama, so some in-game controls depend on that external game build." },
      { heading: "Measures", items: ["Visible focus states for site navigation.", "Descriptive page titles and metadata.", "Responsive layouts for mobile, tablet, and desktop.", "Text alternatives for related game thumbnails where they appear on site pages."] },
      { heading: "Known Limits", items: ["The game relies on color recognition and fast visual scanning.", "Some iframe controls are controlled by the Playgama game provider.", "Third-party ads or widgets may not match every site accessibility standard."] },
      { heading: "Feedback", body: "If you find an accessibility issue, contact us at " + contact + " and include the page, device, and browser you used." },
    ],
  },
  blog: {
    title: "Blog",
    seoTitle: "Pixel Flow Blog - Color Puzzle Guides",
    description: "Read Pixel Flow guides about color order, conveyor strategy, matching games, and no-download browser play.",
    keywords: ["Pixel Flow blog", "color puzzle strategy", "Playgama games"],
    schemaType: "Blog",
    eyebrow: "Guides",
    intro: "Short articles for better color matching, smarter sequencing, and related puzzle discovery.",
    sections: [
      { heading: "What We Cover", items: ["How to start Pixel Flow with fewer mistakes.", "Color-order strategy for conveyor puzzle games.", "Related Playgama puzzle games worth trying next."] },
    ],
  },
  contact: {
    title: "Contact Us",
    seoTitle: "Contact Pixel Flow Support",
    description: "Contact Pixel Flow for support, iframe loading issues, feedback, accessibility questions, or partnership notes.",
    keywords: ["contact Pixel Flow", "Pixel Flow support", "pixel-flow.online contact"],
    schemaType: "ContactPage",
    intro: "Have a question or issue? Send a concise message and include the page where it happened.",
    sections: [
      { heading: "Contact Details", items: ["Email: " + contact, "Response time: usually within 48 hours.", "Best for: loading issues, broken links, privacy questions, and accessibility feedback."] },
      { heading: "What To Include", items: ["The URL you were visiting.", "Your browser and device.", "A short description of what happened.", "Screenshots or reproduction steps if available."] },
      { heading: "Game Provider Notes", body: "Pixel Flow is embedded through Playgama. If the iframe is temporarily unavailable, include the time and country so we can check the route and provider status." },
    ],
  },
  "cookie-policy": {
    title: "Cookie Policy",
    seoTitle: "Pixel Flow Cookie Policy",
    description: "Learn how Pixel Flow uses cookies, local storage, GTM, and third-party iframe services.",
    keywords: ["Pixel Flow cookies", "cookie policy", "GTM cookies"],
    schemaType: "WebPage",
    updated,
    intro: "This Cookie Policy explains browser storage and third-party services used by pixel-flow.online.",
    sections: [
      { heading: "Essential Storage", body: "The site may use basic browser storage needed for navigation, security, and service reliability." },
      { heading: "Analytics and Tags", body: "The site can load Google Tag Manager using the configured container " + siteConfig.gtmId + ". Tag behavior may change if analytics or advertising tags are configured in that container." },
      { heading: "Playgama Iframe", body: "The game iframe is served by Playgama and may use its own cookies, local storage, or advertising services under Playgama policies." },
      { heading: "Your Choices", body: "Most browsers let you delete, block, or limit cookies and local storage. Blocking third-party storage may affect iframe features." },
    ],
  },
  disclaimer: {
    title: "Disclaimer",
    seoTitle: "Pixel Flow Disclaimer",
    description: "Read the Pixel Flow disclaimer for gameplay information, third-party iframe content, and external links.",
    keywords: ["Pixel Flow disclaimer", "browser game disclaimer"],
    schemaType: "WebPage",
    updated,
    intro: "This disclaimer explains the limits of information and third-party content on Pixel Flow.",
    sections: [
      { heading: "Gameplay Information", body: "Guides and tips are provided for general entertainment and may not describe every future game update or provider-side change." },
      { heading: "Third-Party Content", body: "The playable game is embedded from Playgama. Availability, in-game ads, controls, and game updates may be managed by that provider." },
      { heading: "External Links", body: "Links to Playgama or other external pages are provided for convenience. We do not control external websites." },
    ],
  },
  faq: {
    title: "FAQ",
    seoTitle: "Pixel Flow FAQ - Play Online Questions",
    description: "Find quick answers about playing Pixel Flow online, the Playgama iframe, mobile support, GTM, and related games.",
    keywords: ["Pixel Flow FAQ", "play Pixel Flow online", "Pixel Flow questions"],
    schemaType: "FAQPage",
    intro: "Fast answers for players before they start.",
    sections: [
      { heading: "Is Pixel Flow free to play?", body: "Yes. Pixel Flow is available as a free browser game through the embedded Playgama version." },
      { heading: "Do I need to download anything?", body: "No. Open the Play page and the game loads in your browser through /game/index.html." },
      { heading: "Does Pixel Flow work on mobile?", body: "The site is responsive and the Playgama game is designed for browser play. Performance depends on the device and browser." },
      { heading: "What kind of game is Pixel Flow?", body: "Pixel Flow is a color matching puzzle game with conveyor-style order planning and compact board-clearing decisions." },
      { heading: "Are the related games real Playgama games?", body: "Yes. Every related game listed on this site uses a Playgama game URL, title, thumbnail, and route." },
    ],
  },
  "how-to-play": {
    title: "How To Play Pixel Flow",
    seoTitle: "How To Play Pixel Flow - Color Matching Guide",
    description: "Learn how to play Pixel Flow with simple steps for matching colors, reading the conveyor, and clearing pixel blocks.",
    keywords: ["how to play Pixel Flow", "Pixel Flow guide", "color matching strategy"],
    schemaType: "HowTo",
    intro: "Pixel Flow is easy to start: read the colors, choose the matching piece, and keep the lane from clogging.",
    sections: [
      { heading: "Read The Target Colors", body: "Look at the pixel blocks and identify which colors need to be cleared next. A quick scan prevents rushed mismatches." },
      { heading: "Send Matching Pieces", body: "Choose the piece or tank that matches the current block color. Good timing matters because the conveyor and available slots can fill quickly." },
      { heading: "Preserve Space", body: "Avoid sending colors that cannot clear anything soon. Keeping a lane open gives you room to fix difficult sequences." },
      { heading: "Plan Two Moves Ahead", body: "Before tapping, check the next visible colors. The strongest move is often the one that sets up the following match." },
    ],
  },
  parents: {
    title: "Parents Guide",
    seoTitle: "Pixel Flow Parents Guide",
    description: "A short parents guide to Pixel Flow, including browser play, third-party iframe notes, and practical supervision tips.",
    keywords: ["Pixel Flow parents", "browser game parents guide", "kids puzzle game"],
    schemaType: "WebPage",
    intro: "Pixel Flow is a casual puzzle site, but the playable game is served through a third-party iframe.",
    sections: [
      { heading: "Game Style", body: "Pixel Flow focuses on color matching, planning, and visual sequencing. It does not require chat, accounts, or downloads on this site." },
      { heading: "Third-Party Iframe", body: "The game runs through Playgama, so parents should review the game environment and any ads or external provider notices that appear." },
      { heading: "Healthy Play", items: ["Use short sessions.", "Take breaks between rounds.", "Play in a comfortable screen setting.", "Use browser or device controls when needed."] },
    ],
  },
  "privacy-policy": {
    title: "Privacy Policy",
    seoTitle: "Pixel Flow Privacy Policy",
    description: "Read the Pixel Flow privacy policy for site data, Google Tag Manager, Playgama iframe behavior, and contact requests.",
    keywords: ["Pixel Flow privacy", "privacy policy", "Playgama iframe privacy"],
    schemaType: "PrivacyPolicy",
    updated,
    intro: "This Privacy Policy explains how pixel-flow.online handles basic site data and third-party services.",
    sections: [
      { heading: "Information You Provide", body: "If you contact us, we receive the message details you choose to send, such as your email address, browser information, and support notes." },
      { heading: "Automatic Data", body: "Hosting providers, browsers, GTM, and third-party iframe services may process technical data such as IP address, user agent, referrer, and event data." },
      { heading: "Playgama", body: "The playable game is loaded from Playgama. Their iframe may process data according to their own policies." },
      { heading: "Contact", body: "For privacy questions, email " + contact + "." },
    ],
  },
  strategy: {
    title: "Pixel Flow Strategy",
    seoTitle: "Pixel Flow Strategy - Better Color Matching",
    description: "Improve at Pixel Flow with practical strategy for color order, conveyor timing, blockers, and limited slots.",
    keywords: ["Pixel Flow strategy", "color matching tips", "conveyor puzzle tips"],
    schemaType: "Article",
    intro: "Better Pixel Flow play comes from patience, not speed. Make each color move earn space.",
    sections: [
      { heading: "Clear Tight Groups First", body: "If several blocks of the same color are waiting together, clear them before they split your attention across the board." },
      { heading: "Keep A Spare Lane", body: "A spare lane gives you room when the visible colors do not match the next useful block." },
      { heading: "Avoid Empty Taps", body: "Do not send a color just because it is available. Send it because it clears blocks or prepares a known follow-up." },
      { heading: "Use Related Games To Practice", body: "Sorting and matching games in the Games section train the same color-order habits in different layouts." },
    ],
  },
  terms: {
    title: "Terms of Use",
    seoTitle: "Pixel Flow Terms of Use",
    description: "Read the terms of use for Pixel Flow, including site access, third-party iframe content, and acceptable use.",
    keywords: ["Pixel Flow terms", "terms of use"],
    schemaType: "TermsOfService",
    updated,
    intro: "By using pixel-flow.online, you agree to these basic terms.",
    sections: [
      { heading: "Use Of The Site", body: "You may use the site for personal, lawful entertainment and information. Do not abuse, scrape, attack, or interfere with the service." },
      { heading: "Third-Party Game", body: "The playable game is provided through Playgama. In-game behavior and availability may be governed by third-party terms." },
      { heading: "No Warranty", body: "The site is provided as is. We try to keep pages and routes working, but we do not guarantee uninterrupted access." },
      { heading: "Contact", body: "Questions about these terms can be sent to " + contact + "." },
    ],
  },
} as const satisfies Record<string, ContentPage>;

export type PageKey = keyof typeof pageContent;
