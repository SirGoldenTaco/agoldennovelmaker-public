<!-- source-sha256: b613fac279102fba26424d733a41e602d8ba98536c1cc7b49c874dec8f527d97 -->
> Deze pagina is automatisch vertaald en kan fouten bevatten. De Engelse pagina is de referentie: [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenNovelMaker" width="100%"></p>

# aGoldenNovelMaker

Maakt visual novels met [Ren'Py](https://www.renpy.org), op Windows: het verhaal als boom, als blokken of als code, met de scène ernaast. Je novel blijft een gewoon Ren'Py-project: platte `.rpy`-bestanden die ook Ren'Py en elke editor openen.

Gratis en open source. De downloads worden door GitHub gebouwd uit de code in deze repository, en dat kun je zelf controleren (zie [Zelf controleren](#checking-it-yourself)).

Het is niet gemaakt door het Ren'Py-team, en Ren'Py zit er niet in: je hebt Ren'Py zelf nodig (gratis, van [renpy.org](https://www.renpy.org)) om je novel te starten en te bouwen.

## Talen

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 talen: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 en 繁體中文. Alle behalve Engels zijn met een AI (Claude) vertaald en daarna
met een script gecontroleerd, niet door moedertaalsprekers: sommige regels lezen misschien wat stijf. Verbeteringen zijn welkom (open een issue).

De app opent in de taal van je apparaat als hij die heeft, anders in het Engels. **Instellingen → Taal** verandert dat op elk
moment. Alle tekst zit in de app zelf (`web/lang/`): niets wordt online vertaald en niets wordt gedownload. De eigen namen,
regels en bestanden van je novel worden nooit vertaald.

## Speciale dank

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): menselijk brein, testen en ideeën
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): menselijk brein, testen en ideeën
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): het idee voor deze app, de naam en de lijst van wat hij moest kunnen
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): menselijk brein, testen en ideeën

## Voorbeeld

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/novelmaker-tree-dark.png"><img src="docs/screenshots/novelmaker-tree-dark.png" width="420" alt="Het verhaal als boom"></a><br><b>Het verhaal als boom</b></td><td align="center" valign="top"><a href="docs/screenshots/novelmaker-blocks-dark.png"><img src="docs/screenshots/novelmaker-blocks-dark.png" width="420" alt="Hetzelfde verhaal als blokken"></a><br><b>Hetzelfde verhaal als blokken</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/novelmaker-screens-dark.png"><img src="docs/screenshots/novelmaker-screens-dark.png" width="420" alt="Schermen"></a><br><b>Schermen</b></td><td align="center" valign="top"><a href="docs/screenshots/novelmaker-characters-light.png"><img src="docs/screenshots/novelmaker-characters-light.png" width="420" alt="Personages (licht thema)"></a><br><b>Personages (licht thema)</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/novelmaker-transforms-dark.png"><img src="docs/screenshots/novelmaker-transforms-dark.png" width="420" alt="Transformaties"></a><br><b>Transformaties</b></td><td align="center" valign="top"><a href="docs/screenshots/novelmaker-languages-dark.png"><img src="docs/screenshots/novelmaker-languages-dark.png" width="420" alt="Talen van de novel"></a><br><b>Talen van de novel</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/novelmaker-audio-dark.png"><img src="docs/screenshots/novelmaker-audio-dark.png" width="420" alt="Audio"></a><br><b>Audio</b></td><td align="center" valign="top"><a href="docs/screenshots/novelmaker-video-dark.png"><img src="docs/screenshots/novelmaker-video-dark.png" width="420" alt="Video"></a><br><b>Video</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/novelmaker-build-dark.png"><img src="docs/screenshots/novelmaker-build-dark.png" width="420" alt="Bouwen"></a><br><b>Bouwen</b></td><td align="center" valign="top"><a href="docs/screenshots/novelmaker-code-dark.png"><img src="docs/screenshots/novelmaker-code-dark.png" width="420" alt="Code, met kleurkiezer"></a><br><b>Code, met kleurkiezer</b></td></tr>
</table>

<sub>De schermafbeeldingen zijn de app zelf met een verzonnen novel, "Harbour Lights".</sub>

## Eerste start

De eerste keer dat je hem opent (en één keer na een update) loopt een korte **Start instellen** alle instellingen door, één scherm tegelijk. Er verandert niets tenzij je het wijzigt; **Start instellen overslaan** laat alles zoals het is.

Open daarna een project dat je al hebt (de map waarin een map `game` zit), maak een nieuw, of druk op **Voorbeeldnovel proberen** om eerst rond te kijken in een kort verzonnen verhaal. Om je novel te starten, en om de app precies te laten weten wat jouw versie kan, voeg je je Ren'Py-map toe: **Instellingen → Ren'Py**. Daar staan de mappen die hij op je pc vindt, hoe de map ook heet (`renpy-8.3.3-sdk`, …), of je kiest zelf `renpy.exe`.

## Wat hij doet

- **Het verhaal, op drie manieren:** **Boom** (een afbeeldingskaart voor elke regel, takken voor elke keuze; Shift + muiswiel zoomt, slepen met de middelste knop verschuift hem overal heen, **Passend** toont de hele breedte), **Blokken** (één gekleurd blok per regel, met lijsten om uit te kiezen) en **Code** (kleuren, een vierkantje in zijn kleur voor elke kleurcode met een kleurkiezer erachter, inklappen, zoeken en vervangen, suggesties met Ctrl + Space). Het is hetzelfde bestand: een wijziging in de ene weergave zie je in de andere. Bestanden openen in tabbladen, en **Alle bestanden als kaart** toont hoe de scripts naar elkaar leiden. De codeweergave stelt elke naam uit de documentatie van Ren'Py voor die past waar je bent, met wat er tussen de haakjes hoort.
- **De scène ernaast:** wat de lezer bij die regel ziet, in het tekstvak, de lettertypen en de keuzeknoppen van je eigen game, met de tinten (`matrixcolor`), vervaging en shaders ervan. Verander wie er spreekt en wat die zegt, voeg personages toe of verwijder ze, en stel voor elk in hoe ze binnenkomen, waar ze staan en hoe ze weggaan. **Los venster** opent de scène in een eigen venster op de echte grootte van de game, en die volgt mee terwijl je schrijft. Zijafbeeldingen, tekstballonnen, het klik-om-door-te-gaan-teken, tekstshaders en het vak van `renpy.input` zie je ook.
- **Personages:** iedereen die met `Character()` is gemaakt: naam, kleur, hun afbeeldingen en waar ze spreken.
- **Afbeeldingen:** elke afbeelding en animatie (`image`), afgespeeld zoals ze bewegen. Gelaagde afbeeldingen (`layeredimage`) tonen hun looks, klaar om te proberen.
- **Waarden:** elke `define`, `default` en `persistent`, en waar die wordt gebruikt.
- **Schermen:** `screen`-menu's, getekend met het uiterlijk van je eigen game: de lettertypen, groottes en kleuren van `gui.rpy`, en de afbeeldingen voor knoppen en kaders uit de map `gui`. Sleep een onderdeel, wijzig de instellingen ervan of voeg er een toe. **Tonen als** probeert elke `if` van het scherm, en **Los venster** werkt ook hier. Met de pijltoetsen verplaats je een onderdeel in kleine stapjes. **▶** speelt de bewegingen van de onderdelen af, zodat je ziet waar elk uitkomt. De afbeelding zoomt en versleept net als de boom. Een versleept onderdeel klikt vast op het midden, de randen en de andere onderdelen, en één klik lijnt het uit. Ctrl + klik kiest meerdere onderdelen, om ze samen te verplaatsen, uit te lijnen en te verdelen. Klik op een deel om de kleuren, het lettertype en de grootte uit `gui.rpy` te zien die het gebruikt, en verander ze meteen daar. **Stijlen** toont de `style`-waarden achter een onderdeel, ook die van één regel zoals `style window is default`; je kunt ze wijzigen of nieuwe toevoegen. Houd Shift ingedrukt en wijs een knop aan om zijn plaatje, kleuren, tooltip en beweging onder de muis te zien. **Schermafbeelding**, of F12, slaat het beeld dat je hier of in het verhaal ziet op als PNG in de echte grootte van het spel, in een map die je zelf kiest. **Onderdeel toevoegen  → Muisgebied** zet een `mousearea` neer, een plek die een ander scherm toont zolang de muis erin is: sleep het, verander de grootte aan de hoek, en houd Shift ingedrukt erboven om dat scherm te zien verschijnen.
- **Je eigen toetsen:** **Instellingen → Toetsen** toont wat elke toets doet; klik erop om die te wijzigen.
- **Transformaties:** bewegingen, stap voor stap, uitgeprobeerd op een afbeelding van jou, ook de bewegingen die maar één keer lopen of alleen wanneer je ze aanwijst. **Normaal**, **On show** en **On hide** worden apart afgespeeld en bewerkt, en één klik voegt toe wat ontbreekt.
- **Audio:** hoor elk geluid en zie het als golf. Behoud een deel, knip het eruit, maak het stil of laat het vervagen; maak het harder of zachter, sneller of langzamer, laat het zonder sprong rondlopen, zet er een ander geluid in of leg er een overheen. Slaat op als `.ogg` of `.wav`.
- **Video:** speel elke video beeld voor beeld af. Behoud een deel, snijd de randen af, draai hem, verander het formaat, de snelheid en het geluid, laat hem vervagen, of bewaar één moment als afbeelding. Slaat op als `.webm`.
- **Talen:** de map `tl` van je novel als lijst: links jouw regel, rechts de vertaling, en wat er nog ontbreekt.
- **Je roman in cijfers:** woorden, leestijd, keuzes en eindes, wie hoeveel spreekt, en de bestanden die geen script noemt (in het menu van het project).
- **Zoeken in alle scripts** (Ctrl + Shift + F): elke plek staat in een lijst voordat er iets verandert, en **Alles vervangen** is met **Ongedaan maken** één stap terug. Het kan alleen zoeken in wat gelezen wordt en laat je vertalingen met rust. Plekken die je uitvinkt blijven zoals ze zijn.
- **De dialoog als bestand:** de regels van iedereen of van één personage, als tekst of als tabel (`.csv`), voor stemacteurs of om het na te lezen (in het menu van het project). Een verbeterde tabel kan terug in de scripts: eerst zie je elke gewijzigde regel.
- **Stemmen nakijken:** welke regels een stembestand hebben, welke niet en welke bestanden ontbreken, per personage (in het menu van het project).
- **Bouwen:** wat er in de afgewerkte game komt: `build.classify`, `build.archive` en `build.documentation` als lijsten die je wijzigt en op volgorde zet. Bij elk bestand zie je waar het heen gaat en welke regel dat heeft bepaald. Daarna maakt de eigen launcher van Ren'Py de game.
- **Jouw versie van Ren'Py:** hij leest de versie uit het project of uit je Ren'Py-map en markeert, met de regel, wat die versie nog niet kan. `while` werkt bijvoorbeeld in het verhaal maar nooit binnen een `screen`, en Ren'Py 7 draait Python 2.7.
- **Als Ren'Py een fout meldt:** de app leest Ren'Py's eigen `traceback.txt` en `errors.txt`, zegt in gewone woorden wat er misging en opent de regel. Gebruik je de assistent, dan vraagt één druk hem naar de fout.
- **▶ Starten** start de novel met jouw Ren'Py, **Vanaf hier starten** start hem bij de regel waar je bent, en de eigen controle van Ren'Py (lint) kun je vanuit de lijst met problemen vragen.
- **Nieuwe projecten** uit het eigen sjabloon van de app, uit je eigen sjabloonmap, van GitHub (typ `name/project`, of zoek) of uit een `.zip` die je hebt. Programma's in een sjabloon (`.exe`, `.bat` en dergelijke) worden weggelaten.
- **De documentatie van Ren'Py** naast je verhaal, doorzoekbaar: uit je Ren'Py-map, of één keer van renpy.org gelezen wanneer je op de knop drukt.
- **Voorzichtig met je bestanden:** alleen de regels die je wijzigt worden geschreven; opmerkingen, lege regels en regeleinden blijven. Wijzigingen worden ongeveer een seconde later opgeslagen, **Ongedaan maken** gaat stap voor stap terug over alle bestanden, en van elk gewijzigd script, geluid en video wordt per dag één eerdere kopie bewaard. Als een ander programma een bestand heeft gewijzigd dat jij ook hebt gewijzigd, vraagt de app het. De afbeeldingen in `game/gui` worden bewaard telkens als er een verandert; **Eerdere kopieën** zet er een of allemaal terug.
- **Meerdere novels tegelijk:** **+** of Ctrl + T opent nog een tabblad in hetzelfde venster, elk met een eigen novel, ongedaan maken en voorbeeld.
- **Opslaan zoals jij wilt:** een knop **Opslaan**, en **Instellingen → Opslaan** voor wanneer er vanzelf wordt opgeslagen: even na elke wijziging, om de zoveel minuten of nooit. Niet-opgeslagen tekst en de lijst van open novels blijven in de map `Settings` van de app op deze pc; na een crash of stroomstoring biedt hij **Herstellen** of **Opnieuw beginnen** aan.
- **Versie van je novel:** markeert een bèta, een alfa of een demo (`1.0.1d`), en kan zelf optellen (uit).
- **✨ Assistent (optioneel, uit):** beantwoordt vragen over je script en stelt wijzigingen voor. Elke wijziging wordt eerst getoond en door de eigen scriptlezer van de app gecontroleerd; er gaat niets in voordat je op **Invoegen** drukt. Wie antwoordt kies jij: **Claude** (je eigen sleutel, `api.anthropic.com`), **OpenRouter** (je eigen sleutel, `openrouter.ai`; gratis modellen worden gedraaid door aanbieders die kunnen bewaren wat je stuurt, en de kaart zegt dat), **Andere dienst** (elk OpenAI-compatibel adres en sleutel die je typt) of **Op deze pc** (Ollama op `127.0.0.1:11434`: niets verlaat je computer).
- **AI blijft uit beeld tot je het wilt.** Instellingen → **AI-functies tonen** staat eerst uit: tot je het aanzet, wordt er nooit iets naar een AI gestuurd.
- **Back-up (optioneel, uit):** kopieën van de instellingen van deze app op de plekken die je kiest: een map (mappen van OneDrive, Google Drive en Dropbox werken ook), een USB-stick, of WebDAV / Nextcloud (een adres dat je typt). Je sleutels gaan alleen mee in een kopie als je die met een wachtwoord vergrendelt (AES-256-GCM). Je novels zitten er niet in: bewaar daar zelf kopieën van.
- **Instellingen → Logboeken:** de app houdt alleen op deze computer een korte lijst van zijn eigen fouten bij (`Settings\logs\errors.txt`, hoogstens 512 KB); er wordt niets verzonden.
- **Jouw uiterlijk:** lichte, donkere en AMOLED-thema's, tekstgrootte, beweging, opties voor het systeemvak en *Start met Windows*, allemaal uit.
- **App-vergrendeling (optioneel, uit):** een pincode, een patroon of een wachtwoord voordat de app opent, of Windows Hello of een passkey. Het verbergt wat in de app staat; je bestanden worden niet versleuteld. De pincode zelf wordt nooit bewaard, alleen een traag te berekenen vingerafdruk ervan.

