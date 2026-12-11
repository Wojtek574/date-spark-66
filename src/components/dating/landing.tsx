import { useState } from 'react';
import { ArrowUpRight, Check, LockKeyhole, MapPin, ShieldCheck } from 'lucide-react';
import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { CTA, Brand, ExperienceProvider, useVariant } from './experience';
import { site, PROFILE_IMAGE_URL, CTA_PLACEMENT_VARIANTS } from '@/config/site';
import { track } from '@/lib/landing-analytics';
import { useSuggestedRotation } from '@/lib/suggested-rotation';
import profil01 from '@/assets/suggested/profil-01.webp';
import profil02 from '@/assets/suggested/profil-02.webp';
import profil03 from '@/assets/suggested/profil-03.webp';
import profil04 from '@/assets/suggested/profil-04.webp';
import profil05 from '@/assets/suggested/profil-05.webp';
import profil06 from '@/assets/suggested/profil-06.webp';
import profil07 from '@/assets/suggested/profil-07.webp';
import profil08 from '@/assets/suggested/profil-08.webp';
import profil09 from '@/assets/suggested/profil-09.webp';
import profil10 from '@/assets/suggested/profil-10.webp';
import profil11 from '@/assets/suggested/profil-11.webp';
import profil12 from '@/assets/suggested/profil-12.webp';
import profil13 from '@/assets/suggested/profil-13.webp';
import profil14 from '@/assets/suggested/profil-14.webp';
import profil15 from '@/assets/suggested/profil-15.webp';
import profil16 from '@/assets/suggested/profil-16.webp';
import profil17 from '@/assets/suggested/profil-17.webp';
import profil18 from '@/assets/suggested/profil-18.webp';
import profil19 from '@/assets/suggested/profil-19.webp';
import profil20 from '@/assets/suggested/profil-20.webp';
import profil21 from '@/assets/suggested/profil-21.webp';
import profil22 from '@/assets/suggested/profil-22.webp';
import profil23 from '@/assets/suggested/profil-23.webp';
import profil24 from '@/assets/suggested/profil-24.webp';
import profil25 from '@/assets/suggested/profil-25.webp';
import profil26 from '@/assets/suggested/profil-26.webp';
import profil27 from '@/assets/suggested/profil-27.webp';
import profil28 from '@/assets/suggested/profil-28.webp';
import profil29 from '@/assets/suggested/profil-29.webp';
import profil30 from '@/assets/suggested/profil-30.webp';
import profil31 from '@/assets/suggested/profil-31.webp';
import profil32 from '@/assets/suggested/profil-32.webp';
import profil33 from '@/assets/suggested/profil-33.webp';
import profil34 from '@/assets/suggested/profil-34.webp';
import profil35 from '@/assets/suggested/profil-35.webp';
import profil36 from '@/assets/suggested/profil-36.webp';
import profil37 from '@/assets/suggested/profil-37.webp';
import profil38 from '@/assets/suggested/profil-38.webp';
import profil39 from '@/assets/suggested/profil-39.webp';
import profil40 from '@/assets/suggested/profil-40.webp';

export function HiddenProfile() {
  const variant = useVariant();
  const [age, setAge] = useState('');
  const ctaAbove = variant.experiment === 'ctaplace' && CTA_PLACEMENT_VARIANTS[variant.index]?.position === 'above';
  const headline = site.headlines[variant.experiment === 'headline' ? variant.index : 0] ?? 'Profil ukryty';
  return <article className={`single-profile ${variant.experiment === 'profile' && variant.index === 1 ? 'profile-alternative' : ''}`} aria-labelledby="profile-title">
    <div className="profile-cover" aria-hidden="true"><img className="profile-cover-photo" src={PROFILE_IMAGE_URL} alt="" /></div>
    <div className="profile-inner">
      <div className="locked-avatar"><img className="profile-avatar-photo" src={PROFILE_IMAGE_URL} alt="Rozmyte zdjęcie ukrytego profilu" /></div>
      <span className="profile-status"><LockKeyhole size={12} /> PRYWATNY PODGLĄD</span>
      <h1 id="profile-title">{headline}</h1>
      <div className="hidden-location"><MapPin size={16} /><span aria-label="Lokalizacja ukryta" /></div>
      <div className="private-fields" aria-hidden="true"><i /><i /><i /></div>
      {ctaAbove && <CTA source="hero" />}
      <div className="profile-message"><LockKeyhole size={20} /><h2>Nie wszystko widać od razu.</h2><p>{site.copy.profileIntro}</p></div>
      {!ctaAbove && <CTA source="hero" />}
      {!(variant.experiment === 'secondary' && variant.index === 1) && <CTA source="profile-secondary" label="Sprawdź możliwości rozmowy" secondary />}
      <div className="profile-assurance"><ShieldCheck size={14} /> {site.copy.destinationNote}</div>
      <section id="age-selection" className="profile-age" tabIndex={-1} aria-labelledby="age-title">
        <h2 id="age-title">{site.copy.ageTitle}</h2>
        <p className="age-intro">{site.copy.ageIntro}</p>
        <div className="age-options" role="group" aria-label="Opcjonalny przedział wiekowy">
          {site.ageGroups.map(group => <Button key={group} variant="outline" aria-label={`${group} lat`} aria-pressed={age === group} className={age === group ? 'age-option selected' : 'age-option'} onClick={() => { setAge(group); track('age_group_selected', { age_group: group }); }}>
            <Check className="age-check" size={16} aria-hidden="true" />
            <span className="age-number">{group}</span><span className="age-unit">lat</span>
          </Button>)}
        </div>
        <p className="age-feedback" aria-live="polite">{age ? <><Check size={14} aria-hidden="true" /> Wybrano {age} lat. {site.copy.ageSelected}</> : site.copy.ageOptional}</p>
        <CTA source="profile-age" label={site.copy.ageCta} />
        {!age && <CTA source="profile-age-skip" label={site.copy.ageSkip} secondary />}
      </section>
    </div>
  </article>;
}
const SUGGESTED_PHOTOS = [profil01, profil02, profil03, profil04, profil05, profil06, profil07, profil08, profil09, profil10, profil11, profil12, profil13, profil14, profil15, profil16, profil17, profil18, profil19, profil20, profil21, profil22, profil23, profil24, profil25, profil26, profil27, profil28, profil29, profil30, profil31, profil32, profil33, profil34, profil35, profil36, profil37, profil38, profil39, profil40];

