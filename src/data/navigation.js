export const NAV_ITEMS = [
  {
    id: "home",
    label: "Home",
    iconKey: "home",
    external: false,
    trackActive: true,
    showInFooter: true,
  },
  {
    id: "about",
    label: "About",
    iconKey: "about",
    external: false,
    trackActive: true,
    showInFooter: true,
  },
  {
    id: "toolkit",
    label: "Expertise",
    iconKey: "expertise",
    external: false,
    trackActive: true,
    showInFooter: true,
  },
  {
    id: "projects",
    label: "Projects",
    iconKey: "projects",
    external: false,
    trackActive: true,
    showInFooter: true,
  },
  {
    id: "experience",
    label: "Experience",
    iconKey: "experience",
    external: false,
    trackActive: true,
    showInFooter: true,
  },
  {
    id: "journey",
    label: "Journey",
    iconKey: "journey",
    external: false,
    trackActive: true,
    showInFooter: true,
  },
  {
    id: "achievements",
    label: "Achievements",
    iconKey: "achievements",
    external: false,
    trackActive: true,
    showInFooter: true,
  },
  {
    id: "github",
    label: "GitHub",
    iconKey: "github",
    external: true,
    trackActive: false,
    href: "https://github.com/uiaryanyadav1109-dev",
    showInFooter: false,
  },
  {
    id: "leetcode",
    label: "LeetCode",
    iconKey: "leetcode",
    external: true,
    trackActive: false,
    href: "https://leetcode.com/u/aryanyadav_11/",
    showInFooter: false,
  },
  {
    id: "contact",
    label: "Contact",
    iconKey: "contact",
    external: false,
    trackActive: true,
    isCta: true,
    showInFooter: true,
  },
];

export const INTERNAL_SECTION_IDS = NAV_ITEMS.filter(
  (item) => item.trackActive && !item.external
).map((item) => item.id);

export const FOOTER_NAV_ITEMS = NAV_ITEMS.filter((item) => item.showInFooter);
