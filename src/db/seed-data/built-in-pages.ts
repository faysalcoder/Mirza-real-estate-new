// The pages that were coded by hand in Plan 1 (/buy, /sell, /consulting, /contact), as page records made of blocks.
// Copy is today's, word for word; the seed writes them once and the client edits them from then on.
import type { HeroButton, MediaRef, StoredBlock } from "../shapes";
import { site } from "./site";

export type BuiltInPageRow = {
  slug: string;
  title: string;
  description: string;
  heroMediaId: MediaRef | null;
  heroTitle: string;
  heroSubtitle: string | null;
  heroSearch?: boolean;
  heroButtons?: HeroButton[];
  blocks: StoredBlock[];
};

export async function builtInPages(media: (publicPath: string, alt?: string) => Promise<MediaRef>): Promise<BuiltInPageRow[]> {
  return [
    {
      slug: "buy",
      title: "Buy a home",
      description: "Buy a home on Long Island or in Queens with the Mirza team: featured listings, MLS search, mortgage pre-approval and down payment assistance.",
      heroMediaId: await media("/images/stand-ins/community-great-neck.jpg", "A tree-lined street on Long Island"),
      heroTitle: "Buy a home on Long Island or in Queens",
      heroSubtitle: "Search our listings, every MLS listing, and the homes that are not online yet.",
      heroSearch: true,
      blocks: [
        { type: "listings", heading: "Featured listings", source: "featured", limit: 3, searchLinks: true, background: "paper" },
        {
          type: "steps",
          heading: "How buying with us works",
          layout: "grid",
          background: "white",
          items: [
            { title: "Get pre-approved", text: "Know your budget before you look. Our mortgage partner verifies what you can borrow, which also makes your offer stronger." },
            { title: "Tour the right homes", text: "We set up showings around your schedule and tell you what a comparable house actually sold for, not what it was listed at." },
            { title: "Write an offer that wins", text: "Price, closing date, inspection terms and how the offer is presented all matter. We structure it to stand out without overpaying." },
            { title: "Close with a steady hand", text: "Inspections, appraisal, attorney review and the mortgage commitment each have deadlines. We keep every party on schedule." },
          ],
        },
        {
          type: "cards",
          heading: "Money for your purchase",
          style: "card",
          columns: 3,
          background: "paper",
          items: [
            { title: "Mortgage pre-approval", text: "Through Cross Country Mortgage, verified before you make an offer.", href: site.mortgageUrl, label: "Start a pre-approval" },
            { title: "Down payment assistance", text: "Programs for first-time and moderate-income buyers across New York.", href: site.dpaUrl, label: "See the programs" },
            { title: "American Heroes", text: "Benefits for teachers, first responders, medical workers and veterans.", href: site.heroesUrl, label: "Check your eligibility" },
          ],
        },
        {
          type: "leadForm",
          heading: "Book a buyer consultation",
          intro:
            "Thirty minutes, by phone or at our Manhasset office. We go over your budget, the neighborhoods that fit it and what to expect from the first showing to the closing table.",
          formType: "buyer-consult",
          submitLabel: "Request a consultation",
          faqHeading: "Buyer questions",
          faq: [
            { q: "Does it cost me anything to use a buyer's agent?", a: "In most transactions the buyer's agent is paid from the sale. We explain how compensation works in writing before you start." },
            { q: "How fast do I need to move on a home I like?", a: "In Nassau County and Queens, well-priced homes often receive offers within the first weekend. A pre-approval in hand lets you act the same day." },
            { q: "Can you help me with a down payment?", a: "Yes. We walk you through the down payment assistance programs you may qualify for, and lower-down-payment loan options through our mortgage partner." },
            { q: "Which areas do you cover?", a: "Nassau County, Suffolk County and Queens. Our office is in Manhasset." },
          ],
          background: "white",
        },
      ],
    },
    {
      slug: "sell",
      title: "Sell your home",
      description: "Sell your home on Long Island or in Queens with the Mirza team: a free valuation, pricing from the market, full marketing and skilled negotiation.",
      heroMediaId: await media("/images/stand-ins/band-living.jpg", "A living room prepared for sale"),
      heroTitle: "Sell your home with the Mirza team",
      heroSubtitle: "Start with a free valuation. We reply within one business day.",
      heroButtons: [
        { label: "Get your home value", href: "/sell/home-valuation", style: "accent" },
        { label: "Why list with us", href: "/sell/why-list-with-us", style: "outline" },
      ],
      blocks: [
        {
          type: "cards",
          heading: "What listing with us means",
          style: "accent-top",
          columns: 3,
          background: "white",
          items: [
            { title: "Priced from the market", text: "We evaluate your home against recent sales nearby, not against hope. You make the final call with a clear recommendation in hand." },
            { title: "Marketed everywhere buyers look", text: "Professional photography, the MLS and every major portal, social campaigns and our own buyer database." },
            { title: "Negotiated for the best result", text: "Every offer presented with its terms explained, and verified pre-approvals before an offer reaches you." },
          ],
        },
        {
          type: "steps",
          heading: "How a sale with us goes",
          layout: "list",
          background: "paper",
          button: { label: "Read the seller guide", href: "/sell/seller-guide" },
          items: [
            { title: "Free valuation", text: "Tell us about your home. We look at recent sales and call to confirm the details before we send a written report." },
            { title: "Prepare and price", text: "Staging advice, repairs that pay back, and a launch plan for the first 30 days on the market." },
            { title: "Launch", text: "Photography, listing copy, the MLS, portals, social media and our buyer list, all on the same day." },
            { title: "Offers and negotiation", text: "Every offer with a verified pre-approval or proof of funds. We negotiate price, terms and timing." },
            { title: "Contract to closing", text: "Inspections, the buyer's mortgage, attorney review and closing documents, all kept on schedule." },
          ],
        },
        {
          type: "imageText",
          heading: "How offers are presented",
          image: await media("/images/stand-ins/listing-4.jpg", "A restored Victorian home"),
          imageSide: "left",
          tone: "light",
          html: [
            "<p>Every buyer who makes an offer on your home submits a valid pre-approval from a bank, which our mortgage partner verifies, or proof of funds if they are paying cash.</p>",
            "<p>In place of a pre-approval, we ask for two months of bank statements, two years of tax returns with W-2s, two pay stubs and a credit report, together with the buyer&#39;s preferred lender.</p>",
            "<p>We present every offer to you ourselves, with the price, the contingencies, the closing timeline and the strength of the financing laid out plainly, and we negotiate on your behalf with your written authorization.</p>",
          ].join(""),
        },
        {
          type: "leadForm",
          heading: "Book a seller consultation",
          intro: "We come to you, walk the house, and leave you with a pricing opinion, a preparation list and a marketing plan. No obligation, no pressure.",
          formType: "seller-consult",
          submitLabel: "Request a consultation",
          showPhone: true,
          background: "paper",
        },
      ],
    },
    {
      slug: "consulting",
      title: "Real estate consulting",
      description: "Strategic guidance, market insight and personalized advice for buyers, sellers and investors on Long Island and in Queens.",
      heroMediaId: await media("/images/stand-ins/post-keys.jpg", "A brick home with a driveway"),
      heroTitle: "Real estate consulting",
      heroSubtitle: "Strategic guidance, market insight and personalized advice to help you make confident decisions.",
      blocks: [
        {
          type: "cards",
          heading: "Expert advice. Clear direction.",
          intro:
            "Whether you are buying, selling, investing or planning your next move, our consulting services are designed to protect your interests and maximize long-term value.",
          style: "accent-left",
          columns: 2,
          background: "white",
          items: [
            { title: "Buyer & seller strategy", text: "Whether you are entering the market or moving up, we lay out your options, the likely costs and the timing that fits your goals." },
            { title: "Market analysis & pricing guidance", text: "What homes like yours are selling for, how long they take, and where to price to attract offers." },
            { title: "Investment & ROI planning", text: "Rental income, expenses, taxes and resale potential for one-to-four family properties in Nassau County and Queens." },
            { title: "Negotiation & offer review", text: "A second opinion on an offer you have received or are about to make, with the terms and contingencies explained." },
          ],
        },
        {
          type: "leadForm",
          heading: "Let's discuss your real estate goals",
          intro: "Request a confidential consultation and receive guidance tailored to your situation. We reply within one business day.",
          formType: "consulting",
          submitLabel: "Request a consultation",
          fields: [
            { name: "name", label: "Name", required: true, autoComplete: "name" },
            { name: "email", label: "Email", type: "email", required: true, autoComplete: "email" },
            { name: "phone", label: "Phone", type: "tel", autoComplete: "tel" },
            { name: "extra.topic", label: "What do you need help with?", type: "select", options: ["Buying", "Selling", "Investing", "Reviewing an offer", "Something else"] },
            { name: "message", label: "Message", type: "textarea" },
          ],
          background: "paper",
        },
      ],
    },
    {
      slug: "contact",
      title: "Contact us",
      description: "Call, text, email or write to the Mirza team in Manhasset, NY.",
      heroMediaId: null,
      heroTitle: "Contact us",
      heroSubtitle: null,
      blocks: [
        { type: "contactDetails", heading: "Contact {{brandName}}", background: "white" },
        {
          type: "leadForm",
          heading: "",
          formType: "contact",
          submitLabel: "Send my message",
          layout: "stacked",
          fields: [
            { name: "name", label: "Name", required: true, autoComplete: "name" },
            { name: "email", label: "Email", type: "email", required: true, autoComplete: "email" },
            { name: "phone", label: "Phone", type: "tel", autoComplete: "tel" },
            { name: "extra.subject", label: "Subject", type: "select", options: ["Buying a home", "Selling a home", "Real estate consulting", "Investment property", "Writing a review", "General question"] },
            { name: "message", label: "Message", type: "textarea", required: false },
          ],
          background: "paper",
        },
        { type: "officeMap", heading: "Map", background: "white" },
      ],
    },
  ];
}
