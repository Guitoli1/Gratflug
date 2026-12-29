# Gratflug

Planer für Drohnenfotos in den Bergen: Gratflug zeigt vor dem Start, was die Drohne an einem Ort, in einer Höhe und zu einer Uhrzeit sehen wird. Schwester-App von [Gratlicht](https://guitoli1.github.io/Gratlicht/).

**App öffnen (nach dem Veröffentlichen):** https://guitoli1.github.io/Gratflug/

## Was die App zeigt

- **Vorschau** aus der Drohne mit echtem Gelände, Gipfelnamen, Sonnenbahn, Licht und Schatten. Ziehen dreht und neigt die Kamera.
- **Karte** mit Start, Drohne, Motiv, Bildausschnitt am Boden, Sonnenrichtung und Schatten der Berge. Alle drei Punkte lassen sich antippen oder ziehen.
- **Flugwerte:** Höhe über Grund, Entfernung und Sichtlinie zum Start, Abstand zum nächsten Boden mit Hinweis ab 120 m
- **Licht:** wann die Sonne das Motiv über den Bergen wirklich trifft, von welcher Seite sie kommt und welche halbe Stunde am schönsten ist. Liegt das Motiv im Winterschatten, steht dort der nächste Tag mit Sonne.
- **Kamera:** Bildwinkel und Neigung von Mavic Air 2, Mini 3 Pro, Mini 4 Pro und Mini 5 Pro, dazu 4:3 und 16:9, 1× und 2×, bei den Minis auch Hochformat

Favoriten aus Gratlicht erscheinen in der Ortsauswahl, wenn beide Seiten unter derselben Adresse (`guitoli1.github.io`) liegen und im selben Browser benutzt werden.

## Mit GitHub Pages veröffentlichen

1. Ein neues Repository `Gratflug` anlegen und `index.html`, `sw.js`, `manifest.json`, `README.md` und die Ordner `data` und `icons` samt Inhalt ins Hauptverzeichnis hochladen. Namen nicht ändern, auch nicht die Groß- und Kleinschreibung.
2. **Settings → Pages** öffnen, **Deploy from a branch** wählen, dann `main` und `/ (root)`, und speichern.
3. Kurz warten, dann die Adresse oben öffnen.

Ein Doppelklick auf `index.html` reicht nicht, der Browser lädt dann den Ordner `data` nicht.

## Mit einem Link öffnen

`https://guitoli1.github.io/Gratflug/#ort=47.4835,11.0790&t=1798533480&blick=195&name=Garmisch` öffnet Ort, Zeit (Unix-Sekunden) und Blickrichtung. Das Format ist dasselbe wie bei Gratlicht.

## Ohne Empfang

Den Ort einmal mit Empfang öffnen. Seite, Gelände und Gipfelnamen bleiben dann im Browser gespeichert, die Straßenkarte nicht: Ohne Netz hilft die Ansicht „Relief“. Das Gebiet 47–48° N, 11–12° O ist immer dabei. Browser dürfen gespeicherte Daten nach längerer Pause löschen.

## Genauigkeit und Grenzen

- Die Vorschau zeigt nur Gelände. **Häuser, Bäume, Seen und Leitungen fehlen.** Wald, Fels und Schnee sind nach Höhe, Steilheit und Jahreszeit angedeutet.
- Das Höhenraster liegt in der Nähe je nach Quelle bei etwa 5 bis 50 m. Scharfe Grate sind abgerundet. Plane beim Abstand zum Boden immer Reserve ein.
- Sonnenzeiten gelten für klaren Himmel und stimmen meist auf wenige Minuten. Das Motiv ist dabei ein einzelner Punkt, nicht die ganze Bergflanke.
- **Ob du fliegen darfst, prüft Gratflug nicht.** Flugzonen, Naturschutz und Wetter vor jedem Flug selbst prüfen; die amtlichen Karten sind in der App verlinkt.

## Internet und Daten

Geladen werden: Schrift (Google Fonts), Geländekacheln (Amazon S3), Gipfelnamen (GitHub), Karte (tile.openstreetmap.org) und auf Suche hin Ortsnamen (Nominatim). Diese Dienste sehen die übliche Verbindung, die angefragten Kacheln und den Suchtext. Deine Planung bleibt im Browser. Der Link nach Gratlicht enthält Ort, Zeit und Blickrichtung.

## Quellen und Lizenzen

- **Höhendaten in der Nähe (Ordner `data`):** AW3D30, Originaldaten bereitgestellt von JAXA, © JAXA; umgerechnet und gerundet
- **Höhendaten in der Ferne (Ordner `data`):** [© Mapterhorn](https://mapterhorn.com/attribution) aus Copernicus DEM GLO-30 (© DLR e.V. 2010–2014 und © Airbus Defence and Space GmbH 2014–2018, bereitgestellt unter COPERNICUS von der Europäischen Union und der ESA, alle Rechte vorbehalten) und amtlichen Geländemodellen, Liste und Lizenzen dort; umgerechnet und gerundet
- **Weltweite Geländekacheln:** [Tilezen/Mapzen Terrain Tiles](https://github.com/tilezen/joerd/blob/master/docs/attribution.md)
- **Karte und Ortssuche:** © [OpenStreetMap](https://www.openstreetmap.org/copyright)-Mitwirkende
- **Gipfelnamen:** © OpenStreetMap-Mitwirkende, [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/), aufbereitet von [caelis-landmarks](https://github.com/Dazix/caelis-landmarks); `data/peaks.json` ist ein gefilterter Auszug daraus und steht ebenfalls unter der ODbL
- **Kameradaten der Drohnen:** technische Angaben von DJI
