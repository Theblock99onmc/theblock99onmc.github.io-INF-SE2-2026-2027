function zetMeta(selector, waarde) {
  const element = document.querySelector(selector);
  if (element) element.setAttribute("content", waarde);
}

function maakAfbeeldingspadenAbsoluut(html) {
  const inhoud = document.createElement("div");
  inhoud.innerHTML = html;
  const projectMap = new URL("./", location.href);

  inhoud.querySelectorAll("img[src]").forEach((afbeelding) => {
    const pad = afbeelding.getAttribute("src");
    if (pad && !/^(?:[a-z][a-z\d+.-]*:|\/|#)/i.test(pad)) {
      afbeelding.setAttribute("src", new URL(pad, projectMap).href);
    }
  });

  return inhoud.innerHTML;
}

async function laadArtikel() {
  const container = document.getElementById("artikel");
  if (!container) return; // andere pagina's (bijv. index.html) negeren dit

  const naam = new URLSearchParams(location.search).get("artikel") || "artikel-01";

  try {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(naam)) {
      throw new Error("Ongeldige artikelnaam");
    }

    const artikelUrl = new URL(`artikelen/${naam}.md`, location.href);
    const response = await fetch(artikelUrl);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const markdown = await response.text();

    const titel = markdown.match(/^#\s+(.+)$/m)?.[1] ?? naam;
    document.title = titel;
    zetMeta('meta[property="og:title"]', titel);
    zetMeta('meta[property="og:url"]', location.href);

    const html = DOMPurify.sanitize(marked.parse(markdown));
    const tijdelijk = document.createElement("div");
    tijdelijk.innerHTML = maakAfbeeldingspadenAbsoluut(html);
    const eersteAlinea = tijdelijk.querySelector("p")?.textContent.trim().slice(0, 160);
    if (eersteAlinea) {
      zetMeta('meta[name="description"]', eersteAlinea);
      zetMeta('meta[property="og:description"]', eersteAlinea);
    }

    container.innerHTML = tijdelijk.innerHTML;
  } catch (fout) {
    console.error(`Artikel "${naam}" laden mislukt:`, fout);
    document.title = "Artikel niet gevonden";
    const melding = document.createElement("h2");
    melding.textContent = `Het artikel "${naam}" kon niet worden geladen.`;
    const uitleg = document.createElement("p");
    uitleg.textContent = "Controleer de link of probeer het later opnieuw.";
    const terugLink = document.createElement("a");
    terugLink.href = "index.html#Portfolio";
    terugLink.textContent = "Terug naar het portfolio";
    container.replaceChildren(melding, uitleg, terugLink);
  }
}

laadArtikel();