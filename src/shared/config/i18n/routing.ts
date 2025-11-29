import {defineRouting} from 'next-intl/routing';
 
export const routing = defineRouting({
  locales: ['en', 'ru', 'tj', 'uz'],
  defaultLocale: 'en'
});