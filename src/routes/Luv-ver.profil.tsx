import { createFileRoute } from '@tanstack/react-router';
import { LuvLanding } from '@/components/dating/luv-landing';
import { CANONICAL_URL, PROFILE_IMAGE_URL, luvCampaign } from '@/config/site';

export const Route = createFileRoute('/Luv-ver/profil')({
  head: () => ({ meta: [
    { title: `Prywatny podgląd profilu — ${luvCampaign.brand} | 18+` },
    { name: 'description', content: 'Odkryj ukryty podgląd i proponowane profile. Wybierz opcjonalnie swój wiek i sprawdź możliwości rozmowy w serwisie randkowym. Tylko 18+.' },
    { property: 'og:title', content: `Prywatny podgląd — pierwszy krok do rozmowy | ${luvCampaign.brand}` },
    { property: 'og:description', content: 'Ukryte zdjęcia, proponowane profile i Twój kolejny krok do nowych znajomości. Strona promocyjna dla osób pełnoletnich.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
    { property: 'og:image', content: PROFILE_IMAGE_URL },
    { name: 'twitter:image', content: PROFILE_IMAGE_URL },
  ], links: CANONICAL_URL.startsWith('https://') ? [{ rel: 'canonical', href: `${CANONICAL_URL}/Luv-ver/profil` }] : [] }),
  component: LuvLanding,
});