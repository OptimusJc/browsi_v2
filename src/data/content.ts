import { services } from './services';

export const siteContent = {
  home: {
    hero: "Browsi: Elevating the Standard of Every Click.",
    subHero: "We don't just build websites; we engineer the way the world browses. Browsi turns passive browsing into active engagement, creating digital experiences that feel as natural as breathing.",
  },
  services: {
    main: {
      title: "Our Services",
      description: "We build websites, online stores and business systems for companies in Kenya. Pick a service to see what you get and how it works.",
    },
    modules: services,
    standards: [
      {
        title: "Works well on phones",
        description: "We design for small screens first, then for computers.",
      },
      {
        title: "Opens quickly",
        description: "We keep pages light, so visitors on mobile data are not left waiting.",
      },
      {
        title: "Easy for everyone to use",
        description: "Text you can read, buttons you can tap, and pages that follow the WCAG 2.2 guidelines for people with disabilities.",
      },
    ],
  },
  about: {
    philosophy: "At Browsi, we believe a website should be as natural to use as breathing. Our philosophy is rooted in the idea that technology should disappear, leaving only a seamless connection between a brand and its audience. We engineer intuition.",
  },
  contact: {
    cta: "Ready to start browsing your future? Let’s talk.",
    email: "hello@browsidigital.co.ke",
    location: "Nairobi, Kenya",
    // Enquiry number in international format, digits only, no plus sign.
    // If left empty, the phone number stays hidden and the contact form uses email only.
    whatsapp: "254716937322",
  },
};
