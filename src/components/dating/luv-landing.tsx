import { useState } from 'react';
import { Check, LockKeyhole, MessageCircle, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CTA, ExperienceProvider, useVariant } from './experience';
import { SiteHeader, SiteFooter, SuggestedProfiles } from './landing';
import { CTA_PLACEMENT_VARIANTS, luvCampaign, PROFILE_IMAGE_URL, site } from '@/config/site';
import { track } from '@/lib/landing-analytics';

function LuvContent() {
  const [age, setAge] = useState('');
  const variant = useVariant();
  const above = variant.experiment === 'ctaplace' && CTA_PLACEMENT_VARIANTS[variant.index]?.position === 'above';
  return <>
    <SiteHeader brandName={luvCampaign.brand} />
    <main>
      <section className="luv-hero" aria-labelledby="luv-title">
        <img className="luv-backdrop" src={PROFILE_IMAGE_URL} alt="" fetchPriority="high" />
        <div className="luv-hero-content">
          <span className="luv-eyebrow"><LockKeyhole size={13} aria-hidden="true" />{luvCampaign.label}</span>
          <div className="luv-avatar"><img src={PROFILE_IMAGE_URL} alt="Rozmyte zdjęcie ukrytego profilu" /><span><LockKeyhole size={18} aria-hidden="true" /></span></div>
          <h1 id="luv-title">{luvCampaign.title}</h1>
          <h2>{luvCampaign.intro}</h2>
          {above && <CTA source="hero" />}
          <p>{luvCampaign.description}</p>
          {!above && <CTA source="hero" />}
          <CTA source="luv-message" label="Sprawdź możliwości rozmowy" secondary />
          <small><ShieldCheck size={14} aria-hidden="true" />{site.copy.destinationNote}</small>
        </div>
      </section>
      <div className="luv-main">
        <section id="age-selection" className="luv-age profile-inner" tabIndex={-1} aria-labelledby="luv-age-title">
          <span className="luv-section-label">TWÓJ KOLEJNY KROK</span>
          <h2 id="luv-age-title">{site.copy.ageTitle}</h2>
          <p>{site.copy.ageIntro}</p>
          <div className="age-options" role="group" aria-label="Opcjonalny przedział wiekowy">
            {luvCampaign.ageGroups.map(group => <Button key={group} variant="outline" className={`age-option${age === group ? ' selected' : ''}`} aria-label={`${group} lat`} aria-pressed={age === group} onClick={() => { setAge(group); track('age_group_selected', { age_group: group }); }}>
              <Check className="age-check" size={16} aria-hidden="true" /><span className="age-number">{group}</span><span className="age-unit">lat</span>
            </Button>)}
          </div>
          <p className="age-feedback" aria-live="polite">{age ? `Wybrano ${age} lat. ${site.copy.ageSelected}` : site.copy.ageOptional}</p>
          <CTA source="profile-age" label={site.copy.ageCta} />
          {!age && <CTA source="profile-age-skip" label={site.copy.ageSkip} secondary />}
        </section>
        <SuggestedProfiles intro={luvCampaign.suggestedIntro} closing={luvCampaign.suggestedClosing} />
        <section className="luv-conversation" aria-labelledby="luv-conversation-title">
          <MessageCircle size={28} aria-hidden="true" />
          <h2 id="luv-conversation-title">Pierwsza rozmowa? Zacznij od „cześć”.</h2>
          <p>{site.copy.profileIntro}</p>
          <CTA source="luv-bottom" label="Sprawdź dostępne profile" />
          <small>{site.copy.destinationNote}</small>
        </section>
      </div>
    </main>
    <SiteFooter brandName={luvCampaign.brand} />
  </>;
}

export function LuvLanding() {
  return <div className="luv-page"><ExperienceProvider><LuvContent /></ExperienceProvider></div>;
}