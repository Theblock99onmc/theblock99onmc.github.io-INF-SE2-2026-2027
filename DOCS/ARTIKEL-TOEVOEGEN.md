# Een portfolioartikel toevoegen

De actuele demonstratie staat in `BouwBedrijfBollenstreek/index.html`. De
portfolio-items zijn nu statisch in die HTML opgenomen. De opdrachtgever heeft
bevestigd dat een database of backend niet nodig is; het laden en parsen van de
Markdown-artikelen volstaat.

## Bestanden en paden

- Markdown-artikelen staan uitsluitend in `BouwBedrijfBollenstreek/artikelen/`.
- Afbeeldingen staan in `BouwBedrijfBollenstreek/Images/`.
- Een item met `artikel-01` laadt `artikelen/artikel-01.md`.
- Markdown-afbeeldingspaden zijn relatief aan de projectmap, niet aan de
  artikelenmap. Gebruik bijvoorbeeld `Images/Dak-kapel-732x1024.jpg`.

Gebruik voor artikelnamen alleen kleine letters, cijfers en enkele
koppeltekens, bijvoorbeeld `artikel-05`.

## 1. Maak het artikel

Maak bijvoorbeeld `BouwBedrijfBollenstreek/artikelen/artikel-05.md`:

```markdown
# Een duidelijke projecttitel

Beschrijf in een korte eerste alinea het project en het resultaat.

## Uitvoering

Beschrijf alleen gecontroleerde projectinformatie.

![Beschrijving van de afbeelding](Images/projectfoto.jpg)
```

De eerste `#`-kop wordt de titel van de browsertab. De eerste alinea wordt
gebruikt als metabeschrijving. Schrijf alt-tekst die de afbeelding beschrijft.

## 2. Voeg een portfolio-item toe

Voeg in `BouwBedrijfBollenstreek/index.html` een slide toe aan
`carousel__viewport`. De artikellink, afbeelding, alt-tekst en zichtbare titel
horen bij hetzelfde artikel:

```html
<li id="carousel__slide5" class="carousel__slide">
  <div class="carousel__snapper">
    <a href="artikel.html?artikel=artikel-05" class="carousel__item">
      <img src="Images/projectfoto.jpg" alt="Korte beschrijving van het project">
      <span class="carousel__title">Een duidelijke projecttitel</span>
    </a>
    <a href="#carousel__slide4" class="carousel__prev">Naar vorig project: slide 4</a>
    <a href="#carousel__slide1" class="carousel__next">Naar eerste project: slide 1</a>
  </div>
</li>
```

Voeg ook een bijbehorend navigatiebolletje toe. Werk de vorige/volgende
fragmentlinks bij de eerste en laatste slides bij en controleer alle pijlen en
bolletjes na het wijzigen van het aantal slides. Pas ook in `styles.css` de
twee `left`-waarden in `@keyframes tostart` aan: gebruik
`-(aantal slides - 1) × 100%` (bij vijf slides dus `-400%`). De automatische
carrousel is uitgeschakeld bij `prefers-reduced-motion: reduce`.

## 3. Testen

Gebruik GitHub Pages of een lokale webserver, niet `file://`. Controleer:

- De afbeeldings-URL `Images/projectfoto.jpg` laadt op de homepage én op
  `artikel.html?artikel=artikel-05`.
- De artikelpagina haalt `artikelen/artikel-05.md` op.
- Klik/tap op de hele foto opent het juiste artikel; de titel is ook met Tab
  bereikbaar.
- Alle pijlen en navigatiebolletjes leiden naar bestaande slides.
- Een ontbrekend artikel toont een begrijpelijke melding en een teruglink naar
  het portfolio.
- Met de browserinstelling voor verminderde beweging stopt automatisch bewegen
  en blijft navigeren met de hand werken.

Leg per controle de datum, URL, verwachte en werkelijke uitkomst vast. Voer
dezelfde controles na publicatie uit op GitHub Pages.
