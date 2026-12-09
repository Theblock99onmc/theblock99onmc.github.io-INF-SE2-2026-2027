# Website

## Klantwens
Een moderne, overzichtelijke site maken voor Bouwbedrijf Bollenstreek. Bezoekers moeten de diensten, uitgevoerde projecten en contactgegevens eenvoudig kunnen vinden.

## Gebruikers en klantwaarde
- **Bezoeker:** een potentiële klant die op telefoon of computer naar diensten en eerdere projecten zoekt.
- **Klantwaarde:** meer vertrouwen door duidelijke projectvoorbeelden en eenvoudige contactmogelijkheden.
- **Hoofdtaak:** bekijk de diensten, open een portfolioartikel en neem contact op.

## Hoofdissues
- [D) Klantvraag en ontwerp](https://github.com/Theblock99onmc/theblock99onmc.github.io-INF-SE2-2026-2027/issues/14)
- [E) Bouw en eerste tests](https://github.com/Theblock99onmc/theblock99onmc.github.io-INF-SE2-2026-2027/issues/15)
- [I) Verbetering en hertests](https://github.com/Theblock99onmc/theblock99onmc.github.io-INF-SE2-2026-2027/issues/16)
- [M) Uitleg en samenwerking](https://github.com/Theblock99onmc/theblock99onmc.github.io-INF-SE2-2026-2027/issues/17)

## Website gebruiken
1. Open de [GitHub Pages-demonstratie](https://theblock99onmc.github.io/theblock99onmc.github.io-INF-SE2-2026-2027/BouwBedrijfBollenstreek/index.html).
2. Bekijk Introductie, Portfolio en Contact.
3. Test de carrousel met pijlen, bolletjes, muis en toetsenbord.
4. Open een portfolioartikel en controleer tekst, afbeeldingen en de teruglink.

Gebruik een lokale webserver tijdens het testen. `file://`-links werken niet betrouwbaar voor het laden van Markdown via `fetch`.

## Code en demo
- [Repository en broncode](https://github.com/Theblock99onmc/theblock99onmc.github.io-INF-SE2-2026-2027)
- [Live demo](https://theblock99onmc.github.io/theblock99onmc.github.io-INF-SE2-2026-2027/BouwBedrijfBollenstreek/index.html)
- [Projectcode](../BouwBedrijfBollenstreek/)
- [Handleiding artikelen toevoegen](ARTIKEL-TOEVOEGEN.md)
- [Bronnen](sources.md)

## Bestanden
- `BouwBedrijfBollenstreek/index.html` — hoofdpagina
- `BouwBedrijfBollenstreek/styles.css` — opmaak en carrousel
- `BouwBedrijfBollenstreek/scripts.js` — artikelinvoer en metadatabewerkingen
- `BouwBedrijfBollenstreek/artikel.html` — Markdown-artikelpagina
- `BouwBedrijfBollenstreek/artikelen/` — Markdown-artikelen
- `BouwBedrijfBollenstreek/Images/` — projectafbeeldingen

## Status van de verbeteringen
- De vier portfolio-items verwijzen naar de vier bestaande artikelen; titel,
  afbeelding, alt-tekst en artikellink zijn per slide op elkaar afgestemd.
- Artikelen worden uit `BouwBedrijfBollenstreek/artikelen/` geladen.
- Artikelafbeeldingen gebruiken paden vanaf de projectmap, zoals `Images/foto.jpg`.
- De foutmelding noemt het artikel en biedt een teruglink naar het portfolio.
- De rootpagina verwijst door naar de actuele demonstratie in
  `BouwBedrijfBollenstreek/`.
- Databasebesluit (bevestigd op 9 december 2026): er is geen backend/database
  nodig; de Markdown-artikelen laden en parsen via `artikel.html` volstaat.
- Dit besluit moet nog in issue #14 worden geplaatst. Voorgestelde reactie:
  “Databasebesluit: geen backend/database nodig. De portfolio-items verwijzen
  naar Markdown-artikelen in `artikelen/`, die `artikel.html` laadt en parseert;
  dit voldoet aan de klantwens.”
- Lokale en gepubliceerde hertests moeten worden vastgelegd na publicatie.

## Hoe te testen
Leg per test vast:
- Datum en URL
- Uitgevoerde handeling
- Verwachte uitkomst
- Werkelijke uitkomst
- Geslaagd of mislukt
- Commit of screenshot dat het bewijs ondersteunt
- Actie na een mislukte test

### Lokale hertest — 9 december 2026

Getest via de lokale HTTP-server op `http://localhost:8765/`:

- `http://localhost:8765/BouwBedrijfBollenstreek/index.html`: alle vier
  portfoliofoto's geladen; per
  slide stemmen titel, afbeeldingstekst en link overeen met artikel 01 t/m 04.
  Alle pijlen en bolletjes verwijzen naar bestaande slides; klikken op de
  volgende-pijl verplaatste de carrousel naar slide 2.
- `http://localhost:8765/BouwBedrijfBollenstreek/artikel.html?artikel=artikel-01`:
  HTTP-loader toont titel en tekst. Het Markdown-bestand op
  `http://localhost:8765/BouwBedrijfBollenstreek/artikelen/artikel-01.md`
  geeft HTTP 200; de afbeelding op
  `http://localhost:8765/BouwBedrijfBollenstreek/Images/Dak-kapel-732x1024.jpg`
  geeft HTTP 200 en wordt in het artikel getoond.
- `http://localhost:8765/BouwBedrijfBollenstreek/artikel.html?artikel=artikel-02`:
  juiste titel en artikeltekst getoond.
- `http://localhost:8765/BouwBedrijfBollenstreek/artikel.html?artikel=artikel-bestaat-niet`:
  het Markdown-bestand geeft HTTP 404; de pagina toont een begrijpelijke
  melding en teruglink naar het portfolio.
- Met `prefers-reduced-motion: reduce`: `animation-name: none` en
  `scroll-behavior: auto`; klikken op navigatiebolletje 3 veranderde de hash
  naar `#carousel__slide3` en scrolde naar die slide.
- De repository-root verwijst door naar `BouwBedrijfBollenstreek/`.

De GitHub Pages-versie is nog niet opnieuw getest: wijzigingen moeten eerst
worden gepubliceerd. Herhaal deze controles daarna op de live URL.

Test minstens:
1. Introductie-, Portfolio- en Contact-links
2. Elke carrousel-slide
3. Vorige-, volgende- en navigatieknoppen
4. Toetsenbordbediening
5. Openen van elk artikel
6. Laden van afbeeldingen
7. Teruglink naar het portfolio
8. Niet-bestaand of ongeldig artikel
9. Mobiele weergave
10. Verminderde beweging (`prefers-reduced-motion`)
11. De live GitHub Pages-versie na een push

## Taken en rollen
- **Theblock99:** vindt en beheert issues en helpt werk uitvoeren.
- **Nicer-the-great:** onderzoekt, lost issues op en levert de technische implementatie.
- **Informaticadocent:** begeleidt het project en beoordeelt het resultaat.

## Samenwerking
- Gebruik issues voor taken en wijken een taak toe aan een eigenaar.
- Voeg concrete voortgang, beslissingen, testresultaten en blokkades toe.
- Vermeld datum en tijd bij een werklog.
- Link naar commit, code of screenshot waar een resultaat kan worden gecontroleerd.
- Sluit een issue pas wanneer acceptatiecriteria zijn gehaald en hertests zijn gedocumenteerd.
- Verwijs vanuit de verbeterissues naar oudere testresultaten en nieuwe hertests.

## Rubricbewijslocaties
- [D — Klantvraag en ontwerp](https://github.com/Theblock99onmc/theblock99onmc.github.io-INF-SE2-2026-2027/issues/14)
- [E — Bouw en eerste tests](https://github.com/Theblock99onmc/theblock99onmc.github.io-INF-SE2-2026-2027/issues/15)
- [I — Verbetering en hertests](https://github.com/Theblock99onmc/theblock99onmc.github.io-INF-SE2-2026-2027/issues/16)
- [M — Uitleg en samenwerking](https://github.com/Theblock99onmc/theblock99onmc.github.io-INF-SE2-2026-2027/issues/17)

## Opleverchecklist
- [ ] D, E, I en M bevatten alle vereiste rolbijdragen.
- [x] Carrousel, links en artikelbestanden verwijzen naar hetzelfde artikel.
- [ ] Markdown-artikelen laden lokaal en via GitHub Pages.
- [ ] Alle afbeeldingen laden en hebben passende tekstalternatieven.
- [x] Placeholderinhoud en Lorem Ipsum zijn verwijderd.
- [ ] Gewone, moeilijke en foutgevallen zijn getest.
- [ ] Hertests zijn geslaagd en gedocumenteerd.
- [ ] Mobiele, toetsenbord- en verminderde-bewegingstoegang zijn gecontroleerd.
- [ ] README en handleidingen beschrijven de actuele code.
- [ ] Klantfeedback of een reden waarom deze ontbreekt is vastgelegd.