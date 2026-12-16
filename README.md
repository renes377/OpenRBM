# OpenRBM – Moderner Rennbahnmanager

[![Version](https://img.shields.io/badge/Version-v1.0.3-blue.svg)](#)
[![Lizenz](https://img.shields.io/badge/Lizenz-Proprietary%20Freeware-green.svg)](#)

> **OpenRBM** ist eine moderne, offline-fähige Web- und Desktop-App zur vollständigen Ablösung des proprietären Programms **WinRBM 1.32** für Slotcar-Rennbahnen – kompatibel mit der originalen **Bepfe®-Impulselektronik** (Analog) sowie der **Carrera Digital Control Unit (CU 30352)** via USB & Bluetooth (BLE).

---

## Live Web-App starten

Die Anwendung kann direkt im Browser gestartet werden – ohne Installation:

**[OpenRBM im Browser öffnen](https://renes377.github.io/OpenRBM/)**

*(Voraussetzung für serielle Hardware & Bluetooth auf Windows/macOS/Android: Google Chrome, Microsoft Edge oder ein anderer Chromium-basierter Browser).*

### iPad / iPadOS mit Carrera Digital CU (Bluetooth über Bluefy)

Auf dem iPad unterstützen Safari, Chrome und Edge aufgrund von Apple-Vorgaben (WebKit) kein Web Bluetooth. Für die drahtlose Verbindung zur **Carrera Digital CU (AppConnect)** auf dem iPad:

1. Die kostenlose App **Bluefy – Web BLE Browser** aus dem Apple App Store installieren.
2. **Wichtig:** Die `Control_Unit` darf **nicht** in den iPad-Bluetooth-Einstellungen verbunden sein (falls sie dort als *Verbunden* steht: antippen → *Trennen* / *Dieses Gerät ignorieren* und ggf. die Carrera-App schließen).
3. In **Bluefy** die Adresse `https://renes377.github.io/OpenRBM/` öffnen.
4. Unter *Einstellungen → Verbindungen* das Profil **Carrera Digital CU 30352** wählen und auf **Bluetooth verbinden** tippen.
5. In der Geräteliste **`Control_Unit`** auswählen *(Wichtig: Den Bluefy-Schalter für automatische Hintergrundverbindungen **ausgeschaltet lassen** – sonst schlägt die Verbindung fehl; die CU beim erneuten Öffnen der App einfach kurz wieder verbinden. Falls der Schalter versehentlich aktiviert wurde, den Eintrag in den Bluefy-Einstellungen durch Nach-links-Wischen wieder löschen)*.

## Windows Desktop-App (Offline `.exe`, Windows 10 / 11 64-Bit)

Für den dauerhaften, komplett browser-unabhängigen Betrieb am Vereinsrechner gibt es OpenRBM als eigenständige Windows-App (empfohlen – immun gegen „Browserdaten löschen“):

**[OpenRBM für Windows herunterladen (aktuelles Release)](https://github.com/renes377/OpenRBM/releases/latest)**

1. `OpenRBM-1.0.3-win64.zip` herunterladen und in einen beliebigen Ordner entpacken.
2. `OpenRBM.exe` starten (startet in ~1–2 Sekunden, keine Installation erforderlich).
3. **Updates:** Bei einer neuen Version einfach die neue ZIP entpacken und den alten Programmordner ersetzen – alle Fahrer, Bahnen, Rennen, Meisterschaften und Einstellungen liegen sicher in `%APPDATA%\bepfe-web` und bleiben vollständig erhalten.

## Windows 7 (32-Bit & 64-Bit) – Portables USB-Paket (`Start-OpenRBM.bat`)

Für ältere Vereinsrechner mit **Windows 7 (auch 32-Bit)** und ohne Internetanschluss gibt es ein eigenes portables Komplettpaket mit integriertem Supermium-32-Bit-Browser und lokalem Offline-Webserver (keine Installation, keine Adminrechte):

1. `OpenRBM-1.0.3-win7-portable.zip` aus dem **[aktuellen Release](https://github.com/renes377/OpenRBM/releases/latest)** herunterladen und entpacken.
2. Den gesamten Ordner vom USB-Stick lokal auf den Vereinsrechner kopieren (z. B. nach `C:\OpenRBM\`; funktioniert aber auch aus jedem anderen Verzeichnis).
3. **Starten:** Doppelklick auf **`Start-OpenRBM.bat`** (oder Rechtsklick → *Senden an → Desktop (Verknüpfung erstellen)*; optional in den Verknüpfungs-Eigenschaften *Ausführen: Minimiert* und als Symbol `OpenRBM.ico` wählen).
4. **Feste Adresse & Updates:** `Start-OpenRBM.bat` startet OpenRBM immer unter der festen lokalen Adresse `http://127.0.0.1:4173` mit eigenem Profilordner `profil\`. Bei einem späteren Update einfach nur den Ordner `www\` (sowie ggf. `Start-OpenRBM.bat` / `server.ps1`) ersetzen und **`profil\` sowie `browser\` unverändert behalten** – alle Vereinsdaten bleiben dadurch vollständig erhalten.

---

## Hauptfunktionen (100% Feature-Parität zu WinRBM 1.32)

- **Hardware-Ansteuerung & Zeitmessung**:
  - Bis zu 8 Spuren, Zeitmessung mit ms-genauen Hardware-Zeitstempeln.
  - Direkte serielle Steuerung der Bepfe-Elektronik über die native Browser **Web Serial API** (Zero-Config: Multi-Port-Scan mit USB-Adapter-Priorisierung, automatisches DTR/RTS, Auto-Reconnect nach F5 & USB-Neuanschluss).
  - Fahrstrom-Relais-Steuerung (Standard `B11;/B10;` & Klassisch `B1;/B0;` mit automatischer Erkennung im Diagnose-Testlauf) und Startampel-Ansteuerung (`A0;`–`A5;`).
- **Klassische Rennmodi**:
  - Freies Training & Zeittraining (Minuten/Sekunden/Runden).
  - Einzelrennen (Runden- und Zeitmodus, Slot-Modus mit Kommarunden, F1-Modus, Volle Distanz) inkl. flexibler Startreihenfolge-Sortierung vor dem Start (manuell, nach Quali oder Meisterschaftstabelle).
  - Serienrennen mit automatischen Spurwechsel-Mustern (traditioneller WinRBM-Wechsel `1, 3, 5, 7, 8, 6, 4, 2` inkl. einstellbarem Aussetzer-Punkt oder sequentiell `1-2-3-4`) und Gruppenrotation.
  - Integrierte Vollbild-Qualifikation mit Zufallsgenerator (`🎲 Würfeln`), Einzel-Quali und automatischer 8+7 Gruppenoptimierung.
- **WinRBM-Datenbank-Import**:
  - Direkter Import bestehender WinRBM-Datenbanken (`.mdb` / `.001`) für Bahnen, Fahrzeuge und Fahrer inkl. Fahrer-Fahrzeug-Zuordnung unter *Einstellungen → Allgemein*.

---

## Zusatzfunktionen gegenüber WinRBM

OpenRBM übernimmt nicht nur alle WinRBM-Funktionen, sondern erweitert sie um zahlreiche moderne Profi-Features für Vereins-, Digital- und Langstreckenrennen:

### 1. Team- & Langstreckenrennen (Team-Modus)
- **Mehrfahrer-Teams**: Teams mit 2 bis 6 Fahrern und fest zugewiesenem Team-Fahrzeug.
- **Startfahrer & Fahrerwechsel zwischen den Läufen**: Flexible Zuweisung des Fahrers in der Startaufstellung vor jedem Lauf; automatischer Vorschlag des zuletzt aktiven Fahrers in Serienläufen.
- **Netto-Stint-Zeiterfassung**: Präzise Messung der tatsächlichen Fahrzeit je Fahrer (Standzeiten während Chaos werden automatisch herausgerechnet).
- **Stint-Vorgaben**: Überwachung von Mindest- und Maximal-Stintzeiten sowie Fahreranteilen.
- **Dedizierte Team-Wertung**: Eigener Auswertungs-Tab **„👥 Team-Wertung“** mit vollständiger Stint-Historie, Runden und Bestzeiten pro Fahrer.

### 2. Carrera Digital Control Unit (CU 30352)
- **USB-Seriell & Bluetooth (BLE)**: Direkte Verbindung zur Carrera Digital CU 30352 für bis zu 6 (bzw. 8) digitale Regler-IDs.
- **Tank-Simulation & Pit Lane**: Konfigurierbare Kraftstoff-Simulation, Boxengassen-Erkennung und einstellbare Boxengassenstrafen mit Rundenfrist.
- **Digitale Rennserien**: Eigene Digital-Serien- und Fairness-Rotation sowie Punktewertung mit Countback-Tiebreaker.

### 3. Analoger Konstanz-Modus (Gleichmäßigkeits- / Sollzeitrennen)
- **Drei Sollzeit-Varianten**: *Persönliche Referenzrunde*, *Feste Vorgabe* oder *Reine Konstanz*.
- **Faire Regel-Engine**: Konfigurierbare Streichrunden (`0–2`), Anti-Schleich-Zeitlimit mit Strafzuschlag sowie doppelter Chaos-Ausroll-Schutz (Ausroll- und direkte Neustart-Runde bleiben unbewertet).
- **Blind-Modus & Live-Auswertung**: Optionaler Blind-Modus (versteckt Einzelrunden-Delta und Referenzzeit auf dem Live-Scoreboard) sowie vollständige Podiums- und Runden-Detailauswertung inkl. „Beste Punktlandung“.

### 4. Crash-Checkpoint & 2-Minuten-Autosave (Weiterfahren nach Absturz)
- **Automatische Hintergrund-Sicherung**: Die Rennengine sichert während des Rennens alle **120 Sekunden (2 Minuten, konfigurierbar)** den kompletten Rennstand (Runden, Netto-Fahrzeiten, Einzelrunden, Teilrunden/Kommarunden).
- **Nahtloses Weiterfahren**: Nach einem PC-Absturz, Stromausfall oder versehentlichem Schließen/F5 bietet OpenRBM sofort den **„Weiterfahren“-Dialog** an.
- **Sicherheits-Wiederanlauf**: Nach der Wiederherstellung bleibt der Fahrstrom aus Sicherheitsgründen **AUS**, bis der Rennleiter den Start per Ampelsequenz explizit freigibt.

### 5. Trainings-Warteschlange & Schiebeband-Rotation
- **Vollautomatische Rotation im Zeittraining**: Bei mehr anwesenden Fahrern als Bahnspuren rotieren die Fahrer vollautomatisch bei Turn-Ende durch.
- **FIFO-Schiebeband**: Alle Fahrer rücken eine Spur weiter, der unterste reiht sich hinten in der Warteschlange ein, oben rückt der nächste ein.
- **🎲 Würfelfunktion**: Mischt die Trainings-Warteschlange auf Knopfdruck nach dem Zufallsprinzip.
- **Turn-Pause mit Fahrerwechselanzeige**: Banner zeigt verbleibende Pausenzeit und **„🔄 Rein: {Name} · Raus: {Name}“**.
- **Live-Status**: Die obere Statusleiste zeigt während der Fahrt **„➡ Rein als Nächstes: {Name}“**.
- **Team-Training**: Auch Teams können als geschlossene Einheit trainieren und rotieren.
- **Chaos-Pausensicherheit**: Bei Chaos während einer Turn-Pause friert der Countdown sofort ein – verhindert versehentliches Einschalten des Stroms.

### 6. Spurstrafen direkt im Chaos per Tastatur (`1..8`)
- Während eines aktiven Chaos kann der Rennleiter mit den Zifferntasten **`1` bis `8`** der jeweiligen Spur direkt eine Einzelspur-Strafe zuweisen oder aberkennen (optische Verursacher-Markierung).

### 7. 1-Klick Hardware-Diagnose & Zero-Config Relais-Erkennung
- **Zwei implementierte Bepfe-Hardware-Varianten**: OpenRBM unterstützt ab Werk sowohl moderne (`B11;/B10;`) als auch klassische (`B1;/B0;`) Relais-Befehle.
- **Geführter Testlauf**: Prüft im Tab *Verbindung* nacheinander Elektronik-Info (`GI;`), beide Relais-Varianten, Startampel (`A1;/A0;`) und Lichtschranken – mit garantierter Sicherheitsabschaltung.
- **Automatische Protokoll-Erkennung**: Wählt anhand der kurzen Vor-Ort-Rückmeldung automatisch die passende Befehls-Variante aus und speichert sie dauerhaft.
- **Auto-Report & ÜB-Warnung**: Lädt den vollständigen Diagnose-Bericht (`.txt`) automatisch herunter und warnt bei aktiver Hardware-Überbrückung (ÜB) inkl. kontextbezogener Fehlerhilfe.
- **Weitere Bepfe-Revisionen**: Sollten Relais, Ampel oder Diodenerkennung bei einer abweichenden Hardware-Revision trotz Testlauf noch nicht sauber funktionieren, hilft ein kurzes **Schnittstellen-Log direkt aus WinRBM** (Spuren ein-/ausschalten, Ampel & Dioden auslösen) – damit lassen sich fehlende Befehls-Dialekte gezielt ergänzen.

### 8. Moderne Scoreboard-Layouts, TV-Lesbarkeit & Tastatur-Steuerung
- **Drei responsive Layouts + Testbildschirm**: *Zeilen-Classic* (flaches Farbband), *Zeilen-Kacheln* (horizontale Kacheln) und *Spalten-Kacheln* (vertikale Spalten) sowie eine interaktive Live-Vorschau im Darstellungs-Tab (inkl. 4:3-Skalierung bis 250 %).
- **TV-optimierte Darstellung**: Entkoppelte Schriftgrößen-Stepper für Rennbildschirm, Menüs und TV-Modale (`90–150 %`), große Startampel & Countdown (+50 %) sowie dauerhaft sichtbares Rennergebnis.
- **Sichere Tastatur-Navigation**: Rennstarts und Stromfreigaben erfolgen streng ausschließlich per **Leertaste** (niemals versehentlich per `Enter`), `Enter` steuert Pause-Überspringen, Quali-Weiter und Abschluss-Review, zweistellige Restmeter-Eingaben springen automatisch zur nächsten Spur, `ESC` schließt jedes Modal zuverlässig, und `F1` öffnet das integrierte Benutzerhandbuch (DE/EN, im laufenden Rennen gesperrt).

### 9. Meisterschaftstabellen & Saisonkalender
- **Saisonverwaltung & Direktstart**: Kachel-Übersicht mit Serien-Logos und Direktstart (`▶ Rennen starten`), automatischem Laden der verknüpften Rennserie und automatischer Ergebnisübernahme bei Rennende (als ausfallsicherer Snapshot).
- **Flexible Wertungsregeln**: Frei editierbares Punkteschema mit Presets (`DTSW`, `F1`, `Hanse GT / SLP` bis Platz 20), Bonuspunkte für Pole (`Q`) und schnellste Runde (`R`), optionale nicht streichbare **Startpunkte pro Rennen**, Streichergebnisse (`Aus`, `Automatisch`, `Fest` – per Toggle-Button direkt unter der Tabelle umschaltbar), Spalte für **gewertete Läufe (`Gew.`)** sowie optionale **Runden-Spalte** pro Lauf.
- **12-Monats-Saisonkalender & Gastbahnen**: Geplante Renntage vorab anlegen, verschieben und direkt Ergebnissen zuordnen – inkl. Gastbahn-Vorschlagsliste.
- **Direktdruck & Export**: 1-Klick-A4-Querformatdruck (automatisch skaliert), Standalone-HTML-Export für Vereinswebseiten und CSV-Download.

### 10. Zentrales 1-Klick-Backup & Daten-Portabilität
- **1-Klick JSON-Backup**: Unter *Einstellungen → Allgemein* lassen sich alle Vereinsdaten (Fahrer, Fahrzeuge, Teams, Bahnen, Serien, Ergebnisse und Meisterschaften) jederzeit mit einem Klick sichern und auf einem anderen Rechner wieder einspielen.

---

## 🛡️ Haftungsausschluss

Die Software wurde mit größter Sorgfalt entwickelt und ausgiebig getestet. Dennoch erfolgt die Nutzung, insbesondere die Ansteuerung physischer Bahnstrom-Relais und Startampeln über serielle Schnittstellen, **auf eigene Verantwortung**. Es wird keine Haftung für Fehlmessungen, Rennentscheidungen oder Schäden an Hardware und Modellen übernommen (§ 521 BGB). Bitte beaufsichtigen Sie Bahnstrom und Hardware stets sorgfältig.

---

## ☕ Projekt unterstützen

OpenRBM ist ein freies Community-Projekt. Wer die Weiterentwicklung und Pflege unterstützen möchte, kann dem Entwickler gerne einen Kaffee spendieren:

 [Unterstützung via PayPal (paypal.me/ReneSchildt)](https://paypal.me/ReneSchildt)

---

© 2026 Rene Schildt. Alle Rechte vorbehalten.  
*Bepfe® und WinRBM sind eingetragene bzw. geschützte Bezeichnungen der jeweiligen Rechteinhaber. OpenRBM steht in keiner offiziellen Verbindung zu Bepfe-Elektronik.*
