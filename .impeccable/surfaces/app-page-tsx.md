---
version: 1
slug: "app-page-tsx"
primary_target: "app/page.tsx"
related_targets: ["App.tsx"]
---

# Surface brief: home page (app/page.tsx → App.tsx)

Scope: public home page, first redesign round. Visitor mode: Persuade.
Audience: UA + IT fans (primary), sponsors and brands, media. Actions: read the story, shop #17, contact for partnerships/press.
Proof: verified honours (Club World Championships, Champions League, Scudetti, Coppa Italia, Supercoppa, 2025/26 quadruple), physical spec, photography in public/images. No invented sponsors, quotes or audience numbers.
Constraints: keep shop, newsletter, contact and EN/UK/IT i18n working; refresh facts only with sourced data and list changes for the owner. Pinned: gold, white, titanium base; Perugia flame as the one feature motif.

## Direction contract
THESIS: Oleh as a fine Swiss watch, "Calibre 17": greatness shown as precision and honours, not shouting. Refuses the category's dark hero with a giant condensed name and stats strip.
OWN-WORLD: white dial-paper ground, brushed titanium greys (#33373b / #7d8388 / #d9dcde) for structure and type, gold (#c9a24a) only for honours, indices and 17. Engraved serif numerals (Marcellus) + clean grotesk text. Hairline rules, catalogue spec tables. Flame (#ff3b1f→#ffb000) appears only as the second hand and the Perugia chapter.
STORY: visitor sees a world-class player measured like a masterpiece, believes the record (honours on the dial, spec sheet), then goes to story, shop or partnerships.
FIRST VIEWPORT: left, "Oleh Plotnytskyi / Calibre 17" headline, one-line bio, three actions (His story, Shop #17, Partnerships). Right, large titanium-bezel dial (~620px): honours around the chapter ring, seasons as hour numerals, his attack photo in the central aperture, hour/minute hands on 2025/26, flame second hand sweeping. Spec band beneath: 17 / 195 / 345 / 2028.
FORM: candidate 6 of 7 (haute-horlogerie catalogue), seed:460621b37e114525. Signature interaction: scroll turns the bezel through seasons 2015→2028, each season clicking into place with its trophy. Below: "Movement" spec sheet; "Two homes" dual-time (Vinnytsia / Perugia). Motion grammar: mechanical, stepped, eased like a watch hand.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

Resolved: honours counts verified Dec 2026 (CEV, LegaVolley, Volleyball World, Wikipedia, glavcom.ua, suspilne.media); see lib/calibre-copy.ts.
Build note: on the seasons dial the hour hand turns, not the bezel, so the season numerals stay upright and readable; each season's trophy shows under the dial with the year in the date window.
