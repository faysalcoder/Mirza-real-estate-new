import type { SiteSettings } from "@/data/types";

export const site: SiteSettings = {
  brandName: "Mirza Real Estate",
  legalName: "Mirza Real Estate Advisors",
  // TODO client Q1: confirm brokerage (eXp Realty vs VORO Inc.) before launch.
  brokerage: "eXp Realty",
  licenseLine: "Licensed real estate salespersons and associate brokers in the State of New York.",
  address: { street: "1129 Northern Blvd", city: "Manhasset", state: "NY", zip: "11030" },
  phone: "+1 516 373 8609",
  phoneDisplay: "(516) 373-8609",
  sms: "+15163738609",
  email: "mirza@mirzarealestate.com",
  hours: [
    { days: "Monday to Friday", time: "9:00 am to 7:00 pm" },
    { days: "Saturday", time: "10:00 am to 5:00 pm" },
    { days: "Sunday", time: "By appointment" },
  ],
  social: {
    instagram: "https://www.instagram.com/mirzarealestateadvisors/",
    facebook: "https://www.facebook.com/mirzarealestateadvisors",
  },
  idxSearchUrl: "https://nazneen.searchhomesinlongisland.com/",
  instantValuationUrl:
    "https://nazneen.searchhomesinlongisland.com/seller/homeestimate/GetFreeHomeAppraisal",
  mortgageUrl: "https://crosscountrymortgage.com/Mamun-Mirza/",
  dpaUrl: "https://www.workforce-resource.com/dpr/pmt/OneKey/NAZNEEN_MIRZA",
  heroesUrl: "https://ahhlusa.com/mirzarea/",
  fairHousingUrl: "https://dos.ny.gov/system/files/documents/2024/01/fairhousingnotice.pdf",
  mlsDisclaimer:
    "The data relating to real estate on this website comes in part from the Internet Data Exchange program of OneKey MLS. All information is deemed reliable but not guaranteed and should be independently verified. All properties are subject to prior sale, change, or withdrawal. Listings marked as samples are illustrative and not offers of real property.",
  serviceAreas: ["Nassau County", "Suffolk County", "Queens"],
};
