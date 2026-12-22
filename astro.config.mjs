// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
export default defineConfig({
    i18n: {
    locales: ["en", "fa", "my", "zh-CN"],
    defaultLocale: "en",
    },
    fonts: [{
      name: "DM Sans",
      cssVariable: "--font-global",
      provider: fontProviders.google(),
      // Default included:
      weights: [300, 400, 500, 600, 700, 800,900],
      // styles: ["normal", "italic"],
      // subsets: ["latin"],
      // fallbacks: ["sans-serif"],
      // formats: ["woff2"],
    }],
    site: "https://www.bayconstructive.com",
    vite: {
    css: {
        preprocessorOptions: {
        scss: {
            silenceDeprecations: ['import']
        }
        }
    }
    }
});
