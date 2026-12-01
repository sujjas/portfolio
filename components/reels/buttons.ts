/**
 * Each site's own buttons (labels as they appear on the live site), keyed by
 * the reel's root class. The button tile cycles hover and press through them;
 * the per-site corner radius, colours and type live in buttons.css.
 */
import type { ButtonSpec } from "./components";

export const SITE_BUTTONS: Record<string, ButtonSpec[]> = {
  "sr-kabojja": [
    { label: "Enroll Today", kind: "primary" },
    { label: "About KIS", kind: "secondary" },
    { label: "Learn More", kind: "text" },
  ],
  "sr-nakasero": [
    { label: "Book appointment", kind: "primary" },
    { label: "Find a specialist", kind: "secondary" },
    { label: "Make a referral", kind: "secondary" },
  ],
  "sr-divinus": [
    { label: "Explore the Divisions", kind: "primary", arrow: true },
    { label: "Get in touch with the team", kind: "text" },
    { label: "Learn more", kind: "text" },
  ],
  "sr-cassia": [
    { label: "Book A Room", kind: "primary" },
    { label: "Book a room", kind: "secondary" },
    { label: "More About Us", kind: "text" },
  ],
  "sr-enterprise": [
    { label: "Join a program", kind: "primary", arrow: true },
    { label: "Click here to celebrate", kind: "dark" },
    { label: "Subscribe today", kind: "secondary" },
  ],
  "sr-amani": [
    { label: "Explore our research", kind: "dark" },
    { label: "Our story", kind: "text" },
    { label: "Partner with us", kind: "text" },
  ],
  "sr-ugeafi": [
    { label: "Support our work", kind: "dark" },
    { label: "Explore our programs", kind: "secondary" },
    { label: "Donate", kind: "primary" },
  ],
  "sr-gravitas": [
    { label: "Enroll in a Program", kind: "primary" },
    { label: "Enroll Today", kind: "secondary" },
    { label: "Browse programmes", kind: "text" },
  ],
  "sr-miriam": [
    { label: "Contact", kind: "dark" },
    { label: "Read article", kind: "text" },
    { label: "Watch every video here", kind: "text" },
  ],
  "sr-everfree": [
    { label: "Donate", kind: "primary" },
    { label: "Our approach", kind: "secondary" },
    { label: "Give $50 once", kind: "primary" },
  ],
  "sr-nancy": [
    { label: "For Individuals", kind: "primary", arrow: true },
    { label: "For Organisations", kind: "secondary", arrow: true },
    { label: "Enquire now", kind: "text" },
  ],
  "sr-myriam": [
    { label: "Invite Myriam to speak", kind: "primary" },
    { label: "Watch the TED talk", kind: "secondary" },
    { label: "Invite to speak", kind: "secondary" },
  ],
  "sr-zera": [
    { label: "Become a member", kind: "primary", arrow: true },
    { label: "Request membership", kind: "dark", arrow: true },
    { label: "Join", kind: "dark" },
  ],
  "sr-aero": [
    { label: "Get a Quote", kind: "primary" },
    { label: "Plan a flight", kind: "text" },
    { label: "Speak to Concierge", kind: "text" },
  ],
  "sr-sfw": [
    { label: "Donate", kind: "primary" },
    { label: "Shop Now", kind: "dark" },
    { label: "Buy now", kind: "secondary" },
  ],
  "sr-ayne": [
    { label: "Add to Cart", kind: "primary" },
    { label: "Explore Tech", kind: "secondary" },
    { label: "Shop", kind: "text" },
  ],
  "sr-ela": [
    { label: "Sign up for free", kind: "primary" },
    { label: "Log in", kind: "dark" },
    { label: "What can you help me with?", kind: "secondary" },
  ],
};
