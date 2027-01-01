<!-- source-sha256: b613fac279102fba26424d733a41e602d8ba98536c1cc7b49c874dec8f527d97 -->
> Diese Seite wurde maschinell übersetzt und kann Fehler enthalten. Maßgeblich ist die englische Seite: [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenNovelMaker" width="100%"></p>

# aGoldenNovelMaker

Erstellt Visual Novels mit [Ren'Py](https://www.renpy.org) unter Windows: die Geschichte als Baum, als Blöcke oder als Code, mit der Szene daneben. Deine Novel bleibt ein gewöhnliches Ren'Py-Projekt: reine `.rpy`-Dateien, die auch Ren'Py und jeder Editor öffnen.

Kostenlos und quelloffen. Die Downloads werden von GitHub aus dem Code in diesem Repository gebaut, und du kannst das selbst überprüfen (siehe [Selbst überprüfen](#checking-it-yourself)).

Es stammt nicht vom Ren'Py-Team, und Ren'Py ist nicht darin enthalten: Du brauchst Ren'Py selbst (kostenlos, von [renpy.org](https://www.renpy.org)), um deine Novel zu starten und zu bauen.

## Sprachen

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 Sprachen: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 und 繁體中文. Alle außer Englisch wurden mit einer KI (Claude) übersetzt und danach
mit einem Skript geprüft, nicht von Muttersprachlern: Einige Zeilen lesen sich vielleicht etwas steif. Korrekturen sind willkommen (eröffne ein Issue).

Die App öffnet sich in der Sprache deines Geräts, wenn sie diese hat, sonst auf Englisch. **Einstellungen → Sprache** ändert sie
jederzeit. Jeder Text steckt in der App selbst (`web/lang/`): Nichts wird online übersetzt und nichts heruntergeladen. Die eigenen
Namen, Zeilen und Dateien deiner Novel werden nie übersetzt.

## Besonderer Dank

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): menschliches Gehirn, Tests und Ideen
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): menschliches Gehirn, Tests und Ideen
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): die Idee für diese App, ihr Name und die Liste dessen, was sie können musste
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): menschliches Gehirn, Tests und Ideen

## Vorschau

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/novelmaker-tree-dark.png"><img src="docs/screenshots/novelmaker-tree-dark.png" width="420" alt="Die Geschichte als Baum"></a><br><b>Die Geschichte als Baum</b></td><td align="center" valign="top"><a href="docs/screenshots/novelmaker-blocks-dark.png"><img src="docs/screenshots/novelmaker-blocks-dark.png" width="420" alt="Dieselbe Geschichte als Blöcke"></a><br><b>Dieselbe Geschichte als Blöcke</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/novelmaker-screens-dark.png"><img src="docs/screenshots/novelmaker-screens-dark.png" width="420" alt="Bildschirme"></a><br><b>Bildschirme</b></td><td align="center" valign="top"><a href="docs/screenshots/novelmaker-characters-light.png"><img src="docs/screenshots/novelmaker-characters-light.png" width="420" alt="Figuren (helles Design)"></a><br><b>Figuren (helles Design)</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/novelmaker-transforms-dark.png"><img src="docs/screenshots/novelmaker-transforms-dark.png" width="420" alt="Transformationen"></a><br><b>Transformationen</b></td><td align="center" valign="top"><a href="docs/screenshots/novelmaker-languages-dark.png"><img src="docs/screenshots/novelmaker-languages-dark.png" width="420" alt="Sprachen der Novel"></a><br><b>Sprachen der Novel</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/novelmaker-audio-dark.png"><img src="docs/screenshots/novelmaker-audio-dark.png" width="420" alt="Audio"></a><br><b>Audio</b></td><td align="center" valign="top"><a href="docs/screenshots/novelmaker-video-dark.png"><img src="docs/screenshots/novelmaker-video-dark.png" width="420" alt="Video"></a><br><b>Video</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/novelmaker-build-dark.png"><img src="docs/screenshots/novelmaker-build-dark.png" width="420" alt="Erstellen"></a><br><b>Erstellen</b></td><td align="center" valign="top"><a href="docs/screenshots/novelmaker-code-dark.png"><img src="docs/screenshots/novelmaker-code-dark.png" width="420" alt="Code, mit Farbauswahl"></a><br><b>Code, mit Farbauswahl</b></td></tr>
</table>

