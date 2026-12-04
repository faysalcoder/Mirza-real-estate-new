import type { SeedPost as Post } from "./types";

const cover = (file: string, alt: string) => ({
  src: `/images/stand-ins/${file}`,
  alt,
  width: 1800,
  height: 1200,
});

export const posts: Post[] = [
  {
    slug: "why-property-buyers-need-an-expert",
    title: "Why Property Buyers Need an Expert",
    category: "buyer",
    cover: cover("post-keys.jpg", "House keys held in a hand"),
    excerpt:
      "Purchasing a home can be overwhelming, especially in the current market. With few homes available, bidding wars and rising prices, a buyer's agent earns their keep.",
    body: [
      "Purchasing a home can be overwhelming, especially in the current real estate market. The situation is far from normal: a scarcity of available homes has led to intense bidding wars and rising prices across Long Island and Queens.",
      "An experienced buyer's agent sees listings the day they come on, often before they are widely marketed. They know which neighborhoods are trading above asking and which are not, and they can tell you what a comparable house actually closed for last month, not what it was listed at.",
      "When it comes time to write an offer, your agent structures it to win on more than price. Flexible closing dates, inspection terms, the strength of your pre-approval and how the offer is presented all matter to a seller choosing between several buyers.",
      "After the offer is accepted, the work is not done. Inspections, appraisal, attorney review and the mortgage commitment each have deadlines, and a missed one can cost you the house or your deposit. Your agent keeps every party on schedule.",
      "The best part: in most transactions the buyer's agent is paid out of the sale, so you get representation and negotiation at no direct cost. If you are thinking about buying this year, talk to us before you start touring. We will tell you where you stand and what to expect.",
    ],
    authorSlug: "nazneen-mirza",
    publishedAt: "2026-11-18",
    tags: ["buying", "offers", "negotiation"],
  },
  {
    slug: "why-buying-makes-more-sense-than-renting",
    title: "Why Buying a Home Makes More Sense Than Renting Today",
    category: "buyer",
    cover: cover("post-apartments.jpg", "An apartment building in Queens"),
    excerpt:
      "Considering whether to keep renting or buy this year? Rents on Long Island and in Queens have climbed for years, and every month of rent is money you will not see again.",
    body: [
      "Considering whether to continue renting or buy a home this year? Take into account the challenge of rental affordability that has persisted for years. Rents in Nassau County and Queens have climbed steadily, and landlords pass rising costs on at every renewal.",
      "When you rent, your monthly payment buys you a place to live and nothing else. When you own, part of every mortgage payment reduces your loan balance. Over five or ten years that adds up to equity you can borrow against, use for your next home or pass on.",
      "A fixed-rate mortgage also locks in your biggest housing cost. Taxes and insurance change, but the principal and interest on a 30-year fixed loan stay the same from the first payment to the last. Renters have no such protection.",
      "Buying is not right for everyone. If you may move within two or three years, closing costs can outweigh the gains. If your savings would be wiped out by the down payment, it is worth waiting and using a down payment assistance program to get there sooner.",
      "If you would like a clear comparison for your situation, we will run the numbers with you: what you could buy for your current rent, what you would need for a down payment, and what programs you qualify for.",
    ],
    authorSlug: "mamun-mirza",
    publishedAt: "2026-10-27",
    tags: ["buying", "renting", "mortgage"],
  },
  {
    slug: "five-reasons-millennials-are-buying-homes",
    title: "5 Reasons Millennials Are Buying Homes",
    category: "market",
    cover: cover("post-street.jpg", "A suburban street on Long Island in autumn"),
    excerpt:
      "There are more than 72 million millennials in the United States, and they are now the largest group of home buyers. Here is what is driving them.",
    body: [
      "In the United States there is a large population of millennials, totaling over 72 million people. If you belong to this generation and have considered purchasing a home, you are not alone: millennials have been the largest group of home buyers for several years running.",
      "First, stability. After years of renting, many want a place they cannot be asked to leave at the end of a lease, and a payment that does not rise every year.",
      "Second, space. Remote and hybrid work made a home office, a yard and a second bedroom worth paying for. Long Island and the outer parts of Queens offer that space within reach of Manhattan.",
      "Third, family. Marriage, children and aging parents all push buyers toward neighborhoods with good schools, parks and room to grow.",
      "Fourth, equity. Millennials watched their parents build wealth through their homes, and they have seen rents climb with nothing to show for it. Ownership is the most common way American households build net worth.",
      "Fifth, programs. First-time buyer programs, down payment assistance and lower-down-payment loans have made the first purchase more attainable than many assume. We walk every first-time buyer through the options before they start looking.",
    ],
    authorSlug: "nazneen-mirza",
    publishedAt: "2026-09-30",
    tags: ["market", "first-time buyers"],
  },
];
