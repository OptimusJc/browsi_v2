// Text for the services list and each service page.
// Written for business owners: short sentences, no technical terms.

export interface Service {
  id: string;
  title: string;
  /** One line for menus. */
  short: string;
  /** The result the client is buying, shown at the top of the page. */
  headline: string;
  description: string;
  goodFitIf: string[];
  deliverables: { title: string; text: string }[];
  steps: { title: string; text: string }[];
  faqs: { question: string; answer: string }[];
  cta: string;
}

export const services: Service[] = [
  {
    id: 'custom-web-development',
    title: 'Custom Web Development',
    short: 'Websites and online systems built around your business.',
    headline: 'A website or online system that fits the way you work.',
    description:
      'We build company websites, and we build online systems that take over work you now do on paper, in spreadsheets or over email. You tell us how your business runs, and we build around that.',
    goodFitIf: [
      'Your website is out of date, or you do not have one yet.',
      'Your team types the same information into several places.',
      'Applications, quotes or approvals get lost in email and WhatsApp.',
      'You tried ready-made software and it does not match how you work.',
    ],
    deliverables: [
      {
        title: 'Company websites',
        text: 'Clear pages that explain what you do, show why people should trust you and make it easy to contact you.',
      },
      {
        title: 'Customer and staff portals',
        text: 'A private area where people log in to apply, send documents, place requests or check progress.',
      },
      {
        title: 'Internal systems',
        text: 'One place for your team to handle orders, quotes, bookings or approvals, instead of many spreadsheets.',
      },
      {
        title: 'Connections to your other tools',
        text: 'Where your current software allows it, we link it to the new system so nobody has to copy information across.',
      },
    ],
    steps: [
      { title: 'We listen', text: 'You show us how the work is done today and where it slows down.' },
      { title: 'We agree the plan', text: 'You get a written list of what we will build, the price and the timeline.' },
      { title: 'We build in stages', text: 'You see working parts as they are finished and tell us what to change.' },
      { title: 'We launch and hand over', text: 'We put it live and show your team how to use it.' },
    ],
    faqs: [
      {
        question: 'How much does it cost?',
        answer: 'It depends on what the site or system needs to do. A few company pages cost much less than a portal with logins. After a first conversation we give you a written price, before any work starts.',
      },
      {
        question: 'How long does it take?',
        answer: 'A small website is much quicker than a custom system. We agree a timeline with you in the plan. The most common delay is waiting for text and photos, so it helps to gather those early.',
      },
      {
        question: 'Who owns the website when it is finished?',
        answer: 'You do. The code and the content are yours, and you are free to have another developer work on them later.',
      },
      {
        question: 'Can we start small and add more later?',
        answer: 'Yes. Many systems are best started with the one task that wastes the most time. Once that works well, we add the next one.',
      },
    ],
    cta: 'Talk about your project',
  },
  {
    id: 'ui-ux-design',
    title: 'UI/UX Design',
    short: 'Screens and pages that are easy to use.',
    headline: 'A design your customers understand without help.',
    description:
      'UI is how your website or app looks. UX is how easy it is to use. We design both, so people can find what they came for and take the next step, whether that is calling, buying or applying.',
    goodFitIf: [
      'People visit your website but few of them contact you or buy.',
      'Customers keep asking questions that your website already answers.',
      'Your site looks dated or is hard to use on a phone.',
      'You have an idea for an app or system and want to see it before you pay to build it.',
    ],
    deliverables: [
      {
        title: 'A simple page plan',
        text: 'A map of the pages or screens you need and what each one should help people do.',
      },
      {
        title: 'Designs for phone and computer',
        text: 'Pictures of the finished pages in your colours and style, for small and large screens.',
      },
      {
        title: 'A version you can click through',
        text: 'A sample that behaves like the real thing, so you can try it and share it before anything is built.',
      },
      {
        title: 'A style guide',
        text: 'Your colours, fonts, buttons and layouts in one place, so everything made later still matches.',
      },
    ],
    steps: [
      { title: 'We learn about your customers', text: 'Who they are, what they want and where they get stuck today.' },
      { title: 'We sketch the layout', text: 'Plain outlines first, so we agree on the order of things before the colours.' },
      { title: 'We design the screens', text: 'You review the full designs and tell us what to change.' },
      { title: 'We prepare them for building', text: 'We can build the design ourselves, or hand the files to your own developer.' },
    ],
    faqs: [
      {
        question: 'Do I need this if you are also building my website?',
        answer: 'You do not need to order it separately. Design is part of every website, store and system we build. Choose this service when you want only the design, or want to fix the design of something you already have.',
      },
      {
        question: 'Can you improve my current website instead of starting again?',
        answer: 'Often, yes. We look at what you have and tell you whether a few changes are enough or a new design makes more sense.',
      },
      {
        question: 'I do not have a logo or brand colours. Is that a problem?',
        answer: 'No. We can agree on a simple set of colours and fonts with you before we design the pages.',
      },
    ],
    cta: 'Talk about your design',
  },
  {
    id: 'ecommerce-solutions',
    title: 'E-commerce Solutions',
    short: 'Online stores and catalogues with M-Pesa and WhatsApp.',
    headline: 'Let customers find, order and pay without the back and forth.',
    description:
      'We build online stores and product catalogues. Customers can search what you sell, order on the website or on WhatsApp, and pay by M-Pesa or card.',
    goodFitIf: [
      'You answer “Is it available?” and “How much?” all day.',
      'You sell on Instagram or WhatsApp and orders are getting hard to track.',
      'You have many products and customers struggle to find the right one.',
      'Customers have to visit your shop just to see what you have.',
    ],
    deliverables: [
      {
        title: 'A product catalogue',
        text: 'Your products with photos, prices and details, sorted into categories that customers can search and filter.',
      },
      {
        title: 'WhatsApp ordering',
        text: 'A button that opens a chat with you, with the product name already filled in.',
      },
      {
        title: 'M-Pesa and card payments',
        text: 'Customers pay while they are on your site. If you prefer to quote first, we add a quote request instead.',
      },
      {
        title: 'Stock and order tracking',
        text: 'You see new orders in one place, and products can show as sold out when stock is finished.',
      },
    ],
    steps: [
      { title: 'We look at how you sell', text: 'What you sell, how people order now, and how you deliver and get paid.' },
      { title: 'We choose the right setup', text: 'Shopify, a custom store or a simple catalogue. We explain the running costs of each.' },
      { title: 'We build and add products', text: 'We set up the store with you and test ordering and payment from start to finish.' },
      { title: 'We launch and train you', text: 'You learn to add products, change prices and handle orders yourself.' },
    ],
    faqs: [
      {
        question: 'What do I need to accept M-Pesa on my website?',
        answer: 'You need a business Till or Paybill number, or an account with a payment company that accepts M-Pesa for you. If you do not have one yet, we explain the options. The payment provider charges its own fees.',
      },
      {
        question: 'Should I use Shopify or a custom store?',
        answer: 'Shopify is a good choice for a standard store, and you pay Shopify a monthly fee. A custom store makes sense when you need something Shopify does not do well, such as an unusual way of searching or pricing. We advise you before you commit.',
      },
      {
        question: 'Can I start with a catalogue and add payments later?',
        answer: 'Yes. Many businesses start with a catalogue and WhatsApp orders, then add online payment when they are ready.',
      },
      {
        question: 'Can I update products myself?',
        answer: 'Yes. You can add products, change prices and mark items as sold out without a developer. We show you how.',
      },
    ],
    cta: 'Talk about your store',
  },
  {
    id: 'seo-performance',
    title: 'SEO & Performance Optimization',
    short: 'Get found on Google and load faster.',
    headline: 'Help more people find your website, and keep them there.',
    description:
      'SEO means helping your website show up when people search on Google. Performance means how quickly it opens. We improve both, because a visitor who waits too long often leaves.',
    goodFitIf: [
      'You cannot find your business on Google when you search for what you sell.',
      'Your website is slow to open, especially on mobile data.',
      'Competitors appear above you in search results.',
      'You have a website but do not know how many people visit it.',
    ],
    deliverables: [
      {
        title: 'A website check-up',
        text: 'A plain list of what is holding your site back, with the most important fixes first.',
      },
      {
        title: 'A faster website',
        text: 'Smaller images, lighter pages and other fixes so your site opens quickly on a phone.',
      },
      {
        title: 'Pages that match what people search',
        text: 'Clear titles and text that use the words your customers type, such as your service and your area.',
      },
      {
        title: 'Visitor reports',
        text: 'Simple numbers that show how people find you and which pages they read.',
      },
    ],
    steps: [
      { title: 'We check your site', text: 'We measure speed, look at search results and find what is broken.' },
      { title: 'We agree what to fix first', text: 'You get a short list in order of importance, with a price.' },
      { title: 'We make the fixes', text: 'We improve speed, page text and the setup that helps Google read your site.' },
      { title: 'We measure again', text: 'We compare before and after, then decide with you what is worth doing next.' },
    ],
    faqs: [
      {
        question: 'Can you guarantee the first position on Google?',
        answer: 'No, and nobody honestly can, because Google decides the order. We fix the things that are known to help and show you how your results change.',
      },
      {
        question: 'How soon will I see results?',
        answer: 'Speed improves as soon as the fixes go live. Search results move slowly and often take several months, depending on how many others compete for the same words.',
      },
      {
        question: 'Can you work on a website you did not build?',
        answer: 'In most cases, yes. We need access to the website first, so we can tell you what can be changed.',
      },
      {
        question: 'Is this the same as paying for Google ads?',
        answer: 'No. With ads, you stop appearing when you stop paying. SEO improves the normal search results, which you do not pay Google for.',
      },
    ],
    cta: 'Talk about your website',
  },
  {
    id: 'digital-strategy',
    title: 'Digital Strategy & Consultation',
    short: 'Advice on what to build before you spend.',
    headline: 'Know what to build, and what to skip, before you spend money.',
    description:
      'We look at how your business works and help you decide which software is worth paying for. You get clear advice and a written plan that you can use with us or with anyone else.',
    goodFitIf: [
      'You know something should be online but not where to start.',
      'You have quotes from developers and cannot tell them apart.',
      'You pay for several tools that do not work well together.',
      'You need a clear plan and budget to show your managers or partners.',
    ],
    deliverables: [
      {
        title: 'A review of what you use now',
        text: 'We look at your website, software and daily work, and point out what costs you time or money.',
      },
      {
        title: 'Clear recommendations',
        text: 'What to build, what to buy ready-made and what to leave alone, with the reasons.',
      },
      {
        title: 'A step-by-step plan',
        text: 'What to do first, next and later, so you do not have to pay for everything at once.',
      },
      {
        title: 'A project description',
        text: 'A written list of what the software must do, which you can use to get a price and compare quotes.',
      },
    ],
    steps: [
      { title: 'We talk', text: 'You tell us your goals, your budget and what is not working.' },
      { title: 'We look at the daily work', text: 'We speak to the people who do it and see the tools they use.' },
      { title: 'We write the plan', text: 'A short document in plain language, with costs and the order to do things in.' },
      { title: 'We go through it together', text: 'You ask questions, we adjust it, and you decide what happens next.' },
    ],
    faqs: [
      {
        question: 'Do I have to hire Browsi to build it afterwards?',
        answer: 'No. The plan is yours. You can build it with us, with your own team or with another company.',
      },
      {
        question: 'My business is small. Is this for me?',
        answer: 'It can be, if you are about to spend a large amount or feel unsure. If you already know what you need, you can skip this and go straight to a website or store.',
      },
      {
        question: 'What should I prepare before we talk?',
        answer: 'Nothing formal. It helps to have a list of the tools you use, what frustrates you most and a rough idea of your budget.',
      },
    ],
    cta: 'Ask for advice',
  },
];
