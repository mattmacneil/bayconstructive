// @ts-check
import { defineConfig } from 'astro/config';
export default defineConfig({
    site: "https://www.bayconstructive.com",
    i18n: {
    locales: ["en", "fa", "my", "zh-CN"],
    defaultLocale: "en",
    }
});