<sub>Die Screenshots zeigen die App selbst mit einer erfundenen Novel, „Harbour Lights“.</sub>

## Erster Start

Beim ersten Öffnen (und einmal nach einem Update) geht eine kurze **Einrichtung starten** jede Einstellung durch, einen Bildschirm nach dem anderen. Nichts ändert sich, es sei denn, du änderst es; **Ersteinrichtung überspringen** lässt alles wie es ist.

Öffne dann ein Projekt, das du schon hast (den Ordner, in dem ein Ordner `game` liegt), erstelle ein neues, oder drücke **Beispiel-Novel ausprobieren**, um dich zuerst in einer kurzen erfundenen Geschichte umzusehen. Um deine Novel zu starten und damit die App genau weiß, was deine Version kann, füge deinen Ren'Py-Ordner hinzu: **Einstellungen → Ren'Py**. Dort stehen die Ordner, die die App auf deinem PC findet, egal wie der Ordner heißt (`renpy-8.3.3-sdk`, …), oder du wählst `renpy.exe` selbst aus.

## Was die App kann

- **Die Geschichte, auf drei Arten:** **Baum** (eine Bildkarte für jede Zeile, Zweige für jede Auswahl; Umschalt + Mausrad vergrößert, Ziehen mit der mittleren Maustaste verschiebt ihn überallhin, **Einpassen** zeigt die ganze Breite), **Blöcke** (ein farbiger Block pro Zeile, mit Listen zum Auswählen) und **Code** (Farben, vor jedem Farbcode ein Quadrat in seiner Farbe mit einer Farbauswahl dahinter, Einklappen, Suchen und Ersetzen, Vorschläge mit Ctrl + Space). Es ist dieselbe Datei: Eine Änderung in einer Ansicht erscheint in den anderen. Dateien öffnen sich in Tabs, und **Alle Dateien als Karte** zeigt, wie die Skripte zueinander führen. Die Code-Ansicht schlägt jeden Namen aus der Ren'Py-Dokumentation vor, der an die Stelle passt, samt dem, was in die Klammern gehört.
- **Die Szene daneben:** was der Leser bei dieser Zeile sieht, in der Textbox, den Schriften und den Auswahlknöpfen deines eigenen Spiels, mit seinen Färbungen (`matrixcolor`), Unschärfe und Shadern. Ändere, wer spricht und was er sagt, füge Figuren hinzu oder entferne sie, und lege für jede fest, wie sie hereinkommt, wo sie steht und wie sie geht. **Herauslösen** öffnet sie in einem eigenen Fenster in der echten Größe des Spiels, und sie geht mit, während du schreibst. Seitenbilder, Sprechblasen, das Klick-zum-Weiter-Zeichen, Text-Shader und das Feld von `renpy.input` erscheinen auch.
- **Figuren:** alle, die mit `Character()` erstellt wurden: Name, Farbe, ihre Bilder und wo sie sprechen.
- **Bilder:** jedes Bild und jede Animation (`image`), abgespielt, wie es sich bewegt. Schichtbilder (`layeredimage`) zeigen ihre Looks zum Ausprobieren.
- **Werte:** jedes `define`, `default` und `persistent` und wo es verwendet wird.
- **Bildschirme:** `screen`-Menüs, gezeichnet im Aussehen deines eigenen Spiels: die Schriften, Größen und Farben aus `gui.rpy` und die Schaltflächen- und Rahmenbilder aus seinem `gui`-Ordner. Zieh einen Teil, ändere seine Einstellungen oder füge einen hinzu. **Zeigen als** probiert jedes `if` des Bildschirms aus, und **Herauslösen** funktioniert auch hier. Die Pfeiltasten verschieben einen Teil in kleinen Schritten. **▶** spielt die Bewegungen seiner Teile ab, so sehen Sie, wo jeder landet. Das Bild lässt sich vergrößern und verschieben wie der Baum. Ein gezogener Teil rastet an der Mitte, den Rändern und den anderen Teilen ein, und ein Klick richtet ihn aus. Strg + Klick wählt mehrere Teile aus, um sie gemeinsam zu bewegen, auszurichten und zu verteilen. Klicke einen Teil an, um die Farben, die Schrift und die Größe aus `gui.rpy` zu sehen, die er benutzt, und ändere sie gleich dort. **Stile** zeigt die `style`-Werte hinter einem Teil, auch einzeilige wie `style window is default`; du kannst sie ändern oder neue hinzufügen. Halte Umschalt und zeige auf eine Schaltfläche, um ihr Bild, ihre Farben, den Tooltip und die Bewegung unter der Maus zu sehen. **Screenshot** oder F12 speichert das Bild, das du hier oder in der Geschichte siehst, als PNG in der echten Größe des Spiels, in einem Ordner deiner Wahl. **Teil hinzufügen  → Mausbereich** setzt eine `mousearea` ein, eine Stelle, die einen anderen Bildschirm zeigt, solange die Maus darin ist: Zieh sie, ändere ihre Größe an der Ecke, und halte Shift darüber, um diesen Bildschirm erscheinen zu sehen.
- **Eigene Tasten:** **Einstellungen → Tasten** zeigt, was jede Taste tut; ein Klick ändert sie.
- **Transformationen:** Bewegungen, Schritt für Schritt, an einem deiner Bilder ausprobiert, auch die, die nur einmal oder nur beim Daraufzeigen laufen. **Normal**, **On show** und **On hide** werden getrennt abgespielt und bearbeitet, und ein Klick fügt hinzu, was fehlt.
- **Audio:** Hör dir jeden Klang an und sieh ihn als Welle. Behalte, schneide heraus, schalte stumm oder blende einen Teil; mach ihn lauter oder leiser, schneller oder langsamer, lass ihn ohne Sprung im Kreis laufen, setze einen anderen Klang ein oder lege einen darüber. Speichert als `.ogg` oder `.wav`.
- **Video:** Spiele jedes Video Bild für Bild ab. Behalte einen Teil, schneide die Ränder ab, drehe es, ändere Größe, Tempo und Ton, blende es, oder speichere einen Moment als Bild. Speichert als `.webm`.
- **Sprachen:** der Ordner `tl` deiner Novel als Liste: links deine Zeile, rechts die Übersetzung und was noch fehlt.
- **Dein Roman in Zahlen:** Wörter, Lesezeit, Auswahlen und Enden, wer wie viel spricht, und die Dateien, die kein Skript nennt (im Menü des Projekts).
- **In allen Skripten suchen** (Strg + Umschalt + F): Jede Stelle steht in einer Liste, bevor sich etwas ändert, und **Alle ersetzen** ist mit **Rückgängig** ein einziger Schritt zurück. Es kann nur in dem suchen, was gelesen wird, und lässt deine Übersetzungen unberührt. Stellen ohne Häkchen bleiben, wie sie sind.
- **Der Dialog als Datei:** die Zeilen von allen oder von einer Figur, als Text oder als Tabelle (`.csv`), für Sprecher oder zum Durchlesen (im Menü des Projekts). Eine korrigierte Tabelle kann zurück in die Skripte: Vorher wird jede geänderte Zeile gezeigt.
- **Stimmen prüfen:** welche Zeilen eine Stimmdatei haben, welche nicht und welche Dateien fehlen, Figur für Figur (im Menü des Projekts).
- **Erstellen:** was ins fertige Spiel kommt: `build.classify`, `build.archive` und `build.documentation` als Listen, die du änderst und ordnest. Bei jeder Datei zeigt es, wohin sie geht und welche Regel das entschieden hat. Das Spiel macht dann der eigene Launcher von Ren'Py.
- **Deine Ren'Py-Version:** Die App liest die Version aus dem Projekt oder aus deinem Ren'Py-Ordner und markiert samt Zeile, was diese Version noch nicht kann. Zum Beispiel funktioniert `while` in der Geschichte, aber nie in einem `screen`, und Ren'Py 7 läuft mit Python 2.7.
- **Wenn Ren'Py einen Fehler meldet:** Die App liest Ren'Pys eigene `traceback.txt` und `errors.txt`, sagt in einfachen Worten, was schiefging, und öffnet die Zeile. Wenn du den Assistenten benutzt, fragt ihn ein Klick nach dem Fehler.
- **▶ Starten** startet die Novel mit deinem Ren'Py, **Ab hier starten** startet sie bei der Zeile, in der du bist, und die eigene Prüfung von Ren'Py (lint) lässt sich aus der Liste der Probleme aufrufen.
- **Neue Projekte** aus der Vorlage der App, aus deinem eigenen Vorlagenordner, von GitHub (tippe `name/project` oder suche) oder aus einer `.zip`, die du hast. Programme in einer Vorlage (`.exe`, `.bat` und Ähnliches) werden weggelassen.
- **Die Dokumentation von Ren'Py** neben deiner Geschichte, durchsuchbar: aus deinem Ren'Py-Ordner oder einmal von renpy.org gelesen, wenn du die Schaltfläche drückst.
- **Sorgsam mit deinen Dateien:** Nur die Zeilen, die du änderst, werden geschrieben; Kommentare, leere Zeilen und Zeilenenden bleiben. Änderungen werden etwa eine Sekunde später gespeichert, **Rückgängig** geht Schritt für Schritt über alle Dateien zurück, und von jedem geänderten Skript, Klang und Video wird pro Tag eine frühere Kopie aufbewahrt. Hat ein anderes Programm eine Datei geändert, die auch du geändert hast, fragt die App nach. Die Bilder in `game/gui` werden bei jeder Änderung aufbewahrt; **Frühere Kopien** holt eines oder alle zurück.
- **Mehrere Novels zugleich:** **+** oder Strg + T öffnet einen weiteren Tab im selben Fenster, jeder mit eigener Novel, eigenem Rückgängig und eigener Vorschau.
- **Speichern, wie du willst:** ein Knopf **Speichern**, und **Einstellungen → Speichern** dafür, wann von selbst gespeichert wird: kurz nach jeder Änderung, alle paar Minuten oder nie. Ungespeicherter Text und die Liste der offenen Novels bleiben im Ordner `Settings` der App auf diesem PC; nach einem Absturz oder Stromausfall bietet sie **Wiederherstellen** oder **Neu beginnen** an.
- **Version deiner Novel:** kennzeichnet eine Beta, eine Alpha oder eine Demo (`1.0.1d`) und kann selbst hochzählen (aus).
- **✨ Assistent (optional, aus):** beantwortet Fragen zu deinem Skript und schlägt Änderungen vor. Jede Änderung wird zuerst gezeigt und vom eigenen Skriptleser der App geprüft; nichts kommt hinein, bevor du **Einfügen** drückst. Wer antwortet, wählst du: **Claude** (eigener Schlüssel, `api.anthropic.com`), **OpenRouter** (eigener Schlüssel, `openrouter.ai`; kostenlose Modelle werden von Anbietern betrieben, die behalten können, was du sendest, und die Karte sagt das), **Anderer Dienst** (jede OpenAI-kompatible Adresse samt Schlüssel, die du eintippst) oder **Auf diesem PC** (Ollama unter `127.0.0.1:11434`: nichts verlässt deinen Computer).
- **KI bleibt außer Sicht, bis du sie willst.** Einstellungen → **KI-Funktionen anzeigen** ist anfangs aus: Bis du es einschaltest, wird nie etwas an eine KI gesendet.
- **Sicherung (optional, aus):** Kopien der Einstellungen dieser App an den Orten, die du wählst: ein Ordner (OneDrive-, Google-Drive- und Dropbox-Ordner gehen auch), ein USB-Stick oder WebDAV / Nextcloud (eine Adresse, die du eintippst). Deine Schlüssel kommen nur in eine Kopie, wenn du sie mit einem Passwort sperrst (AES-256-GCM). Deine Novels sind nicht darin: Bewahre davon eigene Kopien auf.
- **Einstellungen → Protokolle:** Die App führt nur auf diesem Computer eine kurze Liste ihrer eigenen Fehler (`Settings\logs\errors.txt`, höchstens 512 KB); nichts wird gesendet.
- **Dein Aussehen:** helles, dunkles und AMOLED-Design, Textgröße, Bewegung, Infobereich-Optionen und *Mit Windows starten*, alles aus.
- **App-Sperre (optional, aus):** eine PIN, ein Muster oder ein Passwort, bevor die App sich öffnet, oder Windows Hello oder ein Passkey. Sie verbirgt, was in der App ist; deine Dateien verschlüsselt sie nicht. Die PIN selbst wird nie gespeichert, nur ein langsam berechneter Fingerabdruck davon.

