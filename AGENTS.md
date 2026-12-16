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

- Welcome media uses a CDN pointer with a bundled on-error fallback because Capacitor must display the cover offline.
- Welcome dates use device-local days and the Umm al-Qura calendar after hydration, refreshing while open so offline use and SSR remain reliable.
- Mushaf reading and search results share the same ayah-text renderer, deriving sajdah annotations from the bundled text's existing marker so Quran content and locations stay unchanged.
- Quran text is the official King Fahd Complex Hafs edition with its bundled font, stored without embedded ayah numbers and keyed by surah/ayah index, so it works offline and saved positions/favorites stay valid; no manual spelling overrides.
- QuranWordText scopes an official-glyph font subset to the small-high-yeh Nabiyyin word across reading, search and favorites; only its base yeh cmap uses the official undotted yeh outline, keeping all source text and diacritics unchanged.
- Quran search is typed-only and local; voice search was removed at the owner's request, so do not re-add microphone input.
- Contact email links use a browser-safe formatter to preserve sender input and append app attribution without introducing server-side sending.
- Adhkar content, period applicability, wording and reviewed repetition limits live in a browser-safe module with source links; morning and evening counters are separate except explicitly daily adhkar use one shared session counter to avoid duplicating daily targets; no reading data is sent or changed.
- Adhkar book navigation uses session-local per-period page positions and existing counters; manual navigation is unrestricted by repetition counts, automatic advance requires a completed repetition target, and CSS page turns respect reduced motion to preserve offline operation. Only show completion wording when all targets are met.
- The illustrated followup dashboard is presentation-only over the existing local reading hooks; preserve the legacy layout behind a reversible device preference, use existing prayer calculations only with a saved location, and link adhkar cards through validated period search parameters.
- The optional App Store update prompt runs only in the native iOS shell and compares the installed version with Apple's lookup API, staying silent offline.
- Daily goals and finish estimates use a separate device-local juz setting included in backups; fractional progress uses bundled juz boundaries, preserving legacy ayah settings and saved positions.
- Reading-cycle boundaries are derived from retained reading entries; use currentEntries for followup statistics and last position, and full entries for history. Completion is recorded centrally in useReadingLog for both home and Mushaf, with entry IDs preventing duplicate khatmahs and a same-device event refreshing counters.
- The followup statistics card links to /followup-guide, a presentation-only page using the uploaded guide asset and an explicit home link; keep reading calculations unchanged.
- The daily-goal card uses a /wird-guide overlay link below its goal controls so the explanatory page opens without intercepting goal selection; its content is presentation-only and number-free.
- Mushaf recitation (Ibrahim Al-Akhdar) streams per-ayah files from everyayah.com via a top-bar player only (no per-ayah play buttons, by owner request); it needs internet while the rest stays offline.
- Adhan alerts live on the prayer page under the times list: per-prayer device-local toggles (wird:adhan-alerts) computed from existing prayerTimes and the saved location; native schedules a rolling 7-day queue refreshed on each open (iOS limits pending notifications), web only while open.
