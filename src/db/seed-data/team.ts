import type { SeedTeamMember as TeamMember } from "./types";

export const team: TeamMember[] = [
  {
    slug: "nazneen-mirza",
    name: "Nazneen Mirza",
    title: "Associate Broker, Team Lead",
    // TODO client Q3: license number.
    phone: "+1 516 373 8609",
    email: "mirza@mirzarealestate.com",
    photo: { src: "/images/team/nazneen.jpg", alt: "Nazneen Mirza", width: 915, height: 982 },
    shortBio:
      "Nazneen leads the team's listings and buyer representation across Nassau County and Queens.",
    bio: [
      "Nazneen Mirza is a New York State licensed associate broker and the lead agent of the Mirza team. Her business is built on one principle: it is all about you. She takes the time to understand what you want, answers your questions, returns calls and emails the same day, and tells you the truth about the market.",
      "For sellers, Nazneen prices from the market, not from hope. She evaluates your home against recent sales, advises on condition and staging, and runs a marketing plan that puts the property in front of buyers through every channel available. She presents every offer, explains its terms and contingencies, and negotiates for the best result.",
      "For buyers, she coordinates showings around your schedule, reviews offers and contingencies with you, keeps inspections and the loan process on track, and guides you through closing. Many of her clients come back for their next move, and send their families and friends.",
    ],
    languages: ["English", "Bengali", "Hindi", "Urdu"],
    order: 1,
  },
  {
    slug: "mamun-mirza",
    name: "Mamun Mirza",
    title: "Licensed Real Estate Salesperson",
    // TODO client Q3: license number and title.
    phone: "+1 516 373 8609",
    email: "mirza@mirzarealestate.com",
    photo: { src: "/images/team/mamun.jpg", alt: "Mamun Mirza", width: 717, height: 769 },
    shortBio:
      "Mamun represents buyers and sellers and brings mortgage experience to every transaction.",
    bio: [
      "Mamun Mirza is a licensed real estate salesperson with the Mirza team and a mortgage professional with Cross Country Mortgage. That combination means his clients get a clear picture of what they can afford before they start looking, and sellers get offers backed by verified pre-approvals.",
      "On the listing side, Mamun manages the offer process: every buyer submits a valid pre-approval or, for cash buyers, proof of funds, and every offer is presented to the seller with its terms laid out plainly. On the buying side, he helps clients structure offers that stand out in competitive situations without overpaying.",
      "He works throughout Nassau County, Suffolk County and Queens, with a focus on first-time buyers, investors and families moving up.",
    ],
    languages: ["English", "Bengali"],
    order: 2,
  },
];