**Alles ist anfangs aus.** Jeder Schalter in den Einstellungen ist beim ersten Öffnen aus, und die App geht nicht online, bevor du etwas drückst. Das Design folgt der Hell-/Dunkel-Einstellung deines Geräts, bis du eines wählst.

## Herunterladen und starten

### Windows 10 / 11 (64-Bit)
1. Lade **`aGoldenNovelMaker.exe`** aus dem [neuesten Release](https://github.com/SirGoldenTaco/agoldennovelmaker-public/releases/latest) herunter.
2. Starte sie. Nichts zu installieren.
3. Die Datei ist nicht codesigniert (das kostet jedes Jahr Geld), daher sagt Windows vielleicht *„Der Computer wurde durch Windows geschützt“*: Klicke auf **Weitere Informationen → Trotzdem ausführen**. Um sicherzugehen, dass die Datei wirklich aus diesem Code gebaut ist, siehe [Selbst überprüfen](#checking-it-yourself).

Die .exe läuft aus jedem Ordner, in den du sie legst, und du kannst sie jederzeit verschieben.

## Wo die App Dinge aufbewahrt

- **Deine Novels** bleiben, wo sie sind. Neue kommen nach `Documents\Ren'Py projects` oder in einen Ordner, den du wählst.
- **Die eigenen Sachen der App** liegen in einem Ordner deines Windows-Kontos, `C:\Users\<you>\aGolden\aGoldenNovelMaker`:
  - `Settings`: ihre Einstellungen, die zuletzt geöffneten Projekte, deine KI-Schlüssel, falls du welche hinzufügst, ihre Fehlerliste, die Dokumentation von Ren'Py, falls du sie von renpy.org lesen ließt, und was beim Schließen noch nicht gespeichert war.
  - `Files`: die früheren Kopien deiner Skripte, Klänge und Videos (eine pro Tag) und der Bilder in `game/gui` (bei jeder Änderung), dein eigener Vorlagenordner und die letzte Prüfung von Ren'Py.
  - `bin`: ein kleines Hilfsprogramm, falls die App es braucht (vor jedem Start gegen seine SHA-256 geprüft).
- **Schlüssel (deine KI-Schlüssel) werden verschlüsselt aufbewahrt**, mit dem Schutz von Windows für dein Konto (DPAPI).

## Was die App auf deinem PC anfasst

| | |
|---|---|
| **Liest** | Das Projekt, das du öffnest, den Ren'Py-Ordner, den du hinzufügst (seine Version, seine Dokumentation und seine Befehlsliste), und Dateien, die du hereinholst. Wenn du die Schaltfläche drückst, um einen Ren'Py-Ordner hinzuzufügen, sucht sie nach Ordnern mit „renpy“ im Namen neben deinem Projekt, in Dokumente, Downloads, Desktop und deinem eigenen Ordner sowie ganz oben auf deinen Laufwerken und in einigen üblichen Ordnern dort (etwa Games und Program Files). |
| **Schreibt** | Skripte, die du änderst, Klänge, Videos und Bilder, die du speicherst, und Dateien, die du hereinholst, im offenen Projekt; die Dialogdatei, wo du es willst; neue Projekte; ihren eigenen Ordner oben. |
| **Löscht** | Dateien, die du aus einem Projekt entfernst, kommen nach einer Frage in den Papierkorb. |
| **Startet** | Dein eigenes Ren'Py, wenn du **▶ Starten** drückst, um Ren'Pys Prüfung bittest, ein neues Projekt erstellst (Ren'Py macht seine Menüs) oder seinen Launcher öffnest. Eine Novel ist ein Programm: Starte nur Projekte und Vorlagen von Leuten, denen du vertraust. |
| **Notizen von aGoldenHub** | Während die App läuft, sucht sie etwa zweimal pro Sekunde nach zwei kleinen Notizdateien in ihrem eigenen Ordner `Settings`: `quit.txt`, hinterlassen von [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public), bevor er die App aktualisiert, deinstalliert oder schließt, oder von einer zweiten Kopie dieser App, wenn du deren **Zwangsschließen** wählst, und `raise.txt`, hinterlassen von aGoldenHub, wenn du dort auf die App klickst, während sie schon offen ist. Die App löscht die Notiz und liest nichts daraus. Nichts geht online. |
| **Startmenü-Eintrag** | Windows bekommt einen für die App, wenn sie zum ersten Mal eine Meldung zeigt. Bei jedem Start prüft die App, ob dieser Eintrag (und eine an die Taskleiste angeheftete Kopie) die `.exe` öffnet, die Sie behalten, damit Symbol und Eintrag auch nach einem Update funktionieren. Sonst wird im Startmenü nichts angefasst. |
| **Änderungen an Windows** | Nur wenn du *Mit Windows starten* einschaltest: ein Eintrag in der Autostartliste deines Benutzers, der beim Ausschalten entfernt wird. |
| **Administratorrechte** | Nicht nötig. Die einzige Ausnahme ist **Zwangsschließen**, siehe unten. |

## Was die App über das Internet sendet

**Von selbst:** nichts. Die eingebaute Rechtschreibprüfung ist aus, also wird auch kein Wörterbuch heruntergeladen.

Alles andere passiert nur, wenn du die Funktion benutzt:

- **Update-Prüfungen:** `github.com`, wenn du *Auf Updates prüfen* drückst, oder bei jedem Öffnen, wenn du *Beim Öffnen nach Updates suchen* einschaltest (aus). Die App installiert nie von selbst, außer du schaltest *Sofort installieren, wenn ich auf Updates prüfen drücke* ein (aus).
- **Vorlagen von GitHub:** Die Wörter, nach denen du suchst, oder das Projekt, das du nennst, gehen an `api.github.com`; das Projekt wird dann von GitHub heruntergeladen.
- **Die Dokumentation von Ren'Py, wenn du die Schaltfläche drückst, um sie online zu lesen:** Ihre Seiten werden von `www.renpy.org` gelesen und aufbewahrt. Die Suche darin geschieht auf deinem PC.
- **✨ Assistent, wenn du ihn benutzt:** Deine Frage, das offene Skript, eine Liste dessen, was in deiner Novel ist, und die passenden Teile der Ren'Py-Dokumentation gehen an die KI, die du gewählt hast: `api.anthropic.com` (Claude), `openrouter.ai` (OpenRouter), die Adresse, die du eingetippt hast (Anderer Dienst), oder nirgends außerhalb dieses Computers (Auf diesem PC, `127.0.0.1:11434`). **Testen** und **Aktualisieren** fragen diesen Dienst nach seiner Modellliste.
- **Sicherung nach WebDAV / Nextcloud (nur wenn du diesen Ort hinzufügst):** Die Kopie der Einstellungen geht an die Adresse, die du eingetippt hast, mit dem Benutzernamen und App-Passwort, die du angegeben hast.
- **Die aGoldenHub-Karte und -Leiste** (Einstellungen → aGoldenHub; die Leiste ist anfangs aus) zeigen andere öffentliche aGolden-Apps. Es sind einfache Links: Nichts wird geladen oder gesendet, bevor du einen anklickst.

Das ist die vollständige Liste der Adressen im Code, zusammen mit denen, die du selbst eintippst. Deine Novel wird nie hochgeladen, außer dem offenen Skript an die KI, die du gewählt hast, wenn du den Assistenten fragst. Es gibt kein Konto, keine Werbung, keine Analyse und keinen Protokollserver.

## Pop-ups und Befehlsfenster

Fragen und Meldungen sind eigene Pop-ups der App; nur die Auswahl einer Datei oder eines Ordners nutzt das Fenster von Windows. **Herauslösen** öffnet ein zusätzliches Fenster für die Vorschau; es schließt sich mit der App. Ein Befehlsfenster erscheint nur, während ein Update installiert wird (die Eingabeaufforderung von Windows wartet, bis die App geschlossen ist, setzt die neue Version ein, öffnet sie wieder und schließt sich selbst), und bei **App zurücksetzen** / **Deinstallieren** im Gefahrenbereich.

**Zwangsschließen** (angeboten, wenn du eine zweite Kopie öffnest, während schon eine offen ist): Läuft die offene Kopie als Administrator und Windows weigert sich, sie zu schließen, sagt ein Pop-up das und fragt zuerst. Erst nach **Ja** startet die App einmal Windows PowerShell, um Windows um Administratorrechte zu bitten (Windows zeigt seine eigene Frage) und diese Kopie zu schließen; sonst wird nichts ausgeführt.

<a id="checking-it-yourself"></a>

## Selbst überprüfen

- **Der Code:** Alles, was die App ausführt, liegt in diesem Repo (`desktop/` und `web/`).
- **Von GitHub gebaut:** Jedes Release wird von GitHub Actions aus diesem Code erstellt ([`.github/workflows/build.yml`](.github/workflows/build.yml)), auf GitHubs eigenen Rechnern; nichts wird von Hand hochgeladen. Jedes Release nennt den Commit und verlinkt den genauen Build.
- **Signierte Bescheinigungen:** GitHub signiert einen Nachweis darüber, welcher Build welche Datei erzeugt hat. Mit der [GitHub CLI](https://cli.github.com):
  ```
  gh attestation verify aGoldenNovelMaker.exe -R SirGoldenTaco/agoldennovelmaker-public
  ```
- **SHA-256 und VirusTotal:** Jedes Release führt die SHA-256 der Datei auf und verlinkt ihren VirusTotal-Scan (etwa 70 Antiviren-Engines).
- **Selbst bauen:** Forke das Repo und starte den Workflow *Build apps*, oder auf deinem PC (Node.js 22):
  ```
  cd desktop
  xcopy /E /I ..\web web
  npm install
  npm run dist
  ```

## Entfernen

> ⚠️ **App zurücksetzen** und **Deinstallieren** lassen sich nicht rückgängig machen: Sie löschen die Einstellungen der App und deine KI-Schlüssel. **Deine Novels werden nie angefasst.**

**Aus der App:** Einstellungen → **Gefahrenbereich** (dunkelrot, zugeklappt, bis du ihn öffnest). Drücke eine Schaltfläche 3 Mal, dann fragt die App
noch einmal und zeigt genau, was verschwindet und was bleibt; nichts passiert, wenn du nicht Ja sagst.

- **App zurücksetzen** leert ihren Ordner `Settings` und öffnet sie wieder.
- **Deinstallieren** entfernt ihre Ordner `Settings` und `bin`, ihre Verknüpfungen und den Start mit Windows und sagt dir dann, wo die .exe liegt.
  Die früheren Kopien deiner Skripte, Bilder, Klänge und Videos und dein Vorlagenordner bleiben, außer du hakst **Auch meine gespeicherten Dateien löschen** an (anfangs nicht angehakt).

**Von Hand:** Schließe die App (auch im Infobereich), lösche `aGoldenNovelMaker.exe`, wo immer du sie hingelegt hast, und dann `C:\Users\<you>\aGolden\aGoldenNovelMaker`.
Falls du *Mit Windows starten* eingeschaltet hast, schalte es zuerst aus.

## Hinweise

- Noch eine junge App. Behalte eine Kopie deines Projekts (oder nutze Git), bevor du sie an einer Novel ausprobierst, die dir wichtig ist.
- Szenen und Bildschirme werden von dieser App gezeichnet, nah an Ren'Py, aber nicht von Ren'Py selbst: **▶ Starten** zeigt das Echte. Bildschirme, die Python-Code erst beim Laufen der Novel aufbaut, können nicht gezeichnet werden; sie bleiben Code.
- Videos, die nur Ren'Py abspielen kann (etwa `.avi` und `.mpg`), werden aufgelistet, können hier aber weder gezeigt noch geändert werden.
- Es gibt noch keine Version für Linux, Mac oder das Handy.
- Der eingebaute Code-Editor ist [CodeMirror 5](https://codemirror.net/5/) (MIT-Lizenz, siehe `web/vendor/codemirror-LICENSE.txt`). [Tuesday JS](https://kirill-live.itch.io/tuesday-js) von Kirill Live hat gezeigt, wie gut ein Geschichtenbaum ist; nichts von seinem Code ist hier drin.
- Ein Hobbyprojekt, bereitgestellt wie es ist, ohne Gewährleistung.
- Einen Fehler gefunden? [Eröffne ein Issue](../../issues/new/choose) (lass persönliche Angaben weg). Ein Sicherheitsproblem? Siehe [SECURITY.md](.github/SECURITY.md). In der App: **Einstellungen → Idee vorschlagen oder Fehler melden** (öffnet diese Seite; die App selbst sendet nichts).

## Was sich geändert hat

Siehe [CHANGELOG.md](CHANGELOG.md). Jedes Release führt außerdem die Dateien auf, die sich seit dem vorherigen geändert haben.

## Lizenz

[MIT](LICENSE).

## Über

Ein Visual-Novel-Editor für Ren'Py unter Windows: Geschichtenbaum, Blöcke und Code, Szenen, Figuren, Bildschirme, Transformationen, Klänge, Videos, Build-Regeln und Übersetzungen. Er bearbeitet deine eigenen .rpy-Skripte. Kein Konto, kein Tracking.
