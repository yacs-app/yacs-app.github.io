export const site = {
  name: "YACS",
  longName: "Yet Another Chatting Software",
  tagline: "Talk, chat and share anything with anyone — without sharing contacts.",
  url: "https://yacs-app.github.io",
  repo: "https://github.com/yacs-app/yacs",
  image: "ghcr.io/yacs-app/yacs",
  license: "Apache-2.0",
  licenseUrl: "https://github.com/yacs-app/yacs/blob/main/LICENSE",
};

export type DocLink = { title: string; href: string };
export type DocSection = { title: string; items: DocLink[] };

export const docsNav: DocSection[] = [
  {
    title: "Getting started",
    items: [
      { title: "Introduction", href: "/docs/" },
      { title: "Quick start", href: "/docs/quick-start/" },
      { title: "Self-hosting", href: "/docs/self-hosting/" },
      { title: "Configuration", href: "/docs/configuration/" },
    ],
  },
  {
    title: "Using YACS",
    items: [
      { title: "Accounts & devices", href: "/docs/accounts/" },
      { title: "Conversations", href: "/docs/conversations/" },
      { title: "Nearby discovery", href: "/docs/nearby/" },
      { title: "Calls", href: "/docs/calls/" },
      { title: "File sharing", href: "/docs/file-sharing/" },
    ],
  },
  {
    title: "Development",
    items: [
      { title: "Architecture", href: "/docs/architecture/" },
      { title: "HTTP API", href: "/docs/http-api/" },
      { title: "Realtime events", href: "/docs/realtime/" },
      { title: "@yacs/webshare", href: "/docs/webshare/" },
      { title: "Contributing", href: "/docs/contributing/" },
    ],
  },
];

export const docsFlat = docsNav.flatMap((s) => s.items);
