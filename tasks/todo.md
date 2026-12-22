# Planner wirklich offline (2026-12-22)
- [x] html2canvas 1.4.1 und jsPDF 2.5.1 unverändert einbetten, Prüfsummen gegen npm und cdnjs abgeglichen
- [x] Content-Security-Policy: keine Netzwerkzugriffe, keine externen Dateien
- [x] Test `tests/offline.test.js`
- [x] Browser: PDF- und PNG-Export, Sperre, CSV-Import, JSON-Export, keine externen Anfragen
Danach (eigener Schritt): Jira-Export-Skript samt Security-Konzept, Lauf mit echten Daten erst nach Freigabe.

# Flow-Tab: Jira-CSV-Import (branch flow-csv)
Methoden nach Troy Magennis / Focused Objective, eigenständig umgesetzt (Workbooks sind CC BY-NC-SA, nichts kopiert).
- [x] Rechenlogik + Tests: CSV-Parser (Komma/Semikolon, Anführungszeichen, Zeilenumbrüche), Datumsformate
      (ISO, 21.12.2026, 21/Dez/26, 12/21/26 mit Spalten-Erkennung), Spalten-Erkennung DE/EN, Ticketliste,
      Dauer inkl. Start- und Endtag, Perzentile, Durchsatz pro Woche, Zusammenführen nach Schlüssel
- [x] Tab „Flow“ (Modul): Leerzustand mit Export-Anleitung, Import per Button und Drag & Drop
- [x] Zuordnungsschritt mit Vorschau und Zählung (übernehmbar / offen / ungültig), Ersetzen oder Zusammenführen
- [x] Auswertung: Kennzahlen, Durchsatz-Balken, Streudiagramm mit 50/85/95-%-Linien, Filter Typ + Zeitraum
- [x] Ohne Startdatum: Lead Time, klar benannt
- [x] JSON-Export enthält die Flow-Daten; nur Schlüssel/Typ/Daten/SP gespeichert
- [x] Prüfen: Tests, Syntax-Check, Browser mit DE- und EN-Beispieldatei, hell/dunkel/Hochkontrast, schmal

## Review
- 79 Tests grün (12 neu in tests/flow.test.js), `node --check` auf dem extrahierten Script ok.
- Browser mit 2 Beispieldateien geprüft (EN mit Startdatum → Cycle Time, DE mit Semikolon ohne Startdatum → Lead Time): Zuordnung, Zählung offen/ungültig, Zusammenführen bei anderer Basis abgelehnt, Ersetzen, Typ-/Zeitraumfilter, Speichern über Neuladen, Modul aus → Tab weg.
- Hell, dunkel, Hochkontrast, 400 px breit: ok. Beim Test gefunden und behoben: Tickets nicht nach Datum sortiert (Zeitraum leer), Diagramme bei voller Breite eingerückt, Wochenbeschriftung überlappt schmal, Tab-Leiste mit 5 Tabs zu breit.
- Offen, nicht Teil dieser Änderung: Die obere Button-Leiste läuft unter ~500 px schon vorher über.
- Nachtrag: Wizard-Schritt 5 „Durchlaufzeit und Durchsatz aus Tickets auswerten?“ (Ja → Flow an, Nein → aus), Banner „in 5 Schritten“, Überschrift „Ticket-Import“, Texte tool-neutral (Jira o. ä.). Im Browser geprüft: Nein blendet den Tab aus, Ja wieder ein, keine Konsolenfehler.

# Prognose-Ausbau (gleicher Branch flow-csv)
Entscheidung User: Vorschau-Liste „Nächste Sprints“ im Velocity-Tab (2026-12-21).
- [x] Rechenkern mit Sprint-Parameter: getSprintDays/memberAvailableHours/memberBaselineHours/memberAbsenceDays/
      commitmentRecommendation(avg, sp=curSprint()) → Kapazität für beliebige (auch geplante) Sprints
- [x] Velocity hochrechnen: Kapazitätsfaktor beim Sprint-Ende im Velocity-Eintrag speichern (capRatio),
      Spalte „Kapazität“ in der Historie (nachtragbar für alte Sprints), forecastSamples(): SP / Faktor,
      Sprints unter 40 % zählen nicht, ohne Faktor wie bisher. Gilt für Monte Carlo und SP-Empfehlung (Ø3).
- [x] Einstellungen „Prognose“: letzte n Sprints (3–12, alle), Simulationen 10.000–100.000 (Schritt 10.000),
      Hochrechnung an/aus; gespeichert in state.forecast (JSON-Export)
- [x] Modul „Fokus-Faktor“: aus → Feld + Spaltenkopf + Hinweis weg, Grid ohne Lücke, Rechnung mit 100 %
- [x] upcomingSprints(k): aktueller + angelegte + geplante Sprints (Termine wie „+ Nächster Sprint“);
      forecastSprintEnd darauf umstellen
- [x] Abschnitt „Nächste Sprints“ (Velocity-Tab): Anzahl 3–8, je Sprint Datum, Feiertage, Abwesenheiten,
      Kapazität, SP-Prognose 85/50 %, „Anlegen“/„Öffnen“; Hinweis: Krankenstände nicht vorhersehbar
- [x] Backlog-Prognose mit Kapazität je Sprint statt „danach voll“ (backlogForecast nimmt Faktor-Liste)
- [x] Prüfen: Tests (neu + bestehende), node --check, Browser (Karten, Einstellungen, Vorschau, Fokus aus,
      schmal, hell/dunkel), README

## Review Prognose-Ausbau
- 86 Tests grün (7 neu in tests/planning.test.js), node --check ok, alle bestehenden Tests unverändert grün.
- Browser mit 4 Personen (1 SM), 8 Sprints Historie (teils mit Kapazität, einer mit 30 %), Sprint über Weihnachten:
  Hochrechnung und Auslassen wie von Hand gerechnet, Empfehlung Ø 31 × 78 % = 22–24 SP, Vorschau (Feiertage 1.1./6.1.,
  Abwesenheiten in angelegtem Sprint 43 → 53 %), Anlegen/Öffnen, Sprint-Ende speichert capRatio 0,783, Einstellungen
  (n, 100.000 Durchläufe: alle drei Prognosen zusammen 42 ms), gespeichert über Neuladen, Fokus aus (Feld weg, Grid
  ohne Lücke, Kapazität 14,3 → 19,4 d), 400 px hell, dunkel, keine Konsolenfehler.
- Nebenbei behoben: toggleModule setzte bei fehlendem Modul-Eintrag !undefined = true, der erste Klick tat nichts.

# README als Anleitung für Scrum Master (branch readme-anleitung)
- [x] Alte README unverändert nach docs/DEVELOPMENT.md, Verweise geprüft (nur tasks/lessons.md angepasst)
- [x] Verhalten aus scrum-sprint-planner.html nachgelesen (UI-Texte, WIZARD_STEPS, MODULE_DEFS, Rechenfunktionen)
- [x] 6 Screenshots mit erfundenem Team „Polarstern“ und erfundener Jira-CSV (headless Chrome, 1210 px breit) in docs/img/
- [x] Neue README auf Deutsch: Download, Inhalt, Start, Daten, Erste Schritte, Sprint planen, Lebenszyklus,
      Velocity, Flow, Einstellungen, Grenzen/FAQ, Glossar, Verweis auf docs/DEVELOPMENT.md und npm test
- [x] Prüfen: npm test, HTML unverändert, Links und Bilder im Repo

## Review README
- Beim Nachprüfen gefunden, nicht behoben (Tool bleibt unverändert): „+ Nächster Sprint“ legt eine doppelte
  Sprint-Nummer an, wenn der nächste Sprint schon über „Nächste Sprints“ → „Anlegen“ existiert (13,14,15,16,16).
  Behoben in #15 (siehe unten), README beschreibt das neue Verhalten. Außerdem zählte Karfreitag als Feiertag (in Österreich seit 2019 kein allgemeiner Feiertag mehr), behoben in #16.

# Fix: „+ Nächster Sprint“ legt doppelte Sprint-Nummer an (branch fix-next-sprint)
Gibt es Sprint N+1 schon (z. B. über „Nächste Sprints“ → „Anlegen“), legte „+ Nächster Sprint“ einen zweiten Sprint N+1 an.
- [x] Reine Funktion nextSprintIndex() im Rechenteil (vor „End of pure calculations“), in tests/load-calc.js freigeben
- [x] newSprint(): vorhandenen Folgesprint öffnen statt neu anlegen (Velocity-Eintrag wie bisher), Hinweis-Toast
- [x] Test in tests/planning.test.js
- [x] Prüfen: npm test, node --check auf dem Script, Browser: Anlegen → + Nächster Sprint → keine Dublette

## Review Fix
- 87 Tests grün (1 neu), node --check auf dem Script ok.
- Headless Chrome mit Beispielteam: Sprint 16 über „Anlegen“ → „+ Nächster Sprint“ öffnet 16 (keine Dublette, Toast),
  nochmal → legt 17 neu an, von Sprint 13 aus → öffnet 14. Velocity-Eintrag wie bisher, keine Seitenfehler.
- docs/DEVELOPMENT.md und README-Abschnitt zum Sprint-Lebenszyklus danach in PR #14 nachgezogen.

# Fix: Karfreitag ist kein Feiertag mehr (branch fix-karfreitag)
Seit 2019 ist Karfreitag in Österreich kein allgemeiner Feiertag mehr; der Planner zog ihn trotzdem als Feiertag ab.
- [x] getAustrianHolidays(): Karfreitag entfernen (15 statt 16 Feiertage pro Jahr)
- [x] Tests anpassen: holidays (Anzahl, Karfreitag nicht drin), capacity + recommendation (Ostersprint 2025: 9 statt 8 Arbeitstage)
- [x] Prüfen: npm test, node --check, Browser: Sprint mit Karfreitag zeigt ihn als normalen Arbeitstag

## Review Karfreitag
- 87 Tests grün (Erwartungen angepasst: 15 Feiertage/Jahr, Ostersprint 2025 mit 9 Arbeitstagen, Abwesenheit-auf-Feiertag-Tests
  nutzen jetzt Ostermontag), node --check ok.
- Headless Chrome, Sprint 22.3.–4.4.2027: Fr 26. ohne Feiertags-Markierung, 9 Arbeitstage, Empfehlung „1 Feiertag“, keine Seitenfehler.
- Die KPI-Kachel „Arbeitstage“ zählt bei den Feiertagen auch Ostersonntag mit („2 Feiertage“), das war schon vorher so.
- README-FAQ zu Feiertagen danach in PR #14 nachgezogen.
