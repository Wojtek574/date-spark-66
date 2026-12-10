<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Architecture
- Keep campaign pages as separate leaf routes with scoped CSS tokens and reuse the existing experience, validated CTAs and suggested rotation; campaign styling must not alter the original landing.
- Allow campaign-specific suggested-profile introductory copy through optional props while keeping the same photo rotation and outbound CTAs, so campaign messaging does not change existing pages.
- Keep suggested-card image actions scoped to their own card and delegate to its shared CTA, so rotating photos retain correct outbound attribution without global selectors.
- Resolve shared profile media from its asset pointer against the verified Lovable asset-serving origin, not the visitor's domain, because custom-domain hosts may not proxy asset paths.
- Keep suggested-profile card photos as bundled local WebP assets under `src/assets/suggested` (not asset-pointer URLs) so they load from the app origin on the custom domain and stay small enough for slow connections.
- Keep suggested-photo selection in the shared browser rotation hook, randomize after hydration, and retain photo-index CTA sources across rotations so SSR stays stable and clicks identify the same photo.
- Keep destination, public copy, legal links and the single active experiment in `src/config/site.ts` so campaigns can change without rewriting views.
- Route every affiliate action through the shared CTA and outbound handler; missing or unsafe destinations must show a non-redirecting error.
- Page statistics use an in-memory random visit ID and signed, same-origin server ingestion into service-only quality events; reports require a password, separate legacy/test/automation traffic, and deduplicate per visit because anonymous visits cannot identify unique people.
- Assign only one active experiment (possibly a factorial of CTA text × placement) in memory per visit, with no persistent age or experiment storage, to respect visitor privacy; once a variant clears the configured sample with non-overlapping 95% intervals, the server stores that decision and serves the winner to new visits.

- Keep conversion improvements in the shared CTA and existing profile flow, with a sticky header, viewport-aware mobile CTA and optional age-selection continuation; this keeps one destination and avoids additional registration steps.

- Keep the existing browser analytics event name stable across rebranding so configured listeners remain compatible.

- The shared CTA scrolls registration-labelled actions to the age section without outbound tracking; age continuation and other actions retain the validated outbound handler. This separates on-page navigation from external visits.
