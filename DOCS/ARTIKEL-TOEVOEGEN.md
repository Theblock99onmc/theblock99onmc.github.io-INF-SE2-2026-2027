# Een artikel toevoegen

Deze handleiding legt uit hoe je een nieuw artikel op de website zet. Je hebt geen programmeerkennis nodig, maar je moet wel een paar bestanden aanpassen.

Alle bestanden staan in de map `BouwBedrijfBollenstreek/`.

## Hoe het werkt

- Elk artikel is een **Markdown-bestand** (`.md`), bijvoorbeeld `artikel-02.md`.
- Er is maar **één** `artikel.html`. Die laadt het juiste `.md`-bestand, op basis van de link: `artikel.html?artikel=artikel-02`.
- De **titel** van het artikel (de eerste regel met `#`) wordt automatisch de titel van de browsertab.
- In de **carrousel** op de homepage komt een afbeelding met een link naar het artikel. De titel verschijnt als je er met de muis overheen gaat.

## Wat heb je nodig

1. Een tekst voor het artikel.
2. Een afbeelding voor de carrousel (bij voorkeur 4:3, dus bijvoorbeeld 1200 × 900 pixels, en kleiner dan 500 KB).
3. Een korte, unieke bestandsnaam, bijvoorbeeld `artikel-02`.

**Regels voor bestandsnamen:** alleen kleine letters, cijfers en streepjes (`-`). Geen spaties, geen accenten, geen hoofdletters. Dus `artikel-02.md` en niet `Artikel 02.md`.

---

## Stap 1: Het artikel schrijven

Maak in `BouwBedrijfBollenstreek/` een nieuw bestand, bijvoorbeeld `artikel-02.md`. Je kunt `artikel-01.md` kopiëren als voorbeeld.

De **eerste regel** moet de titel zijn, met één `#` en een spatie ervoor:

```markdown
# Nieuwe dakkapel in Lisse

Afgelopen maand hebben wij een dakkapel geplaatst bij een woning in Lisse.

## Wat hebben we gedaan?

- Ontwerp en vergunning
- Plaatsing van de dakkapel
- Afwerking binnen

## Resultaat

Meer licht en meer ruimte op de slaapkamer.
```

Handige opmaak:

| Je typt | Je krijgt |
|---|---|
| `# Titel` | Hoofdtitel (maar één keer, op de eerste regel) |
| `## Kop` | Tussenkop |
| `**vet**` | **vet** |
| `*schuin*` | *schuin* |
| `- punt` | Opsommingslijst |
| `[tekst](https://voorbeeld.nl)` | Link |
| `![omschrijving](Images/foto.jpg)` | Afbeelding in het artikel |

**Belangrijk:**
- De eerste alinea onder de titel wordt gebruikt als korte beschrijving van de pagina (voor zoekmachines en deelknoppen). Begin dus met een duidelijke samenvatting.
- Laat altijd een lege regel tussen alinea's, koppen en lijsten.

## Stap 2: Afbeeldingen toevoegen

1. Zet de afbeeldingen in de map `BouwBedrijfBollenstreek/Images/`.
2. Gebruik een bestandsnaam zonder spaties, bijvoorbeeld `dakkapel-lisse.jpg`.
3. Verwijs in het artikel ernaar met een pad dat met `Images/` begint:

```markdown
![Dakkapel in Lisse na plaatsing](Images/dakkapel-lisse.jpg)
```

De tekst tussen de blokhaken is de omschrijving voor slechtzienden en voor als de afbeelding niet laadt. Vul die dus altijd in.

## Stap 3: Het artikel toevoegen aan de carrousel

Open `BouwBedrijfBollenstreek/index.html` en zoek de carrousel (`<section class="carousel">`).

### 3a. Een bestaande lege slide invullen

Zijn er nog slides zonder afbeelding? Vul dan de lege `carousel__snapper` van die slide in:

```html
<li id="carousel__slide2" tabindex="0" class="carousel__slide">
  <div class="carousel__snapper">
    <a href="artikel.html?artikel=artikel-02" class="carousel__item">
      <img src="Images/dakkapel-lisse.jpg" alt="Dakkapel in Lisse">
      <span class="carousel__title">Nieuwe dakkapel in Lisse</span>
    </a>
  </div>
  <a href="#carousel__slide1" class="carousel__prev">Go to previous slide</a>
  <a href="#carousel__slide3" class="carousel__next">Go to next slide</a>
</li>
```

Pas deze drie dingen aan:

