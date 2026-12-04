import type { Vendor } from "@/data/types";

// Categories match the model site's directory. Vendor entries are filled in by the client
// from the dashboard; one example entry per category is omitted on purpose so no invented
// business names ship. Empty categories render with a "Recommendations coming soon" line.
export const vendorCategories: string[] = [
  "Air & Water Treatment",
  "Appliance Repair",
  "Chimney Services",
  "Contractors (General)",
  "Drilling & Water Treatment",
  "Electricians",
  "Engineering & Structural Services",
  "Flooring",
  "Garbage & Trash Removal",
  "Home Inspection",
  "Land Surveying",
  "Lawn & Snow Care",
  "Legal Services",
  "Lending Services",
  "Moving Services",
  "Painters",
  "Pest Control",
  "Pools & Pool Inspections",
  "Propane Services",
  "Radon Mitigation",
  "Roofing",
  "Septic Services",
  "Tree Services",
];

export const vendors: Vendor[] = [
  {
    id: "ccm",
    name: "Cross Country Mortgage, Mamun Mirza",
    category: "Lending Services",
    website: "https://crosscountrymortgage.com/Mamun-Mirza/",
    notes: "Pre-approvals verified for every offer we present.",
  },
];
