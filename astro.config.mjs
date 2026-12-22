// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
export default defineConfig({
    i18n: {
    locales: ["en", "fa", "my", "zh-CN"],
    defaultLocale: "en",
    },
    fonts: [
        {
        name: "Manrope",
        cssVariable: "--font-global",
        provider: fontProviders.google(),
        weights: [300, 400, 500, 600, 700, 800],
        // styles: ["normal", "italic"],
        // subsets: ["latin"],
        // fallbacks: ["sans-serif"],
        // formats: ["woff2"],
        },
        {
        name: "Funnel Display",
        cssVariable: "--font-heading",
        provider: fontProviders.google(),
        weights: [300, 400, 500, 600, 700, 800],
        // styles: ["normal", "italic"],
        // subsets: ["latin"],
        // fallbacks: ["sans-serif"],
        // formats: ["woff2"],
        },
    ],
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
