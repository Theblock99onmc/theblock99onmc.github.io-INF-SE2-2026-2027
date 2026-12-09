# Bouwbedrijf Bollenstreek

De actuele website en demonstratie staan in `BouwBedrijfBollenstreek/index.html`.
De repository-root `index.html` verwijst door naar deze pagina.

## Projectbestanden

- `index.html` — introductie, portfolio en contactgegevens
- `artikel.html` en `scripts.js` — veilig laden van Markdown-artikelen
- `artikelen/` — de portfolio-artikelen, bijvoorbeeld `artikel-01.md`
- `Images/` — portfolio- en artikelafbeeldingen
- `styles.css` — pagina-opmaak en carrousel

Artikelen staan altijd in `artikelen/`. Links gebruiken bijvoorbeeld
`artikel.html?artikel=artikel-01`; de loader haalt dan
`artikelen/artikel-01.md` op. In Markdown verwijzen afbeeldingspaden vanaf de
projectmap, bijvoorbeeld `Images/Dak-kapel-732x1024.jpg`.

De portfolio is statisch in de HTML vastgelegd. De opdrachtgever heeft bevestigd
dat een database of backend niet nodig is; het laden en parsen van de
Markdown-artikelen volstaat voor deze demonstratie.

Test de site via GitHub Pages of een lokale webserver; `file://` ondersteunt
het ophalen van Markdown niet betrouwbaar.
