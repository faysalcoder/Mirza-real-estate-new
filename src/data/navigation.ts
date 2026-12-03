export type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string; external?: boolean }[];
};

export const mainNav: NavItem[] = [
  { label: "Buy", href: "/buy" },
  {
    label: "Sell",
    href: "/sell",
    children: [
      { label: "Home Valuation", href: "/sell/home-valuation" },
      { label: "Why List With Us", href: "/sell/why-list-with-us" },
      { label: "Seller Guide", href: "/sell/seller-guide" },
    ],
  },
  {
    label: "Communities",
    href: "/communities",
    children: [
      { label: "Manhasset", href: "/communities/manhasset" },
      { label: "Great Neck", href: "/communities/great-neck" },
      { label: "Garden City", href: "/communities/garden-city" },
      { label: "Jamaica Estates", href: "/communities/jamaica-estates" },
      { label: "Bayside", href: "/communities/bayside" },
      { label: "Floral Park", href: "/communities/floral-park" },
      { label: "All Communities", href: "/communities" },
    ],
  },
  {
    label: "About",
    href: "/about",
    children: [
      { label: "Meet The Team", href: "/about/team" },
      { label: "Testimonials", href: "/about/testimonials" },
      { label: "Consulting", href: "/consulting" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  { label: "Resources", href: "/resources" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const popularPages: { label: string; href: string }[] = [
  { label: "Buy", href: "/buy" },
  { label: "Sell", href: "/sell" },
  { label: "Home Valuation", href: "/sell/home-valuation" },
  { label: "Communities", href: "/communities" },
  { label: "About", href: "/about" },
  { label: "Resources", href: "/resources" },
  { label: "Vendors", href: "/vendors" },
  { label: "Blog", href: "/blog" },
  { label: "Home", href: "/" },
];
