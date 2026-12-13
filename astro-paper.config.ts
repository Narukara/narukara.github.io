import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    url: "https://narukara.github.io/",
    title: "Narukara",
    author: "Narukara",
    profile: "https://github.com/narukara",
    description: "Narukara 的个人博客与网页工具。",
    lang: "zh",
    timezone: "Asia/Shanghai",
    ogImage: "default-og.png",
  },
  features: { dynamicOgImage: false, showBackButton: true, toc: true },
  socials: [{ name: "github", url: "https://github.com/narukara" }],
});
