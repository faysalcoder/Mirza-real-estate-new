import type { SeedCommunity as Community } from "./types";

const img = (file: string, alt: string) => ({
  src: `/images/stand-ins/${file}`,
  alt,
  width: 1800,
  height: 1200,
});

export const communities: Community[] = [
  {
    slug: "manhasset",
    name: "Manhasset",
    tagline: "Tree-lined streets, the Miracle Mile and a 35-minute ride to Penn Station.",
    hero: img("community-manhasset.jpg", "A residential street in Manhasset, New York"),
    intro: [
      "Manhasset sits on the North Shore of Nassau County, about 20 miles east of Manhattan. Its neighborhoods, from Strathmore and Munsey Park to Plandome and Flower Hill, are known for colonial and Tudor homes on generous lots, mature trees and quiet streets.",
      "Our office is on Northern Boulevard in the heart of Manhasset, so we see every new listing here the day it comes on. If you would like information that is not available to the public, such as past sales history and recently sold prices nearby, request it from any listing page or ask us directly.",
    ],
    highlights: [
      "Manhasset school district, consistently among the top-rated on Long Island",
      "Americana Manhasset shopping on the Miracle Mile",
      "Long Island Rail Road, Port Washington branch, about 35 minutes to Penn Station",
      "Manhasset Bay, Whitney Pond Park and the Manhasset Valley Park",
    ],
    lat: 40.7979,
    lng: -73.6996,
    featured: true,
  },
  {
    slug: "great-neck",
    name: "Great Neck",
    tagline: "A peninsula of villages with waterfront parks and a walkable downtown.",
    hero: img("community-great-neck.jpg", "A street scene in Great Neck, New York"),
    intro: [
      "Great Neck is made up of nine villages on a peninsula that reaches into Long Island Sound. Housing ranges from pre-war co-ops and condos near the train station to estates in Kings Point and Saddle Rock.",
      "Buyers come to Great Neck for its schools, its downtown along Middle Neck Road and the short commute. We help them weigh the villages against each other, because taxes, lot sizes and the walk to the station differ from one to the next.",
    ],
    highlights: [
      "Great Neck public schools and the Great Neck Library system",
      "Steppingstone Park and the Great Neck Park District's waterfront",
      "LIRR Port Washington branch, about 30 minutes to Penn Station",
      "Restaurants and shops along Middle Neck Road",
    ],
    lat: 40.8007,
    lng: -73.7285,
    featured: true,
  },
  {
    slug: "garden-city",
    name: "Garden City",
    tagline: "A planned village of wide boulevards, Tudor homes and a classic main street.",
    hero: img("community-garden-city.jpg", "Garden City, New York"),
    intro: [
      "Garden City was laid out in the 1870s and still looks like it: wide, tree-lined streets, a central cathedral and homes that range from brick colonials to grand Tudors. Seventh Street and Franklin Avenue hold the village's shops and restaurants.",
      "The village has its own police, schools and parks, and three LIRR stations. It is one of the most consistently in-demand markets in central Nassau County.",
    ],
    highlights: [
      "Garden City school district and Adelphi University",
      "Three LIRR stations: Garden City, Nassau Boulevard and Stewart Manor",
      "Roosevelt Field and the Seventh Street shopping district",
      "Garden City Golf Club and the Cherry Valley Club",
    ],
    lat: 40.7268,
    lng: -73.6343,
    featured: true,
  },
  {
    slug: "jamaica-estates",
    name: "Jamaica Estates",
    tagline: "Hillside Tudors and colonials on winding streets in central Queens.",
    hero: img("community-jamaica-estates.jpg", "Jamaica Estates, Queens"),
    intro: [
      "Jamaica Estates is a residential enclave in Queens, developed in the early 1900s with private streets, hills and large detached homes. Tudor, colonial and Mediterranean houses sit on wooded lots that feel far from the city grid.",
      "The neighborhood borders Cunningham Park and is served by the F train at 179th Street and Union Turnpike, which makes it popular with buyers who want a house and a one-seat ride to Manhattan.",
    ],
    highlights: [
      "Detached single-family homes on oversized lots",
      "F train at 179th Street and Jamaica-179th express service",
      "Cunningham Park, Captain Tilly Park and St. John's University nearby",
      "Union Turnpike and Hillside Avenue shopping",
    ],
    lat: 40.7183,
    lng: -73.7838,
    featured: true,
  },
  {
    slug: "bayside",
    name: "Bayside",
    tagline: "Waterfront parks, strong schools and a village feel in northeast Queens.",
    hero: img("community-bayside.jpg", "Bayside, Queens"),
    intro: [
      "Bayside stretches from Little Neck Bay to Alley Pond Park in northeast Queens. Bay Terrace, Bayside Hills and Oakland Gardens each have their own character, from garden apartments and co-ops to brick Tudors and center-hall colonials.",
      "Bell Boulevard is the neighborhood's main street, with the LIRR Bayside station at its center. Many of our Queens buyers start their search here because it offers a house, a yard and a short commute.",
    ],
    highlights: [
      "School District 26, among the highest-performing in New York City",
      "LIRR Port Washington branch, about 30 minutes to Penn Station",
      "Crocheron Park, Alley Pond Park and the Bay Terrace waterfront",
      "Bell Boulevard restaurants and the Bay Terrace shopping center",
    ],
    lat: 40.7685,
    lng: -73.7718,
    featured: true,
  },
  {
    slug: "floral-park",
    name: "Floral Park",
    tagline: "A village on the Queens and Nassau line with homes for first-time buyers.",
    hero: img("community-floral-park.jpg", "Floral Park, New York"),
    intro: [
      "Floral Park straddles the border of Queens and Nassau County. Its grid of Cape Cods, colonials and Tudors on modest lots, together with a downtown along Tulip Avenue and Jericho Turnpike, makes it one of the most approachable villages for buyers entering the market.",
      "The village has its own LIRR station and borders Belmont Park and the new UBS Arena. We handle many first purchases here, as well as sales for families moving up within the village.",
    ],
    highlights: [
      "Floral Park-Bellerose and Sewanhaka school districts",
      "LIRR Hempstead branch, about 35 minutes to Penn Station",
      "Tulip Avenue and Jericho Turnpike shops",
      "Centennial Gardens and the Belmont Park area",
    ],
    lat: 40.7237,
    lng: -73.7049,
    featured: true,
  },
];
