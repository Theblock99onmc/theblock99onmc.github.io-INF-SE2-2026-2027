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

## Bekende verbeterpunten
- `artikel-05` wordt in slide 5 genoemd, maar bestaat niet in de artikelenmap.
- Slide 5 laadt hard-coded `artikel-02.md`, hoewel de titel naar artikel 5 verwijst.
- `scripts.js` gebruikt geen pad naar `BouwBedrijfBollenstreek/artikelen/`.
- Afbeeldingspaden en Markdown-links moeten lokaal en op GitHub Pages worden getest.
- `artikel-03.md` en `artikel-04.md` bevatten nog Lorem Ipsum.
- De foutmelding moet “artikel” noemen in plaats van “README.md”.
- Sliden 2–4 moeten echte links, beschrijvende teksten en alt-teksten krijgen.
- De database-keuze uit issue #14 moet worden vastgelegd.
- Een hertest is nodig na het oplossen van het Markdown-probleem.

## Hoe te testen
Leg per test vast:
- Datum en URL
- Uitgevoerde handeling
- Verwachte uitkomst
- Werkelijke uitkomst
- Geslaagd of mislukt
- Commit of screenshot dat het bewijs ondersteunt
- Actie na een mislukte test

Test minstens:
1. Introductie-, Portfolio- en Contact-links
2. Elke carrousel-slide
3. Vorige-, volgende- en navigatieknoppen
4. Toetsenbordbediening
5. Openen van elk artikel
6. Laden van afbeeldingen
7. Teruglink naar het portfolio
6. Niet-bestaand of ongeldig artikel
7. Mobiele weergave
8. De live GitHub Pages-versie na een push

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
- [ ] Carrousel, links en artikelbestanden verwijzen naar hetzelfde artikel.
- [ ] Markdown-artikelen laden lokaal en via GitHub Pages.
- [ ] Alle afbeeldingen laden en hebben passende tekstalternatieven.
- [ ] Placeholderinhoud en Lorem Ipsum zijn verwijderd.
- [ ] Gewone, moeilijke en foutgevallen zijn getest.
- [ ] Hertests zijn geslaagd en gedocumenteerd.
- [ ] Mobiele en toetsenbordtoegang zijn gecontroleerd.
- [ ] README en handleidingen beschrijven de actuele code.
- [ ] Klantfeedback of een reden waarom deze ontbreekt is vastgelegd.