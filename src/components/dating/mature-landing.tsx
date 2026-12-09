import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import { Check, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CTA, ExperienceProvider, useVariant } from './experience';
import { SuggestedProfiles, HowItWorks, SiteFooter } from './landing';
import { CTA_PLACEMENT_VARIANTS, matureCampaign, PROFILE_IMAGE_URL, site } from '@/config/site';
import { track } from '@/lib/landing-analytics';

function MatureContent() {
  const [age, setAge] = useState('');
  const variant = useVariant();
  const above = variant.experiment === 'ctaplace' && CTA_PLACEMENT_VARIANTS[variant.index]?.position === 'above';
  return <>
    <header className="site-header"><div className="container header-inner">
      <Link to="/Dojrzale-randkowanie" className="mature-brand"><Heart aria-hidden="true" /><span>{matureCampaign.name}</span></Link>
      <div className="header-right"><span className="adult-badge">18+</span><CTA source="header" label="Załóż konto" /></div>
    </div></header>
    <main>
      <section className="mature-hero" aria-labelledby="mature-title">
        <img className="mature-hero-photo" src={PROFILE_IMAGE_URL} alt="" />
        <div className="mature-hero-content">
          <div className="mature-eyebrow">NOWE ZNAJOMOŚCI · W TWOIM TEMPIE · 18+</div>
          <h1 id="mature-title">{matureCampaign.name}</h1>
          <h2>{matureCampaign.intro}</h2>
          {above && <CTA source="hero" />}
          <p>{matureCampaign.description}</p>
          {!above && <CTA source="hero" />}
          <small>{site.copy.destinationNote}</small>
        </div>
      </section>
      <div className="mature-main">
        <section id="age-selection" className="mature-age profile-inner" tabIndex={-1} aria-labelledby="mature-age-title">
          <h2 id="mature-age-title">{site.copy.ageTitle}</h2>
          <p>{site.copy.ageIntro}</p>
          <div className="age-options" role="group" aria-label="Opcjonalny przedział wiekowy">
            {matureCampaign.ageGroups.map(group => <Button key={group} variant="outline" className={`age-option${age === group ? ' selected' : ''}`} aria-label={`${group} lat`} aria-pressed={age === group} onClick={() => { setAge(group); track('age_group_selected', { age_group: group }); }}>
              <Check className="age-check" size={16} aria-hidden="true" /><span className="age-number">{group}</span><span className="age-unit">lat</span>
            </Button>)}
          </div>
          <p className="age-feedback" aria-live="polite">{age ? `Wybrano ${age} lat. ${site.copy.ageSelected}` : site.copy.ageOptional}</p>
          <CTA source="profile-age" label={site.copy.ageCta} />
          {!age && <CTA source="profile-age-skip" label={site.copy.ageSkip} secondary />}
        </section>
        <SuggestedProfiles />
        <HowItWorks />
      </div>
    </main>
    <SiteFooter />
  </>;
}

export function MatureLanding() {
  return <div className="mature-page"><ExperienceProvider><MatureContent /></ExperienceProvider></div>;
}