import { createFileRoute } from '@tanstack/react-router';
import { MatureLanding } from '@/components/dating/mature-landing';
import { PROFILE_IMAGE_URL } from '@/config/site';

export const Route = createFileRoute('/Dojrzale-randkowanie')({
  head: () => ({ meta: [
    { title: 'Dojrzałe randkowanie — nowy rozdział znajomości | blink-match 18+' },
    { name: 'description', content: 'Dojrzałe randkowanie w Twoim tempie. Sprawdź ukryte podglądy profili i możliwości rozmowy w serwisie zewnętrznym. Wyłącznie dla osób 18+.' },
    { property: 'og:title', content: 'Dojrzałe randkowanie — nowy rozdział znajomości' },
    { property: 'og:description', content: 'Na nowe znajomości nie jest za późno. Zrób pierwszy krok w swoim tempie. Strona promocyjna 18+.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
    { property: 'og:image', content: PROFILE_IMAGE_URL },
    { name: 'twitter:image', content: PROFILE_IMAGE_URL },
  ] }),
  component: MatureLanding,
});