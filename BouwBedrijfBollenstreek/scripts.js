/*
Code gemaakt door Claude sonnet 5.5, kan fouten bevatten
*/
function zetMeta(selector, waarde) {
  const element = document.querySelector(selector);
  if (element) element.setAttribute("content", waarde);
}
async function laadArtikel() {
  const container = document.getElementById("artikel");
  if (!container) return; // andere pagina's (bijv. index.html) negeren dit

  // 1. Welk artikel? Bijv. ?artikel=artikel-01
  const naam = new URLSearchParams(location.search).get("artikel") ?? "artikel-01";

  try {
    // Alleen letters, cijfers, - en _ toestaan (voorkomt rare paden)
    if (!/^[\w-]+$/.test(naam)) throw new Error("Ongeldige artikelnaam");

    // 2. Kan het artikel geladen worden?
    const response = await fetch(`${naam}.md`);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const markdown = await response.text();

    // 3. Titel = eerste "# Kop" in het bestand
    const titel = markdown.match(/^#\s+(.+)$/m)?.[1] ?? naam;
    document.title = titel;
    zetMeta('meta[name="og:title"]', titel);
    zetMeta('meta[name="og:url"]', location.href);

    // 4. parsen
    const html = DOMPurify.sanitize(marked.parse(markdown));
    //  Beschrijving = eerste alinea van het artikel
    const tijdelijk = document.createElement("div");
    tijdelijk.innerHTML = html;
    const eersteAlinea = tijdelijk.querySelector("p")?.textContent.trim().slice(0, 160);
    if (eersteAlinea) {
    zetMeta('meta[name="description"]', eersteAlinea);
    zetMeta('meta[name="og:description"]', eersteAlinea);
    }

container.innerHTML = html;

  } catch (fout) {
    // Foutmelding + terug naar index.html
    console.error(fout);
    document.title = "Artikel niet gevonden";
    container.innerHTML = `
      <h2>Oeps, het artikel kon niet worden geladen.</h2>
      <p><a href="index.html">Terug naar de homepage</a></p>`;
  }
}

laadArtikel();