# SleepJeSloepje website

Kleine website (HTML, CSS en JavaScript) voor SleepJeSloepje: sleephulp voor sloepen en andere pleziervaart in Amsterdam. Alleen pleziervaart. Voor woonboten, schepen en pontons verwijst de site naar het moederbedrijf VAER Sleepdienst.

## Bekijken

Open `index.html` in je browser. Er is geen installatie of build nodig.

## Structuur

De hele site staat op één pagina. Het menu springt naar de onderdelen op die pagina.

```
index.html                 De website: wat wij slepen, zo werkt het, vragen en contact
404.html                   Foutpagina (gebruikt absolute paden, voor op de server)
robots.txt, sitemap.xml    Voor zoekmachines
assets/
  css/style.css            Alle opmaak (kleuren staan bovenaan bij :root)
  css/responsive.css       Aanpassingen voor tablet en mobiel
  js/main.js               Mobiel menu, header bij scrollen, contactformulier
  images/logo/             Logo (zwart, wit, origineel) en favicon
  images/boten/            De foto's op de site (sloepen op sleeptouw en de boten)
_referentie/               Screenshots ter inspiratie, staat niet in git
_oude-paginas/             De vorige, uitgebreide pagina's (werkzaamheden, vloot, over ons, contact)
_oude-fotos/               Oude foto's met de gele boot en de rode Tommy
```

`_oude-paginas/` en `_oude-fotos/` worden niet gebruikt en hoeven niet op de server. Je kunt ze weggooien als je ze niet meer nodig hebt.

## Veelvoorkomende aanpassingen

- **Tekst aanpassen:** alles staat in `index.html`. Elk onderdeel begint met een commentaar, zoals `<!-- ===== Zo werkt het ===== -->`.
- **Vraag toevoegen aan de FAQ:** kopieer in `index.html` een `<details class="faq__item">` blok. Pas ook het `FAQPage`-blok in de `<head>` aan, zodat Google dezelfde vragen ziet.
- **Kleuren aanpassen:** wijzig de variabelen bovenaan `assets/css/style.css`.
- **Telefoonnummer wijzigen:** zoek in alle bestanden op `+31653925312` (belknoppen) en `06-53 92 53 12` (zichtbare tekst).

## Contactformulier

Het formulier opent een kant-en-klare e-mail aan info@sleepjesloepje.nl in het mailprogramma van de bezoeker. Voor een echte verzendknop zonder mailprogramma is een formulierdienst nodig, zoals Formspree of Netlify Forms.

## Moederbedrijf VAER Sleepdienst

SleepJeSloepje is een handelsnaam van VAER Sleepdienst. De site linkt naar `https://vaer.nl/` voor alles wat geen pleziervaart is. De VAER-site staat in `../VAER_website`.

## Oude links

De pagina's `pages/werkzaamheden.html`, `pages/vloot.html`, `pages/over-ons.html` en `pages/contact.html` bestaan niet meer. Stonden die al online, dan komen bezoekers op de 404-pagina. Wil je ze laten doorsturen naar de homepage, stel dan bij de hosting een redirect in van `/pages/*` naar `/`.
