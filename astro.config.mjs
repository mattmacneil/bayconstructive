// @ts-check
import { defineConfig } from 'astro/config';
export default defineConfig({
    i18n: {
    locales: ["en", "fa", "my", "zh-CN"],
    defaultLocale: "en",
    },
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
