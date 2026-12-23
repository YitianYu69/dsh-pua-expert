<p align="center">
  <img src="assets/branding/dsh-pua-banner.png" alt="DSH PUA" width="100%">
</p>

<div align="center">

# DSH PUA Expert

**Während der Arbeit passende Skills finden und am Ende fehlende Skills vorschlagen.**

[简体中文](README.zh-CN.md) · [English](README.en.md) · [日本語](README.ja.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Русский](README.ru.md) · [Português](README.pt.md)

[Änderungsprotokoll](CHANGELOG.md) · [Apache-2.0](LICENSE)

[![CI](https://github.com/YitianYu69/dsh-pua-expert/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/YitianYu69/dsh-pua-expert/actions/workflows/ci.yml)
[![Lizenz: Apache-2.0](https://img.shields.io/badge/License-Apache--2.0-blue.svg)](LICENSE)
[![DSH Web Plugin](https://img.shields.io/badge/DSH%20Web-Plugin-0f766e.svg)](https://github.com/deepseek-ai/deepseek-harness)
[![Node.js 22.19+](https://img.shields.io/badge/Node.js-22.19%2B-339933.svg?logo=node.js&logoColor=white)](https://nodejs.org/)

</div>

Dieser Fork von [DSH PUA](https://github.com/MichengAI/dsh-pua) behält Rollen, Prüfschleifen und Integritätsprüfungen bei. Expert ist standardmäßig aktiv und lässt sich unabhängig von PUA schalten.

## So arbeitet Expert

Beim Start einer Aufgabe und nach Werkzeugfehlern durchsucht Expert lokale SKILL.md-Dateien und die Dokumentation von Plugins. Standardmäßig kann Expert bis zu vier verschiedene Auszüge pro Runde ergänzen. Anfragen und Fehler liefern Suchbegriffe. Expert durchsucht weder das Web noch die Projektdateien.

Der automatische Kontext wächst mit jedem Treffer um bis zu 8.192 Zeichen. Die Karte zeigt die verwendeten Zeichen dieser Runde. Unter „Erweitert“ lässt sich ein festes Gesamtlimit wählen. Der Host verwaltet das Kontextfenster des Modells.

Der Agent sucht mit `expert_search` nach Stichwörtern, liest mit `expert_read` einen Treffer anhand seiner ID und meldet mit `expert_gap` Wissenslücken.

Nach einer regulär abgeschlossenen Runde schlägt Expert bei Bedarf bis zu drei Themen für neue Skills vor. Es wird nichts automatisch installiert. Prüfe die Vorschläge vor der nächsten Runde.

| Sitzungsbefehle | Expert |
| --- | --- |
| `/expert status` | Status und Dokumentenzahl anzeigen |
| `/expert search WGMMA TMA` | Thema suchen |
| `/expert reload` | Katalog aktualisieren |
| `/expert gaps` | Vorschläge der letzten Runde anzeigen |
| `/expert on` · `/expert off` | Expert für diese Sitzung ein- oder ausschalten |

Verwende nur vertrauenswürdige Quellen. Auszüge können im Modellkontext und im Verlauf erscheinen. [Quellen und Grenzen](EXPERT.md) · `DSH_EXPERT=0` · `DSH_EXPERT_SKILLS` · `DSH_EXPERT_PLUGINS`

## Expert bedienen

Unter **Plugins → DSH PUA → Expert** legst du Profilwerte fest. Die Schaltfläche **Expert** am Eingabefeld öffnet alle sechs Bereiche, auch wenn PUA aus ist. PUA behält sein eigenes Menü und seine Karte. Speichere Änderungen. Sitzungswerte gelten für die Dauer der geladenen Sitzung.

**Allgemein** steuert Expert, automatische Suche, Suche bei Fehlern und die ausklappbare Live-Karte. Unter **Quellen** siehst du die Dokumentenzahl pro Skill-Verzeichnis und Plugin. Wähle Quellen aus und aktualisiere den Katalog. Im Profil ausgeschlossene Quellen bleiben gesperrt.

**Aktive Skills** zeigt geladene Inhalte und Gründe der aktuellen oder letzten Runde. **Verlauf** zeigt Suchbegriffe, Punktzahlen und Auswahl. **Fehlende Skills** fasst wiederholte Vorschläge zusammen. Verlauf und Vorschläge lassen sich gemeinsam löschen.

**Erweitert** regelt Mindestpunktzahl, Zeichenlimit für automatische Einträge, Auszüge pro Runde und Aktualisierungsintervall. Höhere Schwellen filtern schwache Treffer.

## Installation

> Dieser Fork verwendet denselben Paketnamen `@michengai/dsh-pua` wie das Original. Verwende ein eigenes Profil oder ersetze die vorhandene Installation. Das ursprüngliche npm-Paket und die Versionen 1.0.12 und 0.3.28 enthalten kein Expert.

Führe diese Befehle mit Git, Node.js ab 22.19, npm, pnpm und der DSH-CLI im gewünschten übergeordneten Verzeichnis aus. Das Beispiel verwendet das Profil desktop. [DSH CLI](https://github.com/deepseek-ai/deepseek-harness/blob/master/apps/cli/reference/README.md)

```sh
git clone https://github.com/YitianYu69/dsh-pua-expert.git
cd dsh-pua-expert
dsh plugin --profile desktop add .
```

Lade DSH nach der laufenden Aufgabe neu und prüfe beide Befehle. Bei einem anderen Profil ersetze `desktop` und setze `DSH_PROFILE` auf denselben Namen.

```text
/expert status
/pua help
```

Getestete DSH-Versionen (`>=0.2.2-rc.1 <0.4.0-0`) — `0.2.2-rc.1`, `0.2.2-rc.5`, `0.3.0-rc.1`, `0.3.0-rc.2`, `0.3.0-rc.3`, `0.3.0-rc.4`.

## Funktionsübersicht

- **Anderen Ansatz wählen**: Ermutigt den Agenten, seine Herangehensweise neu zu überdenken, statt wirkungslose Versuche zu wiederholen.
- **Ergebnisse vor Abschluss prüfen**: Fordert konkrete Überprüfungen und Nachweise ein und verhindert unberechtigte Erfolgsmeldungen.
- **15 Unternehmensstile & Rollen**: Bietet Stile bekannter Tech-Konzerne sowie Rollenmodi (P7, P9, P10, Lob, Fürsorglich).
- **Anpassungen über die Benutzeroberfläche**: Globale Einstellungen in der Plugin-Verwaltung speichern und Einzelsitzungen direkt über das Chat-Eingabefeld anpassen.
- **Fortsetzen bis zur erfolgreichen Verifikation (Loop)**: Startet eine Arbeitsschleife, die Korrekturen fortsetzt, bis die Verifikation erfolgreich ist, das Rundenlimit erreicht wird oder der Vorgang abgebrochen wird.
- **Integritätsschutz (Integrity Guard)**: Verhindert das Auslesen von verborgenen Benchmark-Lösungen (einschließlich Websuchen) und warnt vor Änderungen an Test-, Bewertungs- oder CI-Ressourcen.
- **Saubere Markdown-Tabellen**: Statusanzeigen, Fortschrittsübersichten und KPI-Karten nutzen GFM-Pipe-Tabellen anstelle von Unicode-Rahmenzeichen.

Die tatsächliche Wirkung hängt vom jeweiligen Modell und der Aufgabenstellung ab; das Plugin garantiert keine universelle Lösbarkeit.

## Screenshots

### Globale Einstellungen

Öffnen Sie in der Seitenleiste „Plugins“ und wählen Sie `@michengai/dsh-pua`, um Standardstatus, Stil, Persona und Richtlinien für Unteragenten festzulegen. Bei älteren DSH-Versionen klappen Sie „PUA-Konfiguration“ unter Einstellungen → Plugins auf.

![Globale PUA-Einstellungen mit Optionen für Aktivierung, Stil, Modus und Unteragenten](assets/screenshots/pua-global-settings.png)

### Einstellungen der aktuellen Sitzung

Klicken Sie im Composer rechts neben dem Experten-Menü auf **PUA**, um die laufende Konversation anzupassen. Sie können Standardwerte wiederherstellen oder Loops direkt im Bedienfeld starten und abbrechen.

![PUA-Zugang im Chat und Konfigurationspanel für Einzelsitzungen](assets/screenshots/pua-session-settings.png)

## DSH-Produktökosystem

Für eine Desktop-Arbeitsumgebung laden Sie bitte [DSH Codex Desktop](https://github.com/MichengAI/dsh-codex-desktop/releases) herunter. Bei bestehendem [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) können Plugins gemäß der jeweiligen README installiert werden. Nachfolgend sind 11 eigens entwickelte Plugins aufgeführt; der tatsächliche Lieferumfang der Desktop-App richtet sich nach den jeweiligen Versionshinweisen.

| Plugin | Einsatzzweck |
| --- | --- |
| [Codex UI](https://github.com/MichengAI/dsh-codex-ui) | Projekte und Sitzungen organisieren, Aufgaben durchsuchen und Chat-Runden ansteuern |
| [Agency Agents](https://github.com/MichengAI/dsh-agency-agents) | Aufgabenspezifische Fachagenten auswählen und anfordern |
| [Skills Manager](https://github.com/MichengAI/dsh-skills-manager) | Lokale Fähigkeiten suchen, aktivieren, erstellen und importieren |
| [Archive Manager](https://github.com/MichengAI/dsh-archive-manager) | Archivierte Konversationen durchsuchen, wiederherstellen oder bereinigen |
| [IM Connect](https://github.com/MichengAI/dsh-im-connect) | Aufgaben über Messaging-Plattformen erteilen und Antworten empfangen |
| [Automation](https://github.com/MichengAI/dsh-automation) | Geplante Aufgaben ausführen und Ausführungsprotokolle einsehen |
| [BTW](https://github.com/MichengAI/dsh-btw) | Kontextbezogene Zwischenfragen stellen, ohne den Hauptlauf zu unterbrechen |
| [Simplify](https://github.com/MichengAI/dsh-simplify) | Mit `/simplify` geänderten Code im Git-Bereich bereinigen und vereinfachen |
| [PUA](https://github.com/MichengAI/dsh-pua) | Den Agenten anleiten, bei Fehlern Alternativen zu suchen und Ergebnisse zu prüfen |
| [Code Review](https://github.com/MichengAI/dsh-code-review) | Unabhängige Code-Reviews mit `/review` starten und den Bericht direkt im Chat erhalten |
| [Codex Pet](https://github.com/MichengAI/dsh-codex-pet) | Benachrichtigungen einsehen sowie Freigaben und Rückfragen über ein Desktop-Haustier steuern |

## Verwendung

1. Öffnen Sie „Plugins“ in der Seitenleiste, wählen Sie `@michengai/dsh-pua` und öffnen Sie die Einstellungen. In älteren DSH-Versionen: Einstellungen → Plugins → PUA-Konfiguration.
2. Aktivieren Sie „PUA zulassen“, wählen Sie Stil und Persona und speichern Sie. Dies aktiviert lediglich den Befehl `/pua` und das Chat-Icon, ohne Prompts automatisch einzuschleusen.
3. Kehren Sie zum Chat zurück, aktivieren Sie die Sitzung mit `/pua on` oder über die Schaltfläche und senden Sie Ihre Aufgabe ab.

Der Indikator **PUA** erscheint rechts neben dem Experten-Menü im Composer. Ist die Konversation deaktiviert, zeigt das Symbol ein Ausschaltsymbol ohne durchgestrichenen Text. Bei globaler Deaktivierung wird die Schaltfläche vollständig verborgen.

## Konfiguration

**Der globale Schalter bestimmt lediglich, ob der Befehl `/pua` und das Chat-Icon verfügbar sind. Befehle und Eingaben betreffen ausschließlich die aktuelle Sitzung, die standardmäßig deaktiviert startet.**

Nach einem Upgrade kehren Sitzungen ohne explizite Konfiguration in den inaktiven Zustand zurück, um ungewollte Injektionen zu verhindern. Ausdrücklich aktivierte Sitzungen behalten ihre Einstellung bei.

| Option | Beschreibung |
| --- | --- |
| PUA zulassen | Steuert Befehl und Chat-Schaltfläche. Standardmäßig erlaubt; Deaktivierung blendet beides aus und verhindert Sitzungsaktivierungen |
| Sitzungsschalter | Standardmäßig aus. Aktiviert die Prompt-Injektion ausschließlich für den aktuellen Chat |
| Stil und Persona | Automatische Auswahl oder Festlegung auf einen bestimmten Firmenstil und Rollenmodus |
| UI-Sprache | Folgt automatisch der Host-Sprache oder wird fest auf Chinesisch / Englisch / Japanisch / Spanisch / Französisch / Deutsch / Russisch / Portugiesisch eingestellt |
| Für Unteragenten aktivieren | Standardmäßig aus; aktivieren, wenn auch Spezialisten und Subagents PUA nutzen sollen |
| Korrekturerinnerungen | Konfiguriert Terminal-Fehlerprüfung, Eskalation nach Fehlschlägen und Qualitätshinweise |
| Integritätsschutz | Standardmäßig aus; blockiert Lesezugriffe auf Benchmark-Antworten und warnt bei Änderungen an Tests oder CI |
| Feedback-Erinnerungen | Intervall für lokale Feedback-Aufforderungen; Daten verbleiben lokal |
| Loop-Standardwerte | Verifikationsbefehl, Zeitlimit in Sekunden und Rundenobergrenze |

### Bis zur Verifikation fortsetzen (Loop)

Geben Sie im PUA-Panel des Chats die Loop-Aufgabe, den Prüfbefehl und das Rundenlimit ein und starten Sie den Lauf. Weisen Sie den Agenten beispielsweise an, fehlschlagende Tests zu beheben, mit `npm test` zu verifizieren und nach maximal 10 Durchläufen anzuhalten.

Befehlseingabe:

```text
/pua loop "Fehlgeschlagene Tests beheben und Regressionsabdeckung ergänzen" --verify "npm test" --max-iterations 10
```

Zum Beenden geben Sie `/pua-cancel-loop` oder `/pua cancel-loop` ein. Ein Deaktivieren von PUA in der laufenden Sitzung bricht die Schleife ebenfalls ab.

## Häufige Befehle

Übliche Einstellungen lassen sich komfortabel über die Benutzeroberfläche bedienen; ein Auswendiglernen von Befehlen ist nicht zwingend erforderlich.

| Ziel | Befehl |
| --- | --- |
| PUA für diese Konversation aktivieren / deaktivieren | `/pua on`, `/pua off` |
| Firmenstil festlegen | `/pua flavor huawei` |
| Erneuten Versuch mit anderem Ansatz fordern | `/pua again` |
| Vollständigkeitsprüfung der Aufgabe verlangen | `/pua done-check` |
| Abnahmenachweise einfordern | `/pua evidence` |
| Änderungen begutachten ohne Code zu verändern | `/pua review` |
| Sitzung auf globale Standardwerte zurücksetzen | `/pua reset` |
| Verifikationsschleife (Loop) abbrechen | `/pua-cancel-loop`, `/pua cancel-loop` |
| Status oder vollständige Hilfe anzeigen | `/pua status`, `/pua help` |

## Sitzungsereignisse

Auszüge tragen die Kennzeichnung `plugin:dsh-pua-expert`. Vorschläge erscheinen als Befehlsergebnis ohne zusätzlichen Modellaufruf.

Dieses Plugin verwendet keine benutzerdefinierten Ereignistypen, um Replay-Kompatibilitätsprobleme zu vermeiden. Gespeicherte Beobachtungen sind reguläre `user/message`-Ereignisse mit `role: "user"`. Zählen Sie menschliche Benutzerbeiträge nicht allein anhand von `type`.

Die Unterscheidung erfolgt über `data.source`:

| Ursprung | Aktuelle Hosts (Sitzungsformat 4+) | Ältere Hosts |
| --- | --- | --- |
| Laufzeitnotizen und gespeicherte Beobachtungen | `kind` ist `plugin:@michengai/dsh-pua/runtime` | `kind` ist `plugin`, `plugin` ist `@michengai/dsh-pua/runtime` |
| Über `/pua` übermittelte Warteschlangentexte | `kind` ist `plugin:@michengai/dsh-pua` | `kind` ist `plugin`, `plugin` ist `@michengai/dsh-pua` |

Echte Benutzernachrichten weisen `source.kind === "user"` auf.

Neue Einträge zeigen nur eine kurze Erklärung. Die Wiederherstellungsdaten bleiben im Protokoll unter `data.puaRuntimeV3` und werden aus Modellnachrichten entfernt. Ältere Einträge mit `PUA_RUNTIME_V1` / `source.puaRuntimeV2` bleiben lesbar und können im Verlauf sichtbar sein.

## Deinstallation

```powershell
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
$OutputEncoding = [System.Text.Encoding]::UTF8
dsh plugin --profile desktop remove @michengai/dsh-pua
```

Laden Sie DSH neu, damit die Änderungen wirksam werden. Projektdateien und Konversationsverläufe bleiben vollständig erhalten.

## Lizenz und Danksagung

Abgeleitet von [tanweai/pua](https://github.com/tanweai/pua) 3.5.1. Der eigene Code dieses Projekts unterliegt der [Apache License 2.0](LICENSE). Die eingebundenen PUA-Ressourcen behalten ihre deklarierte MIT-Lizenz und Namensnennungen; siehe [NOTICE](NOTICE).