export function SuggestedProfiles({ intro, closing }: { intro?: string; closing?: string } = {}) {
  const visible = useSuggestedRotation(SUGGESTED_PHOTOS.length);
  return <section className="suggested-section" aria-labelledby="suggested-title">
    <h2 id="suggested-title">Proponowane profile</h2>
    <p className="suggested-intro">{intro ?? 'Zainteresował Cię podgląd? Zrób pierwszy krok do rozmowy.'}</p>
    <div className="suggested-grid">
      {visible.map(i => {
        const photo = SUGGESTED_PHOTOS[i];
        if (!photo) return null;
        return <article key={photo} className="suggested-card">
        <Button type="button" variant="ghost" className="suggested-avatar" aria-label="Odblokuj zdjęcie profilu" onClick={event => event.currentTarget.closest('article')?.querySelector<HTMLButtonElement>(`[data-cta-source="grid-${i + 1}-view"]`)?.click()}>
          <img className="suggested-avatar-photo" src={photo} alt="Rozmyte zdjęcie ukrytego profilu" loading="lazy" decoding="async" width={300} height={400} />
          <span className="suggested-unlock" aria-hidden="true"><LockKeyhole size={14} /> Zobacz profil<ArrowUpRight size={14} /></span>
        </Button>
        <span className="profile-status"><LockKeyhole size={12} /> Profil ukryty</span>
        <CTA source={`grid-${i + 1}`} label="Napisz wiadomość" />
        <CTA source={`grid-${i + 1}-view`} label="Sprawdź profil" secondary />
      </article>;
      })}
    </div>
    <div className="suggested-more">
      <p>{closing ?? 'Twój kolejny krok do nowych znajomości.'}</p>
      <CTA source="grid-bottom" label="Sprawdź dostępne profile" />
      <small>{site.copy.destinationNote}</small>
    </div>
  </section>;
}

export function SiteHeader({ brandName }: { brandName?: string } = {}) {
  return <header className="site-header"><div className="container header-inner"><Brand name={brandName} /><div className="header-right"><Link to="/profil" className="header-profile-link">Profil</Link><span className="adult-badge">18+</span><CTA source="header" label="Załóż konto" /></div></div></header>;
}

export function ProfilePageLabel() {
  return <div className="profile-page-label"><span>PODGLĄD PROFILU</span><span><LockKeyhole size={12} /> Dostęp prywatny</span></div>;
}

export function SiteFooter({ brandName }: { brandName?: string } = {}) { return <footer><div className="container"><div className="footer-top"><Brand name={brandName} /><span>Nowe znajomości zaczynają się od Ciebie.</span><span className="adult-badge">18+</span></div><div className="footer-links"><Link to="/profil">Profil</Link><Link to="/Dojrzale-randkowanie">Dojrzałe randkowanie</Link><Link to="/Luv-ver/profil">Prywatny podgląd</Link>{Object.entries(site.documents).map(([key, doc]) => <Link key={key} to="/informacje/$document" params={{ document: key }}>{doc.title}<ArrowUpRight size={12} /></Link>)}<Link to="/raportowanie">Konfiguracja i pomiar</Link></div><div className="footer-bottom"><span>© 2026 {brandName ?? site.name}.</span></div></div></footer>; }


export function HowItWorks() {
  const steps = [
    ['Wybierz grupę wieku', 'Jedno kliknięcie, żeby zacząć.'],
    ['Załóż konto', 'Krótki formularz w serwisie randkowym.'],
    ['Odblokuj profile', 'Zobacz zdjęcia bez rozmycia i napisz pierwszą wiadomość.'],
  ];
  return <section className="how-section" aria-labelledby="how-title">
    <h2 id="how-title">Jak to działa?</h2>
    <ol className="how-steps">{steps.map(([t, d], i) => <li key={t}><span className="how-num">{i + 1}</span><div><strong>{t}</strong><p>{d}</p></div></li>)}</ol>
    <CTA source="how-it-works" label="Przejdź do rejestracji" />
    <p className="how-trust"><ShieldCheck size={14} aria-hidden="true" /> Tylko dla osób pełnoletnich · Bezpieczne połączenie</p>
  </section>;
}

export function Landing() { return <ExperienceProvider><SiteHeader /><main className="profile-page"><ProfilePageLabel /><HiddenProfile /><SuggestedProfiles /><HowItWorks /></main><SiteFooter /></ExperienceProvider>; }
