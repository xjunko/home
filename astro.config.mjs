// @ts-check
import { defineConfig } from "astro/config";
import { unified } from "@astrojs/markdown-remark";
import { KFChannelPostParser } from "./src/lib/parser.ts";

// https://astro.build/config
export default defineConfig({
  markdown: {
    processor: unified({
      remarkPlugins: [KFChannelPostParser],
    }),
    shikiConfig: {
      theme: 'vitesse-black'
    },
  },
  // without this the whitespace behaviour will be different compared to v6
  compressHTML: true,
  vite: {
    build: {
      cssTarget: ['chrome111', 'edge111', 'firefox114', 'safari16.4', 'ios16.4'],
    },
  },
});
