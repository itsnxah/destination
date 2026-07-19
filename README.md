# Destination — Band-Website

Fertige, responsive 5-Seiten-Website (HTML5/CSS3/Vanilla-JS, keine Frameworks,
keine Abhängigkeiten außer Google Fonts).

## Struktur

```
index.html         Startseite (Hero, Vorstellung, Statistik, Kundenstimmen)
ueber-uns.html      Die 6 Bandmitglieder + „Unsere Geschichte“
events.html         Vergangene Auftritte mit Filter & Detailansicht
galerie.html        Foto-Galerie mit Filter & Lightbox
kontakt.html        Kontaktformular, Karte, FAQ
404.html            Fehlerseite
css/style.css       Gesamtes Design (ein einziges Stylesheet)
js/script.js        Gesamte Interaktivität (eine einzige Datei)
images/             Alle Bilder (aktuell stimmungsvolle Platzhalter)
robots.txt / sitemap.xml   Für Suchmaschinen
```

## Bilder austauschen

Alle Bilder sind aktuell künstlerisch generierte Platzhalter (dunkle
Bühnenlicht-Verläufe in Gold). Einfach eure echten Fotos **unter demselben
Dateinamen** in den `images/`-Ordner legen — der Code muss dafür nicht
angefasst werden:

| Datei | Empfohlene Größe | Verwendung |
|---|---|---|
| `images/hero-bg.jpg` | 1920×1080 (oder größer) | Hero-Hintergrund Startseite |
| `images/og-image.jpg` | 1200×630 | Vorschaubild beim Teilen (Social Media) |
| `images/team/member-1.jpg` … `member-6.jpg` | 700×700 (quadratisch) | Bandmitglieder |
| `images/events/event-1.jpg` … `event-8.jpg` | 800×600 | Event-Vorschaubilder |
| `images/gallery/gallery-1.jpg` … `gallery-16.jpg` | unterschiedliche Formate | Galerie |
| `images/favicon.png` | 512×512 | Browser-Tab-Icon |

Für mehr Events oder Galerie-Bilder als aktuell vorhanden: einfach den
jeweiligen `<article>`- bzw. `<figure>`-Block in `events.html` / `galerie.html`
kopieren und anpassen.

## Texte austauschen

Alle Texte (Bandmitglieder-Namen/Instrumente/Bios, Event-Daten, Statistiken,
Kundenstimmen, FAQ) stehen direkt und gut auffindbar im jeweiligen HTML —
keine externen Datenquellen, kein CMS. Suchen & Ersetzen genügt.

## Kontaktformular

Das Formular versendet **ohne eigenen Server** über `mailto:` — beim Absenden
öffnet sich das E-Mail-Programm der Besucher:innen mit vorausgefüllter
Nachricht. Die Zieladresse steht in `js/script.js` ganz oben im Abschnitt
„KONTAKT-SEITE“:

```js
const CONTACT_EMAIL = 'booking@destination-band.de';
```

Einfach durch die echte Adresse ersetzen. Falls stattdessen ein Formular ohne
E-Mail-Programm gewünscht ist, lässt sich das leicht auf einen Dienst wie
Formspree oder Netlify Forms umstellen.

## Google Maps einbinden

In `kontakt.html` befindet sich aktuell ein gestalteter Platzhalter
(`.map-placeholder`). Für die echte Karte bei Google Maps auf „Teilen“ →
„Karte einbetten“ klicken, den `<iframe>`-Code kopieren und den
`.map-placeholder`-Block damit ersetzen.

## Social-Media-Links

Alle Social-Icons (Instagram, Facebook, YouTube) verlinken aktuell auf `#`.
Die echten Profil-Links einfach in die `href`-Attribute eintragen (in
`kontakt.html` und im Footer jeder Seite).

## Ansehen & Hosten

Einfach `index.html` per Doppelklick im Browser öffnen. Für den Live-Betrieb
reicht jedes einfache Webhosting (auch kostenlose Optionen wie Netlify,
Vercel oder GitHub Pages) — einfach den gesamten Ordnerinhalt hochladen.
