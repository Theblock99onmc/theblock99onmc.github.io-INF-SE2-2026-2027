# Bouwbedrijf Bollenstreek — team-README

## Projectdoel
We verbeteren de website van Bouwbedrijf Bollenstreek zodat bezoekers de diensten, uitgevoerde projecten en contactgegevens duidelijk kunnen vinden. De belangrijkste projectfunctie die we toevoegen is een portfolio-carrousel met artikelen over projecten.

## Gebruikers en klantwaarde
- **Primaire gebruiker:** een potentiële klant die op telefoon of computer wil zien wat het bedrijf doet en hoe hij contact kan opnemen.
- **Klantwaarde:** een overzichtelijke, representatieve website met concrete projectvoorbeelden en eenvoudige contactmogelijkheden.
- **Belangrijkste gebruikstaak:** een bezoeker bekijkt de portfolio-items, opent een artikel en kan daarna terug naar het portfolio of contact opnemen.

## Website en code
- **Live demo:** [Bouwbedrijf Bollenstreek](https://theblock99onmc.github.io/theblock99onmc.github.io-INF-SE2-2026-2027/BouwBedrijfBollenstreek/index.html)
- **Broncode:** [repository](https://github.com/Theblock99onmc/theblock99onmc.github.io-INF-SE2-2026-2027)
- **Projectpagina:** `BouwBedrijfBollenstreek/index.html`
- **Artikelpagina en loader:** `BouwBedrijfBollenstreek/artikel.html` en `BouwBedrijfBollenstreek/scripts.js`
- **Opmaak en carrousel:** `BouwBedrijfBollenstreek/styles.css`
- **Artikelen:** `BouwBedrijfBollenstreek/artikelen/`
- **Afbeeldingen:** `BouwBedrijfBollenstreek/Images/`

De website is gemaakt met HTML, CSS en JavaScript. Markdown-artikelen worden in de browser met Marked omgezet naar HTML en met DOMPurify gesanitized op de artikelpagina. Er is geen serverbackend of database in deze implementatie.

## Lokaal bekijken en testen
1. Open de repository in een editor.
2. Start een lokale webserver, bijvoorbeeld VS Code Live Server, vanaf de repository-root.
3. Open `BouwBedrijfBollenstreek/index.html` via die server. Gebruik geen `file://`-URL: de browser blokkeert dan vaak het ophalen van Markdown via `fetch`.
4. Test de navigatie naar Introductie, Portfolio en Contact.
5. Test elke carrousel-slide met pijlen, navigatiebolletjes, muis en toetsenbord.
6. Open elk artikel vanuit de carrousel; controleer titel, tekst, afbeeldingen, teruglink en foutmelding voor een ontbrekend artikel.
7. Herhaal de controles op de gepubliceerde GitHub Pages-demo nadat de wijzigingen online staan.

Leg per test vast: datum, pagina/URL, handelingen, verwachte uitkomst, werkelijke uitkomst, resultaat (geslaagd/mislukt) en eventuele vervolgactie. Voeg bij visuele problemen een screenshot toe.

## Bekende aandachtspunten — nog verifiëren en oplossen
Dit zijn bevindingen uit de huidige bronbestanden en gemelde tests; ze mogen pas als opgelost worden gemarkeerd nadat de live pagina opnieuw is getest.

- De vijfde slide in `BouwBedrijfBollenstreek/index.html` linkt naar `artikel-05`, terwijl de artikelmap op dit moment artikelen 01–04 bevat.
- De vijfde slide laadt hard-coded `artikel-02.md`, maar de titel/link op de slide verwijzen naar artikel 05. Koppel inhoud, titel en link aan hetzelfde bestaande artikel.
- De Markdown-bestanden staan in `BouwBedrijfBollenstreek/artikelen/`, terwijl `scripts.js` het bestand als `${naam}.md` ophaalt relatief aan de artikelpagina. Pas het fetch-pad of de mapstructuur aan en test dit online én lokaal.
- De melding in `index.html` zegt bij fouten dat `README.md` niet kon worden geladen; maak de foutmelding specifiek voor het artikel en geef een bruikbare vervolgstap.
- `artikel-03.md` en `artikel-04.md` bevatten nog voorbeeldtekst (Lorem Ipsum) en generieke titels. Vervang dit door gecontroleerde, klantrelevante inhoud of haal de ongebruikte artikelen uit de carrousel.
- In issue #17 is gemeld dat afbeeldingen/Markdown niet goed worden geladen; er is ook een melding dat een `.md`-bestand als een niet-geladen afbeelding verschijnt. Voeg een regressietest toe zodat dit probleem aantoonbaar is opgelost.
- Controleer de afbeeldingspaden, alternatieve teksten, contactlinks, metadata en weergave op mobiel. De repository bevat ook een oudere root-`index.html`; maak duidelijk dat de projectdemo onder `BouwBedrijfBollenstreek/` staat en voorkom dat oude test/templatecode wordt aangezien voor de oplevering.

## Hoofdissues en rubric-bewijs
De hoofdissues zijn gekoppeld aan de rubricopdrachten. Houd per issue de rolbijdragen als afzonderlijke, concrete comments bij en link naar het bewijs in code, commits, demo of tests.

- [D — Klantvraag en ontwerp (#14)](https://github.com/Theblock99onmc/theblock99onmc.github.io-INF-SE2-2026-2027/issues/14): leg de klantvraag, doelgroep, gekozen oplossing, ontwerpafwegingen en gewone/moeilijke testsituatie vast. De huidige klantvraag (“moderne site”) en de ingevulde taak/keuze zijn nog erg algemeen; werk die uit en vul alle toegewezen rolbijdragen aan.
- [E — Bouw en eerste tests (#15)](https://github.com/Theblock99onmc/theblock99onmc.github.io-INF-SE2-2026-2027/issues/15): link de werkende versie en relevante commits; rapporteer per test de verwachte en werkelijke uitkomst. De bestaande comments melden onaf werk en testproblemen; voeg de hertestresultaten na fixes toe.
- [I — Verbetering en hertests (#16)](https://github.com/Theblock99onmc/theblock99onmc.github.io-INF-SE2-2026-2027/issues/16): beschrijf de concrete verbeteringen, waarom ze nodig waren, welke bestanden/commits veranderden en bewijs de hertests. De huidige titel “I” is niet beschrijvend en de comments verwijzen grotendeels naar issue #11 of een eerste demo; vul de inhoud en voortgang aan.
- [M — Uitleg en samenwerking (#17)](https://github.com/Theblock99onmc/theblock99onmc.github.io-INF-SE2-2026-2027/issues/17): beschrijf testaanpak, foutoorzaak, oplossing, taakverdeling en wat het team heeft geleerd. De gemelde laadfout is waardevol bewijs; voeg exacte stappen, URL, screenshot/log indien beschikbaar en hertest toe.
- [Carrousel- en Markdown-taak (#11)](https://github.com/Theblock99onmc/theblock99onmc.github.io-INF-SE2-2026-2027/issues/11): houd de feature-eisen, gekozen aanpak en status bij. In een comment staat dat een database gewenst is, terwijl de code hard-coded slides en een hard-coded Markdown-URL gebruikt. Maak met docent/klant expliciet of een database echt vereist is; documenteer vervolgens de keuze en de gevolgen.

## Teamafspraken en rollen
- Verdeel werk via issues: wijs een eigenaar en concrete oplevercriteria toe.
- Plaats voortgang, beslissingen, testresultaten en blokkades bij het bijbehorende issue; vermijd alleen “werkt eraan” of “moet nog af”.
- Houd comments professioneel, volledig en begrijpelijk. Vermeld datum/tijd waar de opdracht om een werklog vraagt.
- Laat de partner de wijziging en de regressietests controleren. Leg vast wie welke bijdrage heeft geleverd; schrijf geen werk toe aan iemand die het niet heeft gedaan.
- Sluit een issue pas als de acceptatiecriteria zijn gehaald en het bewijs (demo/commit/test) is toegevoegd.

**Rollen zoals vastgelegd in de huidige projectdocumentatie:**
- Theblock99: issue-finder; vindt en helpt issues oplossen.
- Nicer-the-great: issue-fixer; onderzoekt en fixt toegewezen issues.
- Informaticadocent: begeleidt en beoordeelt het project.

## Documentatie
- [Handleiding: artikel toevoegen](ARTIKEL-TOEVOEGEN.md) — controleer deze steeds tegen de actuele artikelmap, HTML en loader.
- [Bronnen](sources.md)
- [Markdown-cheatsheet](MarkdownCheatsheet.md)
- [Projectmap-README](../BouwBedrijfBollenstreek/README.md)

## Opleverchecklist
- [ ] Klantvraag en ontwerpkeuzes zijn concreet en afgestemd.
- [ ] Carrousel-slides, artikelbestanden, titels en links komen overeen.
- [ ] Markdown- en afbeeldingspaden werken op lokale server en op GitHub Pages.
- [ ] Voorbeeldtekst, tijdelijke placeholders en interne ontwikkelcomments zijn verwijderd.
- [ ] Gewone, moeilijke en foutgevallen zijn getest; regressietests zijn na fixes geslaagd.
- [ ] Mobiel, toetsenbordbediening, alternatieve teksten en contactlinks zijn gecontroleerd.
- [ ] Iedere rubric-issue bevat de vereiste rolbijdragen, bewijs, voortgang en reflectie.
- [ ] Deze README en de handleiding beschrijven de actuele code, niet een oudere implementatie.
