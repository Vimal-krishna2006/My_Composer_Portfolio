import type { PageId } from "../types";

export const site = {
  brand: ["VIMΛL", "KRISHNΛ"],
  email: "hello@yourstudio.com",
  /** Formspree / Basin / any endpoint that accepts a POST. Leave empty to open the visitor's mail app instead. */
  formEndpoint: "",
  nav: [
    { id: "home", label: "Home" },
    { id: "works", label: "Works" },
    { id: "enquire", label: "Enquire" },
    { id: "about", label: "About me" },
  ] as { id: PageId; label: string }[],
};

export const home = {
  eyebrow: "Portfolio · 2026—present",
  headline: ["Sound for", "stories", "unseen."],
  blurb:
    "My portfolio of original compositions for film, performance, and concert hall—written with patience at the meeting point of acoustic sound and subtle electronics.",
  cta: "Enter the works",
};

export const works = { label: "Works / themes", tagline: "Ten composition studies" };

export const enquire = {
  eyebrow: "Start a conversation",
  headline: ["Let’s make", "something", "resonate."],
  blurb:
    "For commissions, collaborations, licensing, or simply to share an idea—tell me a little about your project.",
  projectTypes: ["Film / TV", "Dance / Theatre", "Concert work", "Licensing", "Other"],
  successEyebrow: "Message received",
  successTitle: "Thank you.",
  successBody: "Your project is now on my radar. I’ll get back to you within two working days.",
  errorBody: "The message didn’t send. Check your connection and try again, or email",
};

export const about = {
  eyebrow: "About the composer",
  caption: "On Stage · Chennai",
  headline: ["I write music that lives between", "the intimate", "and the immense."],
  paragraphs: [
    "I am a music composer passionate about creating immersive sonic experiences through melody, harmony, and orchestration. My work explores a wide range of musical landscapes, from intimate emotional themes to expansive cinematic scores.",
    "With an interest in blending traditional influences with contemporary sound design, I aim to create music that strengthens storytelling and deepens the audience's connection to the screen. Each composition is an exploration of sound, emotion, and narrative.",
  ],
  facts: [
    ["Based", "Chennai"],
    ["Selected", "Film · Stage · Concert"],
    ["Contact", site.email],
  ] as [string, string][],
  cta: "Work with me",
};