- `?artikel=artikel-02`: de naam van je `.md`-bestand, **zonder** `.md`.
- `src="Images/..."` en `alt="..."`: de afbeelding en de omschrijving.
- Tekst in `<span class="carousel__title">`: de titel van het artikel. Gebruik dezelfde tekst als de `#`-titel in het `.md`-bestand.

### 3b. Een extra slide toevoegen (vijfde slide of meer)

Heb je geen lege slides meer? Dan moet je op **vier** plekken iets aanpassen. Het voorbeeld hieronder voegt slide 5 toe.

**1. Nieuwe slide** toevoegen na de laatste `</li>` in `carousel__viewport`:

```html
<li id="carousel__slide5" tabindex="0" class="carousel__slide">
  <div class="carousel__snapper">
    <a href="artikel.html?artikel=artikel-05" class="carousel__item">
      <img src="Images/nieuwe-afbeelding.jpg" alt="Omschrijving">
      <span class="carousel__title">Titel van artikel 5</span>
    </a>
  </div>
  <a href="#carousel__slide4" class="carousel__prev">Go to previous slide</a>
  <a href="#carousel__slide1" class="carousel__next">Go to first slide</a>
</li>
```

**2. De "volgende"-link van de vorige laatste slide** (slide 4) aanpassen van `#carousel__slide1` naar `#carousel__slide5`, en de tekst naar "Go to next slide".

**3. De "vorige"-link van slide 1** aanpassen van `#carousel__slide4` naar `#carousel__slide5`.

**4. Een bolletje** toevoegen in `carousel__navigation-list`:

```html
<li class="carousel__navigation-item">
  <a href="#carousel__slide5" class="carousel__navigation-button">Go to slide 5</a>
</li>
```

**5. In `styles.css`** de animatie voor de laatste slide aanpassen. Zoek `@keyframes tostart` en verander `-300%` in `-400%` (op beide plekken). De regel is: `(aantal slides − 1) × 100%`.

| Aantal slides | Waarde in `tostart` |
|---|---|
| 4 | `-300%` |
| 5 | `-400%` |
| 6 | `-500%` |

Vergeet dit niet, anders springt de carrousel op het einde naar de verkeerde plek.

## Stap 4: Testen

1. sla vooruitgang op en commit je verandering **MET EEN DUIDELIJKE COMMIT MESSAGE!**
2. Wacht totdat de github page geupdate is en begin daarna met stap 3.
3. Controleer:
   - [ ] De tekst en afbeeldingen staan er goed op.
   - [ ] De browsertab toont de titel van het artikel.
   - [ ] Op de homepage verschijnt de titel als je over de afbeelding in de carrousel gaat.
   - [ ] Een klik op de afbeelding opent het artikel.
   - [ ] De pijltjes en bolletjes van de carrousel werken nog, ook op de nieuwe slide.

Openen via dubbelklikken op het bestand (`file://...`) werkt **niet**. Gebruik altijd Live Server of de GitHub Pages-versie.

## Stap 5: Publiceren

1. Sla alle bestanden op.
2. Commit en push de wijzigingen naar GitHub (of laat dit door je projectpartner doen).
3. Wacht een paar minuten en controleer de live website. Soms moet je de pagina verversen met `Ctrl + F5`.

---

## Veelvoorkomende problemen

| Probleem | Oorzaak en oplossing |
|---|---|
| "Oeps, het artikel kon niet worden geladen" | De naam in de link klopt niet met de bestandsnaam, of het `.md`-bestand staat in een andere map. Vergelijk `?artikel=...` met de bestandsnaam. |
| Tabtitel is de bestandsnaam in plaats van de titel | De eerste regel van het `.md`-bestand begint niet met `# ` (let op de spatie). |
| Afbeelding in het artikel verschijnt niet | Pad klopt niet (`Images/` met hoofdletter I) of de bestandsnaam bevat een spatie of hoofdletter die niet overeenkomt. |
| Afbeelding in de carrousel is uitgerekt of afgesneden | De afbeelding heeft niet de verhouding 4:3. Snij de afbeelding bij. |
| De titel verschijnt niet bij hoveren | De `<span class="carousel__title">` ontbreekt of staat buiten de `<a>`. |
| Alles werkt lokaal, maar niet online | De wijzigingen zijn niet gepusht, of GitHub Pages is nog bezig met bouwen. Wacht even en ververs met `Ctrl + F5`. |
| Carrousel springt raar na het toevoegen van een slide | De waarde in `@keyframes tostart` is niet aangepast (zie stap 3b). |
