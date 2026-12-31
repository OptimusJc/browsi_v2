import { about } from './about';
import { services } from './services';

export const siteContent = {
  home: {
    hero: "Websites and software that solve business problems.",
    subHero: "Browsi is a web agency in Nairobi, Kenya. We build websites, online stores and business systems for SMEs and corporates, so customers can find you and your team spends less time on paperwork.",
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
  about,
  blog: {
    // Address of the WordPress site that holds the articles, such as "https://cms.example.com".
    // If left empty, the sample articles in posts.json are shown.
    wordpressUrl: "https://cms.browsidigital.co.ke",
  },
  contact: {
    headline: "Tell us what you need.",
    intro: "Describe the problem in your own words. You do not need a brief, a budget or any technical knowledge to get started.",
    email: "hello@browsidigital.co.ke",
    location: "Nairobi, Kenya",
    // Enquiry number in international format, digits only, no plus sign.
    // If left empty, the phone number stays hidden and the contact form uses email only.
    whatsapp: "254716937322",
    // Shown above the message box. Changes with the service the visitor picks.
    messageHints: {
      'custom-web-development': "What should the website or system do, and how do you handle that work today?",
      'ui-ux-design': "What are you designing, and what do people struggle with now?",
      'ecommerce-solutions': "What do you sell, roughly how many products, and how do customers order now?",
      'seo-performance': "What would you like people to find you for? Add your website above so we can look at it.",
      'digital-strategy': "What decision are you trying to make, and which tools do you use today?",
    } as Record<string, string>,
    defaultHint: "What does your business do, and what would you like to fix or build?",
    timelines: [
      "As soon as possible",
      "In the next 1 to 3 months",
      "Later, I am planning ahead",
    ],
    nextSteps: [
      { title: "We read your message", text: "If something is unclear, we ask you a few short questions." },
      { title: "We talk it through", text: "You explain how things work today and what you want to change." },
      { title: "You get a written plan", text: "It lists what we will build, the price and the timeline. You decide if you want to go ahead." },
    ],
    faqs: [
      {
        question: "What if I do not know what I need?",
        answer: "That is fine. Choose “Not sure yet” and describe what is going wrong or taking too long. We will suggest where to start.",
      },
      {
        question: "How much will my project cost?",
        answer: "It depends on what it needs to do. A few company pages cost much less than a system with logins. We give you a written price before any work starts.",
      },
      {
        question: "Can you work on a website I already have?",
        answer: "In most cases, yes. Add the address to the form so we can look at it first and tell you what can be changed.",
      },
      {
        question: "What should I have ready before we talk?",
        answer: "Nothing formal. It helps to know what you want people to do on your website or system, and to have examples of ones you like.",
      },
    ],
  },
};
