import type { SeedPage as Page } from "./types";

const img = (file: string, alt: string) => ({
  src: `/images/stand-ins/${file}`,
  alt,
  width: 1800,
  height: 1200,
});

export const pages: Page[] = [
  {
    slug: "seller-guide",
    title: "A Guide to Selling Your Home",
    description:
      "How the Mirza team prices, prepares and markets your home, and the questions we ask before we list.",
    hero: {
      image: img("band-living.jpg", "A bright living room"),
      title: "A guide to selling your home",
      subtitle: "What to expect, from the first meeting to the closing table.",
    },
    blocks: [
      {
        type: "richText",
        heading: "It's all about you",
        paragraphs: [
          "Our real estate business is built around one guiding principle: it is all about you. We take the time to understand your wants, needs and expectations, answer your questions, return your calls and emails the same day, and are honest with you at all times.",
        ],
      },
      {
        type: "features",
        heading: "How we help you",
        items: [
          { title: "Pricing and staging advice", text: "We evaluate your home thoroughly against the market and advise on price and presentation." },
          { title: "A full marketing plan", text: "Your home is exposed to buyers through as many channels as possible, from the MLS to social media and our buyer database." },
          { title: "Showings on your schedule", text: "We coordinate the showing process with your family's needs in mind." },
          { title: "Every offer, explained", text: "We present all offers and advise you on the terms and contingencies in each." },
          { title: "Negotiation", text: "We negotiate on your behalf for the best offer, not just the highest number." },
          { title: "Through to closing", text: "We schedule inspections, monitor the buyer's loan and coordinate the closing documents." },
        ],
      },
      {
        type: "steps",
        heading: "Five factors affecting the value of your property",
        intro: "The market tells us what your home is worth. Of these five factors, you control two: the price and the condition.",
        items: [
          { title: "Price, based on recent sales", text: "Comparable homes that recently sold are how buyers and their agents judge fair market value." },
          { title: "Location", text: "Location is one of the most important factors in a property's value, and the one that cannot change." },
          { title: "Condition", text: "Buyers decide on emotion in the first 15 seconds. Condition affects both the price and the speed of the sale." },
          { title: "Competition", text: "Buyers compare your home's condition and price to every other active listing nearby. Pricing and staging well pulls attention to yours." },
          { title: "Timing", text: "The first 30 days on the market are the window when buyers and agents discover your home. We plan the launch around them." },
        ],
      },
      {
        type: "imageText",
        heading: "Get ready to sell: price",
        paragraphs: [
          "A well-priced home creates interest, attracts buyers, generates showings and produces offers, all quickly.",
          "An underpriced home may sell fast, but it can make buyers wonder what is wrong with it, and it is overlooked by buyers shopping a slightly higher range.",
          "An overpriced home shows itself through a lack of interest, few showings, no offers, a longer time on the market and price cuts, which look bad to buyers.",
        ],
        image: img("listing-2.jpg", "A colonial home on Long Island"),
        tone: "paper",
      },
      {
        type: "imageText",
        heading: "Get ready to sell: condition",
        paragraphs: [
          "You do not get a second chance to make a first impression. Homes in great condition attract more interest and more offers, and tend to sell for more than homes in less than great condition.",
          "Staging means decluttering and improving the general cleanliness and condition of the home. When a seller stages, the home becomes more valuable than comparable properties in its price range, and more buyers become interested and make offers.",
          "Start at the curb: paint, lighting, windows, hedges, the walkway. Inside: is it tidy, clean and odor-free? Does the furniture allow easy flow? Note what needs paint or repair, and pack away the family photos so buyers can picture themselves in the house.",
        ],
        image: img("band-kitchen.jpg", "A staged kitchen"),
        imageSide: "left",
      },
      {
        type: "faq",
        heading: "Questions we will ask you",
        items: [
          { q: "What is the most important thing you are looking for in your listing agent?", a: "Your answer guides how we work together, from how often we report to how we handle showings." },
          { q: "What prior real estate experiences have you had?", a: "Good or bad, they tell us what to repeat and what to avoid." },
          { q: "How would you like to be communicated with?", a: "Email, phone, text, or a mix. We follow your preference." },
          { q: "How often would you like updates on marketing and showings?", a: "Weekly, twice a month, or after each showing." },
          { q: "What concerns you most about the process?", a: "Buyer qualifications, showing procedures, open houses, possession, pricing, negotiations, or anything else. We address it up front." },
        ],
      },
      { type: "cta", heading: "Ready to talk about selling?", text: "Start with a free home valuation. We reply within one business day.", label: "Get your home value", href: "/sell/home-valuation" },
    ],
  },
  {
    slug: "why-list-with-us",
    title: "Why List With Us",
    description: "A complete marketing solution, a team that answers, and transparency from listing to closing.",
    hero: {
      image: img("band-kitchen.jpg", "A kitchen in a listed home"),
      title: "Why list with us?",
    },
    blocks: [
      {
        type: "richText",
        heading: "Did you know?",
        paragraphs: [
          "Your potential buyers are far less likely to be paying attention to a bench ad, a TV ad or any type of print ad. They are browsing the internet, on their laptop and their phone, and it is our job to place your property where they can see it.",
        ],
      },
      {
        type: "imageText",
        heading: "A complete marketing solution",
        paragraphs: [
          "We offer a marketing solution designed to help our clients achieve their real estate goals: professional photography, a listing on the MLS and every major portal, targeted social media campaigns, email to our buyer database, and open houses planned around your schedule.",
          "Our approach is tailored to each property: who the likely buyer is, where they are looking, and what will make them pick up the phone.",
        ],
        image: img("band-living.jpg", "A living room prepared for photography"),
      },
      {
        type: "imageText",
        heading: "Outstanding service",
        paragraphs: [
          "We know that your property means a lot to you. Our team represents your best interests at every step, from pricing to negotiation to closing, and we do the research to raise demand for your property, whatever its price, type and location.",
        ],
        image: img("listing-1.jpg", "A home exterior"),
        tone: "primary",
        imageSide: "left",
      },
      {
        type: "imageText",
        heading: "Transparency and integrity",
        paragraphs: [
          "You are kept informed about every relevant part of the sales process, from the first inquiry to the actual sale. Simply put, we keep you posted every step of the way, in the way you prefer: a call, a text or an email.",
        ],
        image: img("listing-3.jpg", "A front porch"),
      },
      { type: "cta", heading: "Let's find a time to chat", label: "Contact us", href: "/contact" },
    ],
  },
  {
    slug: "about",
    title: "About the Mirza Team",
    description: "A family real estate team based in Manhasset, serving Long Island and Queens.",
    hero: {
      image: img("hero-manhasset.jpg", "A street in Manhasset, New York"),
      title: "About the Mirza team",
      subtitle: "Based in Manhasset. Serving Nassau, Suffolk and Queens.",
    },
    blocks: [
      {
        type: "richText",
        heading: "Who we are",
        paragraphs: [
          "The Mirza team is Nazneen and Mamun Mirza, a family team based on Northern Boulevard in Manhasset. We represent buyers, sellers and investors across Long Island and Queens, and we bring real estate and mortgage experience to every transaction.",
          "We keep every client in continuous communication by phone, text and email, and we use a modern CRM to match the right buyers with each home we list.",
        ],
      },
      {
        type: "features",
        heading: "What we do",
        items: [
          { title: "Sell your home", text: "Pricing from the market, staging advice, full marketing and skilled negotiation." },
          { title: "Find your next home", text: "Showings on your schedule, offers structured to win, and a steady hand through closing." },
          { title: "Real estate consulting", text: "Strategy for buyers, sellers and investors, including ROI planning and offer review." },
          { title: "Mortgage and assistance", text: "Pre-approvals through our mortgage partner and help with down payment programs." },
        ],
      },
      { type: "cta", heading: "Get in touch with us", text: "Call us for a consultation to sell or a private showing.", label: "Contact us", href: "/contact" },
    ],
  },
];