**Alles staat eerst uit.** Elke schakelaar in Instellingen staat uit de eerste keer dat je de app opent, en de app gaat niet online tot je ergens op drukt. Het thema volgt de licht/donker-instelling van je apparaat tot je er een kiest.

## Downloaden en starten

### Windows 10 / 11 (64-bits)
1. Download **`aGoldenNovelMaker.exe`** uit de [nieuwste release](https://github.com/SirGoldenTaco/agoldennovelmaker-public/releases/latest).
2. Start het. Niets te installeren.
3. Het bestand is niet ondertekend met een codecertificaat (dat kost elk jaar geld), dus Windows kan zeggen *"Uw pc is door Windows beschermd"*: klik op **Meer info → Toch uitvoeren**. Om zeker te weten dat het bestand echt uit deze code is gebouwd, zie [Zelf controleren](#checking-it-yourself).

De .exe draait vanuit elke map waarin je hem zet, en je kunt hem op elk moment verplaatsen.

## Waar hij dingen bewaart

- **Je novels** blijven waar ze zijn. Nieuwe komen in `Documents\Ren'Py projects`, of in een map die je kiest.
- **De eigen spullen van de app** staan in één map van je Windows-account, `C:\Users\<you>\aGolden\aGoldenNovelMaker`:
  - `Settings`: zijn instellingen, de projecten die je onlangs hebt geopend, je AI-sleutels als je die toevoegt, zijn foutenlijst, de documentatie van Ren'Py als je die van renpy.org hebt laten lezen, en wat nog niet was opgeslagen toen hij sloot.
  - `Files`: de eerdere kopieën van je scripts, geluiden en video's (één per dag) en van de afbeeldingen in `game/gui` (telkens als er een verandert), je eigen sjabloonmap en de laatste controle van Ren'Py.
  - `bin`: een klein hulpprogramma als de app het nodig heeft (vóór elke start gecontroleerd tegen zijn SHA-256).
- **Sleutels (je AI-sleutels) worden versleuteld bewaard** met de eigen beveiliging van Windows voor je account (DPAPI).

## Wat hij op je pc aanraakt

| | |
|---|---|
| **Leest** | Het project dat je opent, de Ren'Py-map die je toevoegt (de versie, de documentatie en de lijst met opdrachten), en bestanden die je binnenhaalt. Wanneer je op de knop drukt om een Ren'Py-map toe te voegen, zoekt hij naar mappen met "renpy" in de naam naast je project, in Documents, Downloads, Desktop en je eigen map, en bovenaan je schijven en in een paar gebruikelijke mappen daar (zoals Games en Program Files). |
| **Schrijft** | Scripts die je wijzigt, geluiden, video's en afbeeldingen die je opslaat, en bestanden die je binnenhaalt, binnen het geopende project; het dialoogbestand, waar jij kiest; nieuwe projecten; zijn eigen map hierboven. |
| **Verwijdert** | Bestanden die je uit een project verwijdert, gaan na een vraag naar de Prullenbak. |
| **Start** | Je eigen Ren'Py, wanneer je op **▶ Starten** drukt, om de controle van Ren'Py vraagt, een nieuw project maakt (Ren'Py maakt de menu's ervan) of de launcher opent. Een novel is een programma: start alleen projecten en sjablonen van mensen die je vertrouwt. |
| **Briefjes van aGoldenHub** | Terwijl de app draait, kijkt hij ongeveer twee keer per seconde naar twee kleine briefbestanden in zijn eigen map `Settings`: `quit.txt`, achtergelaten door [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) voordat die de app bijwerkt, verwijdert of sluit, of door een tweede kopie van deze app wanneer je daarin **Geforceerd sluiten** kiest, en `raise.txt`, achtergelaten door aGoldenHub wanneer je daar op de app klikt terwijl die al open is. De app verwijdert het briefje en leest er niets uit. Niets gaat online. |
| **Item in het menu Start** | Windows krijgt er een voor de app zodra die voor het eerst een melding toont. Bij elke start controleert de app of dit item (en een kopie die aan de taakbalk is vastgemaakt) de `.exe` opent die u bewaart, zodat het pictogram en het item ook na een update blijven werken. Verder wordt niets in het menu Start aangeraakt. |
| **Wijzigingen aan Windows** | Alleen als je *Start met Windows* aanzet: één item in de opstartlijst van je gebruiker, verwijderd wanneer je het uitzet. |
| **Beheerdersrechten** | Niet nodig. De enige uitzondering is **Geforceerd sluiten**, hieronder. |

## Wat hij over het internet verstuurt

**Uit zichzelf:** niets. De ingebouwde spellingcontrole staat uit, dus er wordt ook geen woordenboek gedownload.

Al het andere gebeurt alleen wanneer je de functie gebruikt:

- **Controleren op updates:** `github.com`, wanneer je op *Controleer op updates* drukt, of elke keer dat de app opent als je *Controleer op updates bij het openen van de app* aanzet (uit). Hij installeert nooit uit zichzelf, tenzij je *Direct installeren wanneer ik op Controleer op updates druk* aanzet (uit).
- **Sjablonen van GitHub:** de woorden waarnaar je zoekt, of het project dat je noemt, gaan naar `api.github.com`; het project wordt dan van GitHub gedownload.
- **De documentatie van Ren'Py, als je op de knop drukt om die online te lezen:** de pagina's worden van `www.renpy.org` gelezen en bewaard. Het doorzoeken gebeurt op je pc.
- **✨ Assistent, wanneer je die gebruikt:** je vraag, het geopende script, een lijst van wat er in je novel zit en de passende delen van de documentatie van Ren'Py gaan naar de AI die je hebt gekozen: `api.anthropic.com` (Claude), `openrouter.ai` (OpenRouter), het adres dat je hebt getypt (Andere dienst), of nergens buiten deze computer (Op deze pc, `127.0.0.1:11434`). **Testen** en **Vernieuwen** vragen die dienst om zijn lijst met modellen.
- **Back-up naar WebDAV / Nextcloud (alleen als je die plek toevoegt):** de kopie van de instellingen gaat naar het adres dat je hebt getypt, met de gebruikersnaam en het app-wachtwoord die je hebt opgegeven.
- **De aGoldenHub-kaart en -balk** (Instellingen → aGoldenHub; de balk staat eerst uit) tonen andere openbare aGolden-apps. Het zijn gewone links: er wordt niets geladen of verzonden tot je er op een klikt.

Dat is de volledige lijst met adressen in de code, samen met die je zelf typt. Je novel wordt nooit geüpload, behalve het geopende script naar de AI die je hebt gekozen wanneer je de assistent iets vraagt. Er is geen account, er zijn geen advertenties, geen analyses en geen logserver.

## Pop-ups en opdrachtvensters

Vragen en meldingen zijn eigen pop-ups van de app; alleen het kiezen van een bestand of map gebruikt het venster van Windows zelf. **Los venster** opent één extra venster voor het voorbeeld; dat sluit samen met de app. Een opdrachtvenster verschijnt alleen terwijl een update wordt geïnstalleerd (de opdrachtprompt van Windows wacht tot de app sluit, zet de nieuwe versie op zijn plek, opent hem weer en sluit zichzelf), en bij **App terugzetten** / **Verwijderen** in het Gevaarlijk gebied.

**Geforceerd sluiten** (aangeboden wanneer je een tweede kopie opent terwijl er al een open is): als de geopende kopie als beheerder draait en Windows weigert hem te sluiten, zegt een pop-up dat en vraagt eerst. Alleen na **Ja** start de app één keer Windows PowerShell om Windows om beheerdersrechten te vragen (Windows toont zijn eigen vraag) en die kopie te sluiten; verder wordt er niets uitgevoerd.

<a id="checking-it-yourself"></a>

## Zelf controleren

- **De code:** alles wat de app uitvoert staat in deze repo (`desktop/` en `web/`).
- **Gebouwd door GitHub:** elke release wordt door GitHub Actions uit deze code gemaakt ([`.github/workflows/build.yml`](.github/workflows/build.yml)), op de eigen machines van GitHub; niets wordt met de hand geüpload. Elke release noemt de commit en linkt naar de precieze build.
- **Ondertekende attestaties:** GitHub ondertekent een verslag van welke build elk bestand heeft gemaakt. Met de [GitHub CLI](https://cli.github.com):
  ```
  gh attestation verify aGoldenNovelMaker.exe -R SirGoldenTaco/agoldennovelmaker-public
  ```
- **SHA-256 en VirusTotal:** elke release vermeldt de SHA-256 van het bestand en linkt naar de VirusTotal-scan (ongeveer 70 antivirus-engines).
- **Zelf bouwen:** fork de repo en start de workflow *Build apps*, of op je pc (Node.js 22):
  ```
  cd desktop
  xcopy /E /I ..\web web
  npm install
  npm run dist
  ```

## Verwijderen

> ⚠️ **App terugzetten** en **Verwijderen** kunnen niet ongedaan worden gemaakt: ze wissen de instellingen van de app en je AI-sleutels. **Je novels worden nooit aangeraakt.**

**Vanuit de app:** Instellingen → **Gevaarlijk gebied** (donkerrood, ingeklapt tot je het opent). Druk 3 keer op een knop, dan vraagt de app
het nog een keer en toont precies wat er weggaat en wat blijft; er gebeurt niets tenzij je Ja zegt.

- **App terugzetten** maakt zijn map `Settings` leeg en opent hem weer.
- **Verwijderen** verwijdert zijn `Settings` en `bin`, zijn snelkoppelingen en het starten met Windows, en zegt je dan waar de .exe staat.
  De eerdere kopieën van je scripts, afbeeldingen, geluiden en video's en je sjabloonmap blijven, tenzij je **Ook mijn opgeslagen bestanden verwijderen** aanvinkt (eerst niet aangevinkt).

**Met de hand:** sluit de app (ook vanuit het systeemvak), verwijder `aGoldenNovelMaker.exe` waar je hem ook hebt gezet, en daarna `C:\Users\<you>\aGolden\aGoldenNovelMaker`.
Als je *Start met Windows* hebt aangezet, zet dat dan eerst uit.

## Opmerkingen

- Nog een jonge app. Bewaar een kopie van je project (of gebruik Git) voordat je hem probeert op een novel die je dierbaar is.
- Scènes en schermen worden door deze app getekend, dicht bij Ren'Py maar niet door Ren'Py zelf: **▶ Starten** toont het echte. Schermen die Python-code pas opbouwt terwijl de novel draait, kunnen niet worden getekend; ze blijven code.
- Video's die alleen Ren'Py kan afspelen (zoals `.avi` en `.mpg`) staan in de lijst, maar kunnen hier niet worden getoond of gewijzigd.
- Er is nog geen versie voor Linux, Mac of telefoon.
- De ingebouwde code-editor is [CodeMirror 5](https://codemirror.net/5/) (MIT-licentie, zie `web/vendor/codemirror-LICENSE.txt`). [Tuesday JS](https://kirill-live.itch.io/tuesday-js) van Kirill Live liet zien hoe goed een verhaalboom is; niets van zijn code zit hierin.
- Een hobbyproject, aangeboden zoals het is, zonder garantie.
- Een fout gevonden? [Open een issue](../../issues/new/choose) (laat persoonlijke gegevens erbuiten). Een beveiligingsprobleem? Zie [SECURITY.md](.github/SECURITY.md). In de app: **Instellingen → Idee voorstellen of bug melden** (opent deze pagina; de app zelf verstuurt niets).

## Wat er veranderd is

Zie [CHANGELOG.md](CHANGELOG.md). Elke release noemt ook de bestanden die sinds de vorige zijn gewijzigd.

## Licentie

[MIT](LICENSE).

## Over

Een maker van visual novels voor Ren'Py op Windows: verhaalboom, blokken en code, scènes, personages, schermen, transformaties, geluiden, video's, bouwregels en vertalingen. Hij bewerkt je eigen .rpy-scripts. Geen account, geen tracking.
