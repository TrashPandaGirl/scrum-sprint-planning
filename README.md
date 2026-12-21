# Sprint Planner

Der Sprint Planner rechnet für dein Scrum-Team die Kapazität eines Sprints aus Abwesenheiten und Feiertagen aus, empfiehlt daraus Story Points und zeigt Prognosen für die nächsten Sprints und das Backlog.

![Sprint-Tab mit SP-Empfehlung und Prognose für Sprint 15](docs/img/sprint.png)

**[⬇ Neueste Version herunterladen](https://github.com/TrashPandaGirl/scrum-sprint-planning/releases/latest)**: Lade dort die Datei `scrum-sprint-planner.html` herunter.

## Inhalt

1. [Was es ist und was nicht](#was-es-ist-und-was-nicht)
2. [Start](#start)
3. [Daten](#daten)
4. [Erste Schritte](#erste-schritte)
5. [Sprint planen](#sprint-planen)
6. [Sprint starten, beenden, nächsten anlegen](#sprint-starten-beenden-nächsten-anlegen)
7. [Velocity-Tab](#velocity-tab)
8. [Flow-Tab](#flow-tab)
9. [Einstellungen](#einstellungen)
10. [Grenzen und FAQ](#grenzen-und-faq)
11. [Glossar](#glossar)

## Was es ist und was nicht

- **Eine HTML-Datei**, die im Browser läuft. Du brauchst keine Installation, keinen Server und kein Konto.
- **Ein Team pro Datei.** Für mehrere Teams speicherst du je Team eine JSON-Datei und lädst die passende, wenn du wechselst. Der Browser hält immer nur einen Stand.
- **Kein gemeinsames Arbeiten in Echtzeit.** Geteilt wird über eine Datei oder die Zwischenablage (siehe [Daten](#daten)).
- **Kein Ersatz für Jira o. ä.** Tickets verwaltest du weiter dort. Der Planner liest nur einen CSV-Export, um Durchsatz und Durchlaufzeit auszuwerten.
- Die Oberfläche gibt es nur auf Deutsch. Feiertage kennt der Planner nur für Österreich.

## Start

1. Lade `scrum-sprint-planner.html` aus dem [neuesten Release](https://github.com/TrashPandaGirl/scrum-sprint-planning/releases/latest) herunter.
2. Öffne die Datei per Doppelklick in deinem Browser (Edge, Chrome, Firefox oder Safari).
3. Beim ersten Öffnen erklärt ein kurzes Fenster, wie Speichern und Laden funktionieren. Danach bietet dir ein Banner den [Setup-Wizard](#setup-wizard) an.

Leg die Datei an einen festen Ort und öffne sie immer von dort, siehe [Grenzen und FAQ](#grenzen-und-faq).

### Optional: Desktop-Icon

Das Logo steht nur im Browser-Tab. Das Icon einer Datei am Desktop kommt vom Betriebssystem, geht beim Download verloren und muss pro Computer einmal gesetzt werden. Die Icon-Dateien hängen am Release (`sprint-planner.icns`, `sprint-planner.ico`).

- **macOS:** `sprint-planner.icns` in Vorschau öffnen, ⌘A, ⌘C. Die HTML-Datei im Finder auswählen, ⌘I, oben links auf das kleine Icon klicken, ⌘V.
- **Windows:** HTML-Dateien können kein eigenes Icon haben, Verknüpfungen schon. Leg eine Verknüpfung zur Datei an, dann Eigenschaften → Anderes Symbol → `sprint-planner.ico`.

## Daten

- **Automatisch gespeichert:** Jede Eingabe landet im Speicher deines Browsers („Automatisch gespeichert“ oben neben dem Teamnamen). Du musst nichts tun, damit beim nächsten Öffnen alles wieder da ist.
- **„↓ Speichern“** lädt den ganzen Stand als JSON-Datei herunter, z. B. `team-polarstern-sprint-15.json`. Die Datei brauchst du für drei Dinge:
  - **Teilen:** Leg sie in euren Teams-Channel, dann können PO oder deine Vertretung damit weiterarbeiten.
  - **Backup:** Wer die Browserdaten löscht, löscht auch den Planner-Stand.
  - **Gerätewechsel:** Auf einem anderen Laptop ist der Planner erst leer.
- **Laden** geht auf drei Wegen:
  - „↑ Laden ▾“ → „Datei öffnen…“
  - JSON-Datei ins Fenster ziehen
  - „↑ Laden ▾“ → „Aus Zwischenablage laden“: für Daten, die dir jemand über das Zwischenablage-Symbol neben „Speichern“ in den Chat kopiert hat.

  Laden ersetzt den ganzen Stand im Browser, ohne Rückfrage. Speicher vorher, wenn du deinen Stand behalten willst.
- **Internet:** Für den Export des [Planning Sheet](#planning-sheet) lädt die Seite zwei Bibliotheken von cdnjs.cloudflare.com (html2canvas und jsPDF). Alles andere läuft lokal. Deine Daten gehen an keinen Server.

## Erste Schritte

### Setup-Wizard

Der Wizard fragt in 5 Schritten, welche Teile du brauchst, und schaltet die passenden [Module](#module) ein oder aus:

1. Wie schätzt dein Team: Story Points, Stunden/Tage oder beides
2. Was du pro Sprint trackst: nur Abwesenheiten, Kapazität & Abwesenheiten oder alles (mit Zielen und Notizen)
3. Velocity-Auswertung: mit Verlauf, mit Adjusted SP oder gar nicht (nur bei Story Points)
4. Planning Sheet Export: ja oder nein
5. Durchlaufzeit und Durchsatz aus Tickets auswerten (Tab „Flow“): ja oder nein

Du kannst jederzeit neu wählen: Einstellungen → Module → „Setup-Wizard“.

### Team und Rollen

Den **Teamnamen** überschreibst du ganz oben links. Alles andere steht im Tab **Team**:

- **Rollen:** Die Liste (Scrum Master, Product Owner, Developer, QA, Designer, DevOps) kannst du umbenennen, ergänzen („+ Rolle“) und löschen.
- **Teammitglieder:** „+ Mitglied“, dann Name, Rolle und Fokus % eintragen.

![Tab Team mit Fokus %, Arbeitstagen, Stunden und „Liefert Story Points“](docs/img/team.png)

Pro Person:

- **Arbeitstage & Stunden:** Haken bei den Tagen, an denen die Person arbeitet, und „Std/Woche“. Teilzeit trägst du so ein (im Bild: Elif, Mo–Do, 30 Stunden). Die Tagesstunden sind Std/Woche ÷ Anzahl Arbeitstage.
- **Meetings h/Sprint:** leer lassen, dann gilt der Wert unter „Meetings (h/Sprint)“ oben. Einen eigenen Wert trägst du nur ein, wenn jemand deutlich mehr oder weniger Meetings hat.
- **Fokus %:** welcher Anteil der Arbeitszeit nach Meetings realistisch für Sprint-Arbeit bleibt (Support, Refinements, Unterbrechungen). Der Hinweistext im Tab nennt als typische Werte 60–80 % bei Devs und 40–60 % bei Scrum Mastern. Wenn du nicht mit Fokus rechnen willst, schalt das Modul **Fokus-Faktor** aus. Dann plant jede Person mit 100 %.
- **Liefert Story Points:** Nur wer diesen Haken hat, zählt für Team-Kapazität, SP-Empfehlung und Prognosen. Bei den Rollen Scrum Master und Product Owner ist er anfangs aus, bei allen anderen an.

  Warum: Die Velocity misst die Story Points, die das Team liefert. Fehlt der SM eine Woche, liefert das Team deshalb nicht weniger, und die Empfehlung soll nicht sinken. SM und PO bleiben trotzdem im Abwesenheiten-Raster und im Planning Sheet sichtbar, mit dem Vermerk „ohne SP“. Arbeitet eure SM mit, setzt du bei ihr den Haken.

### Meetings

„Meetings (h/Sprint)“ im Tab Team sind die Stunden pro Person und Sprint für Scrum-Events und andere feste Termine. Sie werden von der Kapazität abgezogen. Wer im Sprint weniger da ist, hat anteilig weniger Meetings: Bei 50 % Anwesenheit zieht der Planner auch nur die Hälfte ab. Der Wert gilt für den aktuellen Sprint und wird in neue Sprints übernommen.

## Sprint planen

Der Tab **Sprint** ist die Arbeitsfläche für das Sprint Planning. Oben wählst du mit ‹ › den Sprint.

### Datum, Arbeitstage, Feiertage

In der Kachel **Arbeitstage** unter „Sprint KPIs“ setzt du Start und Ende. Die Kachel zeigt die Arbeitstage im Sprint und wie viele Feiertage hineinfallen. Feiertage rechnet der Planner selbst aus, auch Ostern, Pfingsten und Fronleichnam.

In der Kachel **Team-Kapazität** wählst du die Einheit: Tage oder Stunden.

### Abwesenheiten

![Abwesenheiten-Raster und Team-Kapazität](docs/img/abwesenheiten.png)

Eine Zeile pro Person, eine Spalte pro Tag:

- **Klick** auf einen Tag: verfügbar → halbtags (½) → abwesend (✕) → verfügbar.
- **Ziehen** mit der Maus über eine Zeile markiert mehrere Tage auf einmal. Am Touchscreen geht nur Tippen, damit Scrollen nichts verändert.
- **Tastatur:** Pfeiltasten wechseln den Tag, Enter oder Leertaste schalten weiter.
- Feiertage (blau, mit Namen), Wochenenden und Tage, an denen jemand nicht arbeitet (schraffiert), sind nicht anklickbar.
- **Tage** (rechts): verfügbare von möglichen Arbeitstagen.
- **Anwesend** (unten): wie viele Personen an dem Tag da sind. Bei weniger als der Hälfte färbt sich die Zahl orange.

Darunter zeigt **Team-Kapazität** pro Person die Netto-Kapazität und wie viel Prozent der Person verfügbar sind. Der Balken ist grün ab 70 %, orange ab 40 %, sonst rot.

### Wie die Kapazität entsteht

Pro Person:

1. Arbeitstage im Sprint ohne Feiertage × Tagesstunden = maximale Stunden
2. minus Abwesenheiten (halber Tag = 0,5) = verfügbare Stunden
3. minus Meetings, anteilig zur Anwesenheit
4. × Fokus %
5. In der Einheit Tage: ÷ Tagesstunden

Die Team-Kapazität ist die Summe aller Personen mit „Liefert Story Points“.

### Die SP-Empfehlung

Die Karte **Story Points** zeigt oben „Empfehlung für Sprint N“, z. B. „22–25 SP“, und darunter, woraus sie entsteht:

- **Kapazität in %:** verfügbare Stunden ÷ Stunden eines voll besetzten Sprints gleicher Länge (ohne Feiertage, ohne Abwesenheiten). Feiertage und Abwesenheiten senken den Wert, Fokus % und Meetings nicht. Es zählen nur Personen mit „Liefert Story Points“.
- **Ø Velocity:** Durchschnitt der letzten 3 Sprints aus der Velocity-Historie. Ist in den Einstellungen „Velocity auf volle Kapazität hochrechnen“ an, ist das die Velocity bei voller Kapazität (siehe [Kap. %](#sprint-starten-beenden-nächsten-anlegen)).
- **Bereich:** Ø Velocity × Kapazität ergibt den oberen Wert. Der untere Wert sind 90 % davon, als Puffer.

Trag bei **Geplant (SP)** ein, wie viel ihr euch vornehmt. Darunter steht „Im empfohlenen Bereich“, „… SP über der Empfehlung“ oder „… SP unter der Empfehlung, Puffer für Ungeplantes“. Auf der Skala ist der Bereich als Band und dein Plan als Strich eingezeichnet.

Ohne Velocity-Historie zeigt die Karte nur die Kapazität in %.

### Die Prognose lesen

Ab 3 Sprints in der Historie erscheint unter der Empfehlung die **Prognose**. Der Planner spielt den Sprint 10.000-mal durch (Monte Carlo): Jeder Durchlauf nimmt zufällig die Velocity eines der letzten 6 Sprints und skaliert sie mit der Kapazität dieses Sprints.

- **„Die geplanten 24 SP schafft ihr mit 50 % Wahrscheinlichkeit.“** Das ist der Anteil der Durchläufe, die mindestens euren Plan erreicht haben.
- **50 % sicher ≥ 24 SP:** In der Hälfte der Durchläufe kamen mindestens 24 SP heraus. Das ist eine Münzwurf-Zusage.
- **85 % sicher ≥ 21 SP:** Das ist eine Zusage, die meistens hält. Plane eher mit diesem Wert, vor allem, wenn ihr Krankenstände und Ungeplantes nicht einrechnen könnt.
- **95 % sicher:** Das ist fast sicher, aber knapp bemessen.
- **Die Säulen** zeigen jedes mögliche Ergebnis mit seinem Anteil an den Durchläufen. Säulen ab deinem Plan sind dunkel, die gestrichelte Linie ist „Plan N“.

Die Prognose zieht nur aus echten Sprints eures Teams. Bei 6 Sprints springen die Wahrscheinlichkeiten deshalb in Schritten von etwa einem Sechstel. Mit „anpassen“ kommst du zu den [Prognose-Einstellungen](#prognose).

### Sprint-Ziele und Notizen

- **Sprint-Ziele:** „+ Ziel“, Text eingeben, abhaken, wenn erreicht. Oben steht, wie viele erreicht sind.
- **Notizen:** Freitext pro Sprint für Besonderheiten und Impediments. Die erste Zeile wird beim Sprint-Ende als Notiz in die Velocity-Historie übernommen.

### Planning Sheet

„Planning Sheet“ in der oberen Leiste öffnet eine Zusammenfassung des Sprints auf einer Seite: Kennzahlen, Team mit Kapazität, Abwesenheiten, Velocity-Verlauf und Sprint-Ziele. Was davon erscheint, hängt von den eingeschalteten Modulen ab. „PNG → Zwischenablage“ kopiert sie als Bild, z. B. für den Teams-Chat. „PDF herunterladen“ speichert sie als PDF.

## Sprint starten, beenden, nächsten anlegen

Ein Sprint ist **offen**, **aktiv** oder **beendet**:

| Schritt | Knopf | Was passiert |
|---|---|---|
| Sprint starten | „▶ Sprint starten“ | Status „● Aktiv“. Erst jetzt lässt sich „Abgeschlossen (SP)“ ausfüllen. |
| Während des Sprints | | Trag bei „Abgeschlossen (SP)“ ein, was fertig ist. Daneben steht „…% erreicht · X von Y SP“. |
| Sprint beenden | „⏹ Sprint beenden“ + Bestätigung | Status „✓ Sprint beendet“, das Feld ist gesperrt. Der Sprint wandert in die Velocity-Historie. |
| Korrigieren | „↻ Erneut öffnen“ | Der Sprint ist wieder aktiv. Beim nächsten Beenden werden SP und Kap. % in der Historie überschrieben. |
| Nächster Sprint | „+ Nächster Sprint“ | Legt Sprint N+1 an. Er beginnt am Enddatum des aktuellen Sprints, ist gleich lang und übernimmt Einheit und Meeting-Stunden. |

**Was in die Velocity-Historie wandert** (bei aktivem Velocity-Modul), sowohl beim Beenden als auch bei „+ Nächster Sprint“:

- **Sprint:** die Sprint-Nummer
- **SP:** der Wert aus „Abgeschlossen (SP)“
- **Notiz:** die erste Zeile der Sprint-Notizen, nur wenn der Eintrag neu ist
- **Kap. %:** Anteil eines voll besetzten Sprints, den das Team da war (Feiertage und Abwesenheiten der Personen mit „Liefert Story Points“). Das ist derselbe Wert wie die Kapazität in der SP-Empfehlung. Damit rechnen Empfehlung und Prognosen den Sprint auf volle Kapazität hoch: 18 SP bei 55 % zählen wie 33 SP bei vollem Team.

**Tipp:** Wenn du den nächsten Sprint schon über „Nächste Sprints“ → „Anlegen“ erstellt hast, wechsle mit › dorthin. „+ Nächster Sprint“ legt sonst einen zweiten Sprint mit derselben Nummer an.

„Sprint löschen“ (rechts in der oberen Leiste) löscht den aktuellen Sprint mit Story Points, Zielen, Abwesenheiten, Notizen und seinem Velocity-Eintrag. Das lässt sich nicht rückgängig machen. Den letzten verbleibenden Sprint kannst du nicht löschen.

## Velocity-Tab

![Velocity-Tab mit Backlog-Prognose und Nächsten Sprints](docs/img/velocity.png)

### Kennzahlen und Verlauf

- **Ø 3 Sprints, Ø 5 Sprints:** Durchschnitt der letzten 3 bzw. 5 Einträge in der Historie, wie eingetragen und nicht hochgerechnet. Mit Adjusted SP steht darunter „Adj. Ø“.
- **Höchstwert:** die höchste Velocity in der Historie
- **Trend:** letzter Sprint minus vorletzter
- **Verlauf** (unten): Balken pro Sprint, gestrichelte Linie für Ø 3, Rauten für Adjusted SP

### Sprint-Historie

Hier stehen alle Sprints mit Sprint, Notiz, SP, Adjusted SP und Kap. %. Alle Felder sind direkt editierbar.

- **„+ Eintrag“:** Damit trägst du ältere Sprints von Hand nach, damit Empfehlung und Prognose sofort arbeiten können. Du brauchst mindestens 3.
- **Adjusted SP:** Hier kannst du nachträglich kalibrierte Story Points eintragen, etwa wenn die Werte aus Jira verzerrt sind. Sie erscheinen nur bei „Adj. Ø“ und als Raute im Verlauf. Empfehlung und Prognosen rechnen mit SP.
- **Kap. %:** Wird beim Sprint-Ende gespeichert. Für ältere Sprints kannst du ihn nachtragen: Wie viel Prozent eines voll besetzten Sprints war das Team da? Leer heißt, der Sprint zählt so, wie er ist. Die Spalte gibt es nur, solange „Velocity auf volle Kapazität hochrechnen“ eingeschaltet ist.
- Enthält jede Sprint-Bezeichnung eine Zahl, sortiert der Planner die Liste danach.

### Nächste Sprints

Die Liste zeigt den aktuellen Sprint und die nächsten (Anzahl rechts oben, 3 bis 8 Sprints). Erst kommen schon angelegte, dann **geplante**. Geplante Sprints haben die Termine, die „+ Nächster Sprint“ ergeben würde.

Pro Sprint siehst du:

- Datum
- Kapazität in % mit Grund, z. B. „1 Feiertag · 4,5 Abwesenheitstage“ oder „volle Besetzung“
- die SP-Prognose: „≥ 21 SP 85 % sicher“ und „≥ 24 SP 50 %“. Der Balken zeigt den Bereich dazwischen.

Rechts stehen zwei Knöpfe:

- **Anlegen:** erstellt alle geplanten Sprints bis zu dieser Zeile. Danach kannst du dort schon bekannte Urlaube eintragen.
- **Öffnen:** springt im Sprint-Tab zum Abwesenheiten-Raster dieses Sprints. Mit ‹ oben kommst du zurück.

Geplante Sprints kennen nur Feiertage und bereits eingetragene Abwesenheiten. Krankenstände und Unvorhergesehenes fehlen. Plane deshalb mit dem 85-%-Wert.

### Backlog-Prognose

Trag ein, wie viele SP noch im Backlog sind, und optional ein **Zieldatum**. Der Planner simuliert 10.000-mal, nach wie vielen Sprints das Backlog fertig ist. Jeder Sprint läuft dabei mit seiner eigenen Kapazität aus „Nächste Sprints“, alle weiteren mit voller.

- „Mit **85 %** Wahrscheinlichkeit ist das Backlog nach **6 Sprints** fertig, also mit Sprint 20 bis 23.03.2027.“
- Mit Zieldatum: „Bis 30.04.2027 (8 Sprints) schafft ihr es mit **100 %** Wahrscheinlichkeit.“ Es zählt der letzte Sprint, der bis zum Zieldatum endet.
- Das Diagramm zeigt pro Sprint die Wahrscheinlichkeit, bis dahin fertig zu sein. Dunkle Balken liegen ab 85 %, der Zielsprint ist umrandet.

Die Prognose braucht mindestens 3 Sprints in der Historie. Über 52 Sprints rechnet sie nicht.

## Flow-Tab

Der Tab beantwortet zwei Fragen: Wie lange dauert ein Ticket bei euch, und wie viele schafft ihr pro Woche? Grundlage ist ein CSV-Export aus Jira oder einem anderen Ticket-Tool.

### Export aus Jira

1. In Jira die erledigten Tickets eures Teams suchen, z. B. mit JQL:
   ```
   project = ABC AND resolved >= -26w
   ```
   (`ABC` durch euren Projektschlüssel ersetzen. `-26w` heißt die letzten 26 Wochen.)
2. In der Ergebnisliste diese Spalten einblenden: **Schlüssel, Vorgangstyp, Erstellt, Erledigt** und, falls ihr eins habt, ein **Startdatum-Feld** (wann die Arbeit begonnen hat). Story Points sind optional.
3. „Exportieren“ → CSV wählen.
4. Im Planner: Tab Flow → „↑ CSV importieren“, oder die CSV-Datei irgendwo ins Fenster ziehen.

**Andere Tools** wie Azure DevOps, YouTrack oder Linear gehen auch: Der Export braucht ein Erstellt- und ein Erledigt-Datum, die Spalten ordnest du nach dem Import zu. Der Planner liest Komma, Semikolon und Tabulator als Trennzeichen und Datumsangaben wie `2026-12-21`, `21.12.2026`, `21/Dec/26`, `21/Dez/26` oder `12/21/26`. Die Uhrzeit ignoriert er.

### Spalten zuordnen

![Zuordnung der CSV-Spalten mit Vorschau](docs/img/flow-import.png)

Nach der Dateiwahl ordnet der Planner die Spalten selbst zu, für deutsche und englische Jira-Exporte. Prüf vor allem das **Startdatum**.

| Feld | Pflicht? |
|---|---|
| Erledigt | ja |
| Startdatum | nein, aber nur damit gibt es die Cycle Time |
| Erstellt | ja, wenn es kein Startdatum gibt |
| Typ, Schlüssel, Story Points | nein |

Darunter steht, wie viele erledigte Tickets übernehmbar sind, wie viele noch offen sind (sie werden nicht ausgewertet) und wie viele kein gültiges Datum haben. Dazu kommt eine Vorschau der ersten 5 Tickets. „Übernehmen“ speichert sie.

- **Zweiter Import:** Ist schon etwas importiert, kannst du die neuen Tickets zusammenführen. Bei gleichem Schlüssel gewinnt die neue Zeile. Das geht nur, wenn beide Dateien ein Startdatum haben oder beide keins. Ohne Haken ersetzt der Import die alten Daten.
- **Gespeichert** werden nur Schlüssel, Typ, Daten und Story Points. Zusammenfassungen, Namen und andere Spalten bleiben draußen. Die Tickets sind Teil des JSON-Speicherstands.
- **„Daten entfernen“** löscht die importierten Tickets aus dem Planner. Die CSV-Datei selbst bleibt unverändert.

### Auswertung

![Flow-Tab mit Durchsatz und Cycle Time](docs/img/flow.png)

- **Filter:** Typ (z. B. nur Stories) und Zeitraum (letzte 3, 6, 12 Monate oder alles). Der Zeitraum zählt vom zuletzt erledigten Ticket zurück, nicht von heute.
- **Erledigt:** Anzahl der Tickets im Zeitraum
- **Durchsatz:** erledigte Tickets pro Woche (Montag bis Sonntag), als Median, dazu Ø und Maximum. Wochen ohne erledigtes Ticket zählen als 0.
- **50 % / 85 % / 95 % in ≤ N T:** So viele Tage brauchten 50, 85 bzw. 95 % der Tickets höchstens. Der 85-%-Wert ist die übliche Zusage: „Ein Ticket dieser Art ist meist in 8 Tagen fertig.“
- **Durchsatz pro Woche:** Balken pro Kalenderwoche mit Median-Linie
- **Cycle Time je Ticket:** ein Punkt pro Ticket (Erledigt-Datum × Tage), mit Linien bei 50, 85 und 95 %. Punkte weit oben sind Ausreißer, die einen Blick wert sind.

### Cycle Time oder Lead Time

- **Cycle Time** zählt vom Startdatum bis „Erledigt“. Sie zeigt, wie lange die Arbeit selbst dauert.
- **Lead Time** zählt von „Erstellt“ bis „Erledigt“, inklusive der Wartezeit im Backlog. Fehlt im Export ein Startdatum, rechnet der Planner automatisch Lead Time und schreibt das überall dazu.

Beide zählen Start- und Endtag mit: Ein Ticket, das am selben Tag begonnen und erledigt wurde, hat 1 Tag.

## Einstellungen

### Darstellung

- **Modus:** System, Hell oder Dunkel. Dasselbe schaltet der runde Knopf rechts oben.
- **Hoher Kontrast:** Der Knopf ◑ rechts oben schaltet Schwarz-Weiß mit dicken Rändern ein, z. B. für den Beamer.
- **Farbschema:** 12 Vorlagen aus dem Design-System der Wiener Stadtwerke (Wien IT ist Standard) oder **Eigene Farben** mit Akzentfarbe und Hintergrund-Ton. Ist eine eigene Farbe auf Weiß schwer lesbar, nimmt der Planner für Buttons und Text automatisch eine dunklere Variante.

Die Darstellung gilt pro Browser und ist nicht Teil der JSON-Datei.

### Module

Mit den Modulen schaltest du Teile des Planners ein oder aus. Ausgeschaltete Teile verschwinden aus der Oberfläche.

| Modul | Was es zeigt |
|---|---|
| Story Points | SP-Felder im Sprint-Tab, SP in der Velocity-Historie |
| Velocity-Tracking | den ganzen Velocity-Tab |
| Adjusted Velocity | Spalte Adjusted SP und Raute im Verlauf |
| Sprint-Ziele | Liste der Sprint-Ziele |
| Abwesenheits-Kalender | das Abwesenheiten-Raster |
| Kapazitätsplanung | Fokus %, Meeting-Stunden, Kapazitäts-Balken |
| Fokus-Faktor | Fokus % pro Person; aus heißt, alle planen mit 100 % |
| Sprint-Notizen | Notizfeld pro Sprint |
| Planning Sheet Export | den Knopf „Planning Sheet“ |
| Flow (Ticket-Import) | den Flow-Tab |

Darunter, unter „Optionale Metriken“, kannst du zwei zusätzliche Kacheln für den Sprint-Tab einschalten: Erreichung der Sprint-Ziele und Commitment Rate (geplante SP ÷ Ø Velocity).

### Prognose

Diese Einstellungen gelten für alle drei Prognosen: Sprint, Nächste Sprints und Backlog.

- **Grundlage:** aus welchen Sprints gezogen wird. Zur Wahl stehen die letzten 3, 4, 5, 6 (Standard), 8, 10, 12 oder alle. Weniger Sprints reagieren schneller auf Veränderungen im Team, mehr Sprints schwanken weniger.
- **Simulationen:** 10.000 bis 100.000 Durchläufe. Mehr Durchläufe machen die Prozentwerte etwas genauer, die Berechnung dauert dafür länger.
- **Velocity auf volle Kapazität hochrechnen** (Standard: an): Ein Sprint mit 20 SP bei 50 % Kapazität zählt als 40 SP. So drückt ein halb besetzter Sprint die Prognose nicht doppelt nach unten. Sprints unter 40 % zählen nicht, Sprints ohne Kap. % zählen, wie sie sind.

### Daten zurücksetzen

Einstellungen → Daten → „↺ Zurücksetzen“ löscht nach einer Rückfrage alles: Sprints, Team, Historie und importierte Tickets. Das lässt sich nur mit einer gespeicherten JSON-Datei rückgängig machen. Hier findest du auch „↑ Datei laden“ und „↓ Speichern als JSON“.

## Grenzen und FAQ

**Welche Feiertage kennt der Planner?**
Die bundesweiten österreichischen Feiertage der Jahre 2024 bis 2034. Karfreitag zählt als Feiertag. Landesfeiertage (z. B. Leopold) sowie 24. und 31. Dezember zählen nicht. Trag sie bei Bedarf als Abwesenheit ein. Andere Länder und eigene Feiertage gibt es nicht.

**Gibt es den Planner auf Englisch?**
Nein, nur auf Deutsch.

**Warum ist die Prognose für künftige Sprints zu optimistisch?**
Geplante Sprints kennen nur Feiertage und eingetragene Urlaube. Krankenstände und Unvorhergesehenes fehlen. Plane mit dem 85-%-Wert, nicht mit dem 50-%-Wert.

**Warum zählt ein Sprint nicht in der Prognose?**
Bei „hochrechnen“ fallen Sprints unter 40 % Kapazität heraus, weil das Hochrechnen dort zu ungenau wird. Die Zeile über der Prognose sagt, wie viele das betrifft. Sprints mit 0 SP zählen ebenfalls nicht.

**Warum ist alles leer, obwohl ich gestern gearbeitet habe?**
Die Daten liegen im Browser, nicht in der HTML-Datei. Ein anderer Browser, ein anderes Gerät oder ein privates Fenster sieht sie nicht. Je nach Browser gilt das auch, wenn die Datei an einem anderen Ort liegt. Wer die Browserdaten löscht, löscht auch den Planner-Stand. Lade dann deine letzte JSON-Datei.

**Können zwei Leute gleichzeitig planen?**
Nein. Jede Person hat ihren eigenen Stand im Browser. Geteilt wird über die JSON-Datei. Wer zuletzt lädt, sieht den Stand der Datei.

**Warum sieht die obere Leiste am Handy komisch aus?**
Unter etwa 500 px Breite läuft die obere Button-Leiste über. Der Planner ist für Laptop und Beamer gedacht.

**Warum gibt es noch keine SP-Empfehlung?**
Dafür braucht der Planner mindestens einen Sprint in der Velocity-Historie und mindestens eine Person mit „Liefert Story Points“. Für die Prognosen braucht er 3 Sprints.

## Glossar

- **Velocity:** Story Points, die das Team in einem Sprint fertig gemacht hat
- **Kapazität:** verfügbare Arbeitszeit im Sprint nach Feiertagen, Abwesenheiten, Meetings und Fokus. In der SP-Empfehlung und als Kap. % ist es der Anteil eines voll besetzten Sprints.
- **Monte Carlo:** Statt einen Durchschnitt hochzurechnen, spielt der Planner die Zukunft tausendfach mit zufällig gezogenen echten Sprints durch und zählt, wie oft was herauskommt. Daraus entstehen die Prozentangaben.
- **Cycle Time:** Tage vom Arbeitsbeginn (Startdatum) bis „Erledigt“
- **Lead Time:** Tage vom Anlegen des Tickets („Erstellt“) bis „Erledigt“, inklusive Wartezeit
- **Durchsatz:** erledigte Tickets pro Woche

---

**Für Entwickler:innen:** [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md) enthält Formeln, State-Struktur und Design-Tokens. Tests laufen mit `npm test`.
