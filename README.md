# Gratflug

Planer für Drohnenfotos in den Bergen: Gratflug zeigt vor dem Start, was die Drohne an einem Ort, in einer Höhe und zu einer Uhrzeit sehen wird. Schwester-App von [Gratlicht](https://guitoli1.github.io/Gratlicht/).

**App öffnen (nach dem Veröffentlichen):** https://guitoli1.github.io/Gratflug/

## Was die App zeigt

- **Vorschau** aus der Drohne mit echtem Gelände, Gipfelnamen, Sonnenbahn, Licht und Schatten. Ziehen dreht und neigt die Kamera. Als Oberfläche gibt es Luftbild, Straßenkarte oder nur das Gelände; Seen spiegeln den Himmel. Im Umkreis von 1,8 km stehen die Häuser aus OpenStreetMap in 3D auf dem Gelände und werfen Schatten. Fällt beim Laden ein Teil aus, steht „Unvollständig“ dabei, und Gratflug lädt von selbst nach.
- **Karte** (Straßenkarte, Luftbild oder Relief) mit Start, Drohne, Motiv, Bildausschnitt am Boden, Sonnenrichtung und Schatten der Berge. Alle drei Punkte lassen sich antippen oder ziehen.
- **Flugwerte:** Höhe über Grund, Entfernung und Sichtlinie zum Start, Abstand zum nächsten Boden mit Hinweis ab 120 m
- **Akku und Rückflug:** wie lange Hin- und Rückweg beim vorhergesagten Wind dauern, bei wie viel Prozent du umkehren solltest und wie viel Zeit zum Fotografieren bleibt
- **Merkliste:** geplante Bilder mit Ort, Höhe, Blick und Sonnenstand speichern. Für jedes zeigt Gratflug, an welchem der nächsten 7 Tage Licht, Wind, Wolken, Akku und (falls gewünscht) Nebelmeer dafür passen. Bilder knapp über dem Nebel bekommen für jeden Tag die passende Flughöhe. Die Liste lässt sich als Datei sichern und auf ein anderes Gerät mitnehmen.
- **Frei fliegen:** Die Drohne mit zwei Steuerknüppeln durch die Vorschau lenken, am Computer auch mit Tasten. Vor Hängen und Häusern bleibt sie stehen. Höhe über Grund, Entfernung, Tempo und Akku laufen mit, „Hier bleiben“ übernimmt den gefundenen Standpunkt.
- **Videoflug:** Kreis um ein nahes Motiv, Vorwärts- und Rückwärtsflug, Aufstieg oder Seitflug als bewegte Vorschau, mit Dauer, Akkuverbrauch, engster Stelle zu Gelände und Dächern und Sichtverbindung zum Start
- **Drohnenfoto als Ausgangspunkt:** Ein JPG oder DNG der Drohne laden, und Gratflug stellt Ort, Höhe, Blick und Uhrzeit danach ein. Das Foto lässt sich über die Vorschau blenden. Es bleibt auf deinem Gerät.
- **Flugzonen** in der Karte und als Liste für den Punkt der Drohne: Deutschland (dipul) und Schweiz (BAZL). Für Österreich und Italien bleibt es beim Link zur amtlichen Karte.
- **Licht:** wann die Sonne das Motiv über den Bergen wirklich trifft, von welcher Seite sie kommt und welche halbe Stunde am schönsten ist. Liegt das Motiv im Winterschatten, steht dort der nächste Tag mit Sonne. Eine Jahresübersicht zeigt für jede Woche, von wann bis wann Sonne auf dem Motiv liegt.
- **Wetter in Flughöhe:** Wind an der Drohne, Böen im Vergleich zur Windgrenze des Modells, Temperatur, Niederschlag und Wolken, mit einem Urteil für die gewählte Stunde. Der schmale Streifen unter der Zeitleiste zeigt den ganzen Tag, eine Liste die nächsten 7 Tage mit dem schönsten Licht.
- **Wolken in der Vorschau:** tiefe, mittlere und hohe Wolken in der vorhergesagten Menge, dazu gedämpftes Licht am Boden. Hänge und Gipfel, die in eine tiefe Wolkendecke ragen, verschwinden darin. Ein Tipp auf das Schild im Bild blendet die Wolken aus.
- **Nebelmeer:** vorhergesagte Obergrenze für die nächsten 7 Tage, ob dein Start darüber liegt, dazu der Nebel in Vorschau und Karte. Als Simulation lässt sich die Obergrenze auch frei einstellen. „Knapp über dem Nebel fliegen“ stellt die Flughöhe passend zur Obergrenze ein (Abstand 15 bis 100 m).
- **Hang im Nebel:** Warnung, wenn unter der Nebeldecke ein Hang nah an die Drohne reicht, mit 30 m Zuschlag für Bäume, auch entlang des Videoflugs.
- **Kamera:** Bildwinkel und Neigung von Mavic Air 2, Mini 3 Pro, Mini 4 Pro und Mini 5 Pro, dazu 4:3 und 16:9, 1× und 2×, bei den Minis auch Hochformat

Der Knopf „Gratlicht“ in der Kopfzeile öffnet dieselbe Stelle mit Zeit und Blickrichtung in Gratlicht. Favoriten aus Gratlicht erscheinen in der Ortsauswahl, wenn beide Seiten unter derselben Adresse (`guitoli1.github.io`) liegen und im selben Browser benutzt werden.

## Mit GitHub Pages veröffentlichen

1. Ein neues Repository `Gratflug` anlegen und `index.html`, `sw.js`, `manifest.json`, `README.md` und die Ordner `data` und `icons` samt Inhalt ins Hauptverzeichnis hochladen. Namen nicht ändern, auch nicht die Groß- und Kleinschreibung.
2. **Settings → Pages** öffnen, **Deploy from a branch** wählen, dann `main` und `/ (root)`, und speichern.
3. Kurz warten, dann die Adresse oben öffnen.

Ein Doppelklick auf `index.html` reicht nicht, der Browser lädt dann den Ordner `data` nicht.

## Mit einem Link öffnen

`https://guitoli1.github.io/Gratflug/#ort=47.4835,11.0790&t=1798533480&blick=195&name=Garmisch` öffnet Ort, Zeit (Unix-Sekunden) und Blickrichtung. Das Motiv ist dann der auffälligste sichtbare Gipfel in dieser Richtung. Mit `&neigung=-10` bleibt die Kamera genau so stehen, mit `&nebel=1350` zeigt das Bild ein angenommenes Nebelmeer bis 1.350 m. Der Knopf „Von hier fliegen“ in Gratlicht benutzt solche Links, und Gratlicht versteht dasselbe Format.

## Ohne Empfang

Den Ort einmal mit Empfang öffnen. Seite, Gelände, Luftbilder, Häuser und Gipfelnamen bleiben dann im Browser gespeichert, die Straßenkarte nicht: Ohne Netz helfen die Ansichten „Luftbild“ und „Relief“. Das Gebiet 47–48° N, 11–12° O ist immer dabei. Vom Wetter bleibt die letzte geladene Vorhersage mit Uhrzeit gespeichert. Browser dürfen gespeicherte Daten nach längerer Pause löschen.

## Genauigkeit und Grenzen

- **Bäume haben keine Höhe, Leitungen, Kräne und Masten fehlen.** Bei den Häusern stimmt der Grundriss meist, Dachform und viele Höhen sind geschätzt: In OpenStreetMap ist die Höhe oft nicht eingetragen. Neubauten können fehlen. Schnee ist nach Höhe, Steilheit und Jahreszeit angedeutet, in der Ansicht „Gelände“ auch Wald und Fels.
- Scharfe amtliche Luftbilder gibt es für Baden-Württemberg, Bayern, Rheinland-Pfalz, Österreich und die Schweiz. Überall sonst, auch in Hessen, kommen Satellitenbilder mit etwa 10 m je Bildpunkt, in der Nähe sind sie unscharf. Die Aufnahmen stammen aus verschiedenen Jahren, meist aus dem Sommer.
- Das Höhenraster liegt in der Nähe je nach Quelle bei etwa 5 bis 50 m. Scharfe Grate sind abgerundet. Plane beim Abstand zum Boden immer Reserve ein.
- Sonnenzeiten gelten für klaren Himmel und stimmen meist auf wenige Minuten. Das Motiv ist dabei ein einzelner Punkt, nicht die ganze Bergflanke.
- Wind in Flughöhe: Zwischenwert der Vorhersage für 10, 80, 120 und 180 m über Grund. Steht die Drohne frei über einem Grat, zählt der Wind der freien Luft in dieser Höhe. Als Böe gilt der Vorhersagewert, mindestens aber 20 % mehr als der Wind. Hangwind, Düsen und Leewirbel kennt das Modell nicht. Das Urteil ist eine Hilfe beim Planen, vor Ort entscheidest du.
- Wolken in der Vorschau: Menge und Stockwerk kommen aus der Vorhersage (7 Tage), Form und Lage der einzelnen Wolken sind erfunden. Ob dein Motiv gerade in einer Wolkenlücke liegt, sagt das Bild also nicht.
- Akku: gerechnet wird mit der Schwebezeit von DJI, davon im Alltag 85 %, Abschlägen für Kälte und dünne Luft, 36 km/h Reisetempo und 25 % Reserve zum Landen. Der Verbrauch bei Wind ist aus den Flugzeiten abgeleitet, die DJI für die Mini 3 Pro nennt; für die Mini 5 Pro ist die Schwebezeit geschätzt. Ein älterer Akku schafft weniger. Im Flug zählt die Anzeige der DJI-App.
- Merkliste: Die Uhrzeit an den nächsten Tagen ist die mit demselben Sonnenstand wie im gemerkten Bild. Je länger das Merken her ist, desto weiter ist die Sonne seitlich gewandert; ab 12° steht es dabei. Die Liste liegt nur im Browser.
- Die Nebelobergrenze ist wie in Gratlicht aus Feuchte und Temperatur weniger Höhenstufen geschätzt, Fehler von 200 m und mehr sind normal. Dazu schätzt Gratflug die Untergrenze: Hängt die Decke über der Drohne, gilt das als tiefe Wolken und nicht als Nebel am Boden. Als Gegenprobe dient der Deutsche Wetterdienst: Meldet die nächste Station (bis 40 km, ähnliche Höhe) gute Sicht, zeigt Gratflug keinen Nebel am Boden, auch wenn das Wettermodell ihn sieht. Für die nächsten Tage zählt die Sicht aus der DWD-Punktvorhersage, aber nur, wenn sie eindeutig ist (über 15 km). Kleine Nebelfelder zwischen den Stationen kennt niemand. Nebel in engen Tälern fehlt oft. Die Vorschau zeigt eine Nebeldecke ohne Bergschatten.
- **Ob du fliegen darfst, entscheidet Gratflug nicht.** Die Zonen kommen von den amtlichen Diensten, aber ohne Gewähr: Bedingungen, Höhengrenzen, kurzfristige Sperrungen und Landesrecht stehen in den amtlichen Karten, die in der App verlinkt sind. Vor jedem Flug dort nachsehen.
- Drohnenfoto: Der Startplatz steht nicht im Foto, als Start gilt der Punkt unter der Drohne. Am Hang richtet sich die Höhe nach der absoluten Angabe im Foto, die einige Meter danebenliegen kann. Manche Handys entfernen den Ort beim Auswählen.
- Frei fliegen: Tempo und Steigen wie im Normalmodus der Drohne (12 m/s), ohne Wind. Der angezeigte Akku zählt nur die Flugzeit in der Vorschau. Bäume, Leitungen und Masten halten die Drohne nicht auf.
- Videoflug: Bäume, Leitungen und Masten kennt Gratflug nicht. Abstände zu Gelände und Dächern sind nur so genau wie die Daten.

## Internet und Daten

Geladen werden: Schrift (Google Fonts), Geländekacheln (Amazon S3), Gipfelnamen (GitHub), Karte (tile.openstreetmap.org), Luftbilder (basemap.at, swisstopo, die Vermessungsverwaltungen von Baden-Württemberg, Bayern und Rheinland-Pfalz, EOX), Häuser (OpenFreeMap), Wetter und Nebel (Open-Meteo), Sichtweite (Deutscher Wetterdienst über Bright Sky), Flugzonen (dipul, geo.admin.ch) und Ortsnamen sowie das Land, in dem die Drohne steht (Nominatim). Diese Dienste sehen die übliche Verbindung, die angefragten Kacheln, die Koordinaten der Drohne für Wetter, Land und Flugzonen, die der gemerkten Bilder für das Wetter und den Suchtext. Geladene Fotos verlassen dein Gerät nicht. Deine Planung und die Merkliste bleiben im Browser. Der Link nach Gratlicht enthält Ort, Zeit und Blickrichtung.

## Quellen und Lizenzen

- **Höhendaten in der Nähe (Ordner `data`):** AW3D30, Originaldaten bereitgestellt von JAXA, © JAXA; umgerechnet und gerundet
- **Höhendaten in der Ferne (Ordner `data`):** [© Mapterhorn](https://mapterhorn.com/attribution) aus Copernicus DEM GLO-30 (© DLR e.V. 2010–2014 und © Airbus Defence and Space GmbH 2014–2018, bereitgestellt unter COPERNICUS von der Europäischen Union und der ESA, alle Rechte vorbehalten) und amtlichen Geländemodellen, Liste und Lizenzen dort; umgerechnet und gerundet
- **Weltweite Geländekacheln:** [Tilezen/Mapzen Terrain Tiles](https://github.com/tilezen/joerd/blob/master/docs/attribution.md)
- **Karte und Ortssuche:** © [OpenStreetMap](https://www.openstreetmap.org/copyright)-Mitwirkende
- **Luftbilder:** [basemap.at](https://basemap.at/) ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.de)), © [swisstopo](https://www.swisstopo.admin.ch/), [Bayerische Vermessungsverwaltung](https://geodaten.bayern.de/) (CC BY 4.0), © [LGL-BW](https://www.lgl-bw.de/) (2026) [dl-de/by-2-0](https://www.govdata.de/dl-de/by-2-0), © GeoBasis-DE / [LVermGeoRP](https://www.lvermgeo.rlp.de/) (2026), dl-de/by-2-0 [Daten bearbeitet]
- **Satellitenbilder:** [EOxCloudless](https://cloudless.eox.at/) by EOX IT Services GmbH (Contains modified Copernicus Sentinel data 2024), [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.de), nur für nicht kommerzielle Nutzung
- **Häuser:** [OpenFreeMap](https://openfreemap.org/) [© OpenMapTiles](https://www.openmaptiles.org/) Data from [OpenStreetMap](https://www.openstreetmap.org/copyright) (ODbL 1.0); Dächer in Dreiecke zerlegt mit [earcut](https://github.com/mapbox/earcut) (ISC-Lizenz, © Mapbox)
- **Flugzonen:** Deutschland: Quelle Geodaten: DFS, BKG, [dipul](https://www.dipul.de/), nur für nicht kommerzielle Nutzung; Schweiz: © [BAZL](https://www.bazl.admin.ch/) über geo.admin.ch
- **Gipfelnamen:** © OpenStreetMap-Mitwirkende, [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/), aufbereitet von [caelis-landmarks](https://github.com/Dazix/caelis-landmarks); `data/peaks.json` ist ein gefilterter Auszug daraus und steht ebenfalls unter der ODbL
- **Wetter und Nebel:** [Open-Meteo.com](https://open-meteo.com/), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.de), kostenlos für nicht kommerzielle Nutzung
- **Sichtweite, Temperatur und Taupunkt der Stationen:** Quelle [Deutscher Wetterdienst](https://www.dwd.de/), abgerufen über [Bright Sky](https://brightsky.dev/)
- **Kamera-, Wind- und Akkudaten der Drohnen:** technische Angaben von DJI
