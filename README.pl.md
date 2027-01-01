<!-- source-sha256: b613fac279102fba26424d733a41e602d8ba98536c1cc7b49c874dec8f527d97 -->
> Ta strona została przetłumaczona maszynowo i może zawierać błędy. Wersją odniesienia jest strona po angielsku: [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenNovelMaker" width="100%"></p>

# aGoldenNovelMaker

Tworzy visual novel w [Ren'Py](https://www.renpy.org) na Windows: historia jako drzewo, jako bloki lub jako kod, z widokiem sceny obok. Twoja nowela pozostaje zwykłym projektem Ren'Py: zwykłe pliki `.rpy`, które otwiera też Ren'Py i każdy edytor.

Darmowy i z otwartym kodem. Pliki do pobrania są budowane przez GitHub z kodu w tym repozytorium i możesz to sam sprawdzić (zobacz [Sprawdź to samodzielnie](#checking-it-yourself)).

Nie stworzył go zespół Ren'Py, a Ren'Py nie jest w nim zawarty: aby uruchamiać i budować nowelę, potrzebujesz samego Ren'Py (darmowy, z [renpy.org](https://www.renpy.org)).

## Języki

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 języków: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 i 繁體中文. Wszystkie poza angielskim przetłumaczyła sztuczna inteligencja (Claude), a potem
sprawdził je skrypt, nie rodzimi użytkownicy języka: niektóre wiersze mogą brzmieć trochę sztywno. Poprawki mile widziane (otwórz zgłoszenie).

Aplikacja otwiera się w języku twojego urządzenia, jeśli go ma, w przeciwnym razie po angielsku. **Ustawienia → Język** zmienia go w każdej
chwili. Wszystkie teksty są w samej aplikacji (`web/lang/`): nic nie jest tłumaczone przez internet i nic nie jest pobierane. Własne
imiona, wiersze i pliki twojej noweli nigdy nie są tłumaczone.

## Specjalne podziękowania

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): ludzki mózg, testy i pomysły
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): ludzki mózg, testy i pomysły
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): pomysł na tę aplikację, jej nazwa i lista tego, co musiała umieć
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): ludzki mózg, testy i pomysły

## Podgląd

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/novelmaker-tree-dark.png"><img src="docs/screenshots/novelmaker-tree-dark.png" width="420" alt="Historia jako drzewo"></a><br><b>Historia jako drzewo</b></td><td align="center" valign="top"><a href="docs/screenshots/novelmaker-blocks-dark.png"><img src="docs/screenshots/novelmaker-blocks-dark.png" width="420" alt="Ta sama historia jako bloki"></a><br><b>Ta sama historia jako bloki</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/novelmaker-screens-dark.png"><img src="docs/screenshots/novelmaker-screens-dark.png" width="420" alt="Ekrany"></a><br><b>Ekrany</b></td><td align="center" valign="top"><a href="docs/screenshots/novelmaker-characters-light.png"><img src="docs/screenshots/novelmaker-characters-light.png" width="420" alt="Postacie (jasny motyw)"></a><br><b>Postacie (jasny motyw)</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/novelmaker-transforms-dark.png"><img src="docs/screenshots/novelmaker-transforms-dark.png" width="420" alt="Transformacje"></a><br><b>Transformacje</b></td><td align="center" valign="top"><a href="docs/screenshots/novelmaker-languages-dark.png"><img src="docs/screenshots/novelmaker-languages-dark.png" width="420" alt="Języki noweli"></a><br><b>Języki noweli</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/novelmaker-audio-dark.png"><img src="docs/screenshots/novelmaker-audio-dark.png" width="420" alt="Dźwięk"></a><br><b>Dźwięk</b></td><td align="center" valign="top"><a href="docs/screenshots/novelmaker-video-dark.png"><img src="docs/screenshots/novelmaker-video-dark.png" width="420" alt="Wideo"></a><br><b>Wideo</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/novelmaker-build-dark.png"><img src="docs/screenshots/novelmaker-build-dark.png" width="420" alt="Budowanie"></a><br><b>Budowanie</b></td><td align="center" valign="top"><a href="docs/screenshots/novelmaker-code-dark.png"><img src="docs/screenshots/novelmaker-code-dark.png" width="420" alt="Kod, z wyborem koloru"></a><br><b>Kod, z wyborem koloru</b></td></tr>
</table>

<sub>Zrzuty ekranu pokazują samą aplikację z wymyśloną nowelą „Harbour Lights”.</sub>

## Pierwsze uruchomienie

Przy pierwszym otwarciu (i raz po aktualizacji) krótkie **Uruchom początkową konfigurację** przechodzi przez każde ustawienie, ekran po ekranie. Nic się nie zmieni, dopóki tego nie zrobisz; **Pomiń początkową konfigurację** zostawia wszystko bez zmian.

Potem otwórz projekt, który już masz (folder, w którym jest folder `game`), utwórz nowy albo naciśnij **Wypróbuj przykładową nowelę**, aby najpierw rozejrzeć się po krótkiej zmyślonej historii. Aby uruchamiać nowelę i aby aplikacja wiedziała dokładnie, co potrafi twoja wersja, dodaj swój folder Ren'Py: **Ustawienia → Ren'Py**. Aplikacja pokazuje tam foldery, które znajdzie na twoim komputerze, jakkolwiek się nazywają (`renpy-8.3.3-sdk`, …), albo sam wybierasz `renpy.exe`.

## Co potrafi

- **Historia na trzy sposoby:** **Drzewo** (karta z obrazem dla każdego wiersza, gałęzie dla każdego wyboru; Shift + rolka myszy powiększa, przeciąganie środkowym przyciskiem przesuwa je dowolnie, **Dopasuj** pokazuje całą szerokość), **Bloki** (jeden kolorowy blok na wiersz, z listami do wyboru) i **Kod** (kolory, przed każdym kodem koloru kwadrat w tym kolorze, a po kliknięciu wybór koloru, zwijanie, szukanie i zamiana, podpowiedzi przez Ctrl + Space). To ten sam plik: zmiana w jednym widoku pojawia się w pozostałych. Pliki otwierają się w kartach, a **Wszystkie pliki jako mapa** pokazuje, jak skrypty prowadzą do siebie nawzajem. Widok kodu podpowiada każdą nazwę z dokumentacji Ren'Py pasującą do miejsca, w którym jesteś, razem z tym, co wpisuje się w nawiasach.
- **Scena obok:** to, co czytelnik widzi przy tym wierszu, z polem tekstowym, czcionkami i przyciskami wyboru twojej gry, z jej zabarwieniem (`matrixcolor`), rozmyciem i shaderami. Zmień, kto mówi i co mówi, dodawaj lub usuwaj postacie i ustaw dla każdej, jak wchodzi, gdzie stoi i jak wychodzi. **Osobne okno** otwiera scenę we własnym oknie w prawdziwym rozmiarze gry, a ono nadąża za tym, co piszesz. Widać też obrazy boczne, dymki, znak „kliknij, aby kontynuować”, shadery tekstu i pole `renpy.input`.
- **Postacie:** wszyscy utworzeni przez `Character()`: imię, kolor, ich obrazy i miejsca, w których mówią.
- **Obrazy:** każdy obraz i animacja (`image`), odtwarzane tak, jak się ruszają. Obrazy warstwowe (`layeredimage`) pokazują swoje wyglądy, gotowe do wypróbowania.
- **Wartości:** każde `define`, `default` i `persistent` oraz miejsce, gdzie jest używane.
- **Ekrany:** menu `screen` rysowane w wyglądzie twojej gry: czcionki, rozmiary i kolory z `gui.rpy` oraz obrazy przycisków i ramek z jej folderu `gui`. Przeciągnij część, zmień jej ustawienia albo dodaj nową. **Pokaż jako** sprawdza każdy `if` ekranu, a **Osobne okno** działa też tutaj. Strzałki przesuwają część małymi krokami. **▶** odtwarza ruchy jego części, więc widać, gdzie każda się zatrzyma. Obraz powiększa się i przesuwa tak jak drzewo. Przeciągana część przyciąga się do środka, krawędzi i innych części, a jedno kliknięcie ją wyrównuje. Ctrl + kliknięcie wybiera kilka części, aby je razem przesuwać, wyrównywać i rozmieszczać. Kliknij część, aby zobaczyć używane przez nią kolory, czcionkę i rozmiar z `gui.rpy`, i zmień je od razu tam. **Style** pokazuje wartości `style` stojące za częścią, także jednowierszowe, jak `style window is default`; możesz je zmienić lub dodać nowe. Przytrzymaj Shift i wskaż przycisk, aby zobaczyć jego obraz, kolory, podpowiedź i ruch pod myszą. **Zrzut** albo F12 zapisuje obraz widoczny tutaj lub w historii jako PNG w prawdziwym rozmiarze gry, w wybranym folderze. **Dodaj część  → Obszar myszy** wstawia `mousearea`, miejsce, które pokazuje inny ekran, gdy mysz jest w środku: przeciągnij je, zmień rozmiar za róg i przytrzymaj nad nim Shift, aby zobaczyć, jak ten ekran się pojawia.
- **Własne klawisze:** **Ustawienia → Klawisze** pokazuje, co robi każdy klawisz; kliknij, aby go zmienić.
- **Transformacje:** ruchy, krok po kroku, wypróbowane na twoim obrazie, także te, które odtwarzają się tylko raz lub tylko po wskazaniu. **Zwykłe**, **On show** i **On hide** odtwarza się i edytuje osobno, a jedno kliknięcie dodaje brakującą część.
- **Dźwięk:** posłuchaj każdego dźwięku i zobacz go jako falę. Zostaw, wytnij, wycisz lub ściemnij fragment; zrób go głośniejszym albo cichszym, szybszym albo wolniejszym, zapętl go bez przeskoku, wstaw w niego inny dźwięk lub nałóż inny na wierzch. Zapisuje jako `.ogg` lub `.wav`.
- **Wideo:** odtwarzaj każde wideo klatka po klatce. Zostaw fragment, obetnij brzegi, obróć je, zmień rozmiar, prędkość i dźwięk, dodaj zanikanie albo zapisz jedną chwilę jako obraz. Zapisuje jako `.webm`.
- **Języki:** folder `tl` twojej noweli jako lista: twój wiersz po lewej, tłumaczenie po prawej i to, czego jeszcze brakuje.
- **Twoja powieść w liczbach:** słowa, czas czytania, wybory i zakończenia, kto ile mówi oraz pliki, których nie wymienia żaden skrypt (w menu projektu).
- **Szukaj we wszystkich skryptach** (Ctrl + Shift + F): każde miejsce jest na liście, zanim cokolwiek się zmieni, a **Zamień wszystko** cofa się jednym krokiem przez **Cofnij**. Może szukać tylko w tym, co się czyta, i nie rusza tłumaczeń. Odznaczone miejsca zostają bez zmian.
- **Dialogi jako plik:** kwestie wszystkich lub jednej postaci, jako tekst lub tabela (`.csv`), dla aktorów głosowych albo do przeczytania (w menu projektu). Poprawiona tabela może wrócić do skryptów: najpierw widać każdą zmienioną kwestię.
- **Sprawdzanie głosów:** które kwestie mają plik głosu, które nie i których plików brakuje, postać po postaci (w menu projektu).
- **Budowanie:** co trafia do gotowej gry: `build.classify`, `build.archive` i `build.documentation` jako listy, które zmieniasz i układasz w kolejności. Dla każdego pliku widać, dokąd trafia i która reguła o tym zdecydowała. Grę tworzy potem własny launcher Ren'Py.
- **Twoja wersja Ren'Py:** aplikacja odczytuje wersję z projektu lub z twojego folderu Ren'Py i zaznacza, wraz z wierszem, czego ta wersja jeszcze nie potrafi. Na przykład `while` działa w historii, ale nigdy wewnątrz `screen`, a Ren'Py 7 działa na Python 2.7.
- **Gdy Ren'Py zgłasza błąd:** aplikacja czyta własne pliki Ren'Py `traceback.txt` i `errors.txt`, mówi prostymi słowami, co poszło nie tak, i otwiera wiersz. Jeśli używasz asystenta, jedno naciśnięcie pyta go o błąd.
- **▶ Uruchom** uruchamia nowelę w twoim Ren'Py, **Uruchom od tego miejsca** uruchamia ją od wiersza, w którym jesteś, a własne sprawdzanie Ren'Py (lint) można wywołać z listy problemów.
- **Nowe projekty** z szablonu aplikacji, z twojego folderu szablonów, z GitHub (wpisz `name/project` albo wyszukaj) lub z pliku `.zip`, który masz. Programy w szablonie (`.exe`, `.bat` i podobne) są pomijane.
- **Dokumentacja Ren'Py** obok twojej historii, z wyszukiwaniem: z twojego folderu Ren'Py albo jednorazowo wczytana z renpy.org po naciśnięciu przycisku.
- **Ostrożnie z twoimi plikami:** zapisywane są tylko wiersze, które zmieniasz; komentarze, puste wiersze i końce wierszy zostają. Zmiany są zapisywane mniej więcej po sekundzie, **Cofnij** wraca krok po kroku przez wszystkie pliki, a z każdego zmienionego skryptu, dźwięku i wideo przechowywana jest jedna wcześniejsza kopia na każdy dzień. Jeśli inny program zmienił plik, który ty też zmieniłeś, aplikacja pyta. Obrazy z `game/gui` są przechowywane przy każdej zmianie; **Wcześniejsze kopie** przywraca jeden albo wszystkie.
- **Kilka nowel naraz:** **+** lub Ctrl + T otwiera kolejną kartę w tym samym oknie, każda z własną nowelą, cofaniem i podglądem.
- **Zapisywanie po twojemu:** przycisk **Zapisz** oraz **Ustawienia → Zapisywanie**, gdzie wybierasz, kiedy aplikacja zapisuje sama: chwilę po każdej zmianie, co kilka minut albo nigdy. Niezapisany tekst i lista otwartych nowel są trzymane w folderze `Settings` aplikacji na tym komputerze; po awarii lub zaniku prądu proponuje **Przywróć** albo **Zacznij od nowa**.
- **Wersja twojej noweli:** oznacza betę, alfę lub demo (`1.0.1d`) i może sama liczyć w górę (wyłączone).
- **✨ Asystent (opcjonalny, wyłączony):** odpowiada na pytania o twój skrypt i proponuje zmiany. Każda zmiana jest najpierw pokazywana i sprawdzana przez własny czytnik skryptów aplikacji; nic nie trafia do skryptu, dopóki nie naciśniesz **Wstaw**. Kto odpowiada, wybierasz ty: **Claude** (własny klucz, `api.anthropic.com`), **OpenRouter** (własny klucz, `openrouter.ai`; darmowe modele prowadzą dostawcy, którzy mogą przechowywać to, co wysyłasz, i karta o tym mówi), **Inna usługa** (dowolny adres i klucz zgodny z OpenAI, który wpiszesz) lub **Na tym komputerze** (Ollama pod `127.0.0.1:11434`: nic nie opuszcza twojego komputera).
- **AI nie pokazuje się, dopóki tego nie chcesz.** Ustawienia → **Pokazuj funkcje AI** jest na początku wyłączone: dopóki tego nie włączysz, nic nigdy nie jest wysyłane do AI.
- **Kopia zapasowa (opcjonalna, wyłączona):** kopie ustawień tej aplikacji w miejscach, które wybierzesz: folder (foldery OneDrive, Google Drive i Dropbox też działają), pamięć USB albo WebDAV / Nextcloud (adres, który wpiszesz). Twoje klucze trafiają do kopii tylko wtedy, gdy zabezpieczysz ją hasłem (AES-256-GCM). Twoich nowel w niej nie ma: rób ich własne kopie.
- **Ustawienia → Dzienniki:** aplikacja prowadzi krótką listę własnych błędów tylko na tym komputerze (`Settings\logs\errors.txt`, najwyżej 512 KB); nic nie jest wysyłane.
- **Twój wygląd:** motywy jasny, ciemny i AMOLED, rozmiar tekstu, ruch, opcje zasobnika i *Uruchom z Windowsem*, wszystko wyłączone.
- **Blokada aplikacji (opcjonalna, wyłączona):** PIN, wzór lub hasło przed otwarciem aplikacji albo Windows Hello lub klucz dostępu. Ukrywa to, co jest w aplikacji; nie szyfruje twoich plików. Sam PIN nigdy nie jest zapisywany, tylko jego wolno liczony odcisk.

**Wszystko jest na początku wyłączone.** Każdy przełącznik w Ustawieniach jest wyłączony przy pierwszym otwarciu, a aplikacja nie łączy się z internetem, dopóki czegoś nie naciśniesz. Motyw podąża za jasnym / ciemnym ustawieniem urządzenia, dopóki nie wybierzesz własnego.

## Pobieranie i uruchamianie

### Windows 10 / 11 (64-bitowy)
1. Pobierz **`aGoldenNovelMaker.exe`** z [najnowszego wydania](https://github.com/SirGoldenTaco/agoldennovelmaker-public/releases/latest).
2. Uruchom go. Nie trzeba nic instalować.
3. Plik nie ma podpisu kodu (to kosztuje co roku), więc Windows może napisać *„System Windows ochronił ten komputer”*: kliknij **Więcej informacji → Uruchom mimo to**. Aby upewnić się, że plik naprawdę powstał z tego kodu, zobacz [Sprawdź to samodzielnie](#checking-it-yourself).

Plik .exe działa z każdego folderu, w którym go umieścisz, i możesz go w każdej chwili przenieść.

## Gdzie trzyma rzeczy

- **Twoje nowele** zostają tam, gdzie są. Nowe trafiają do `Documents\Ren'Py projects` lub do folderu, który wybierzesz.
- **Własne rzeczy aplikacji** są w jednym folderze twojego konta Windows, `C:\Users\<you>\aGolden\aGoldenNovelMaker`:
  - `Settings`: jej ustawienia, ostatnio otwierane projekty, twoje klucze AI, jeśli je dodasz, lista błędów, dokumentacja Ren'Py, jeśli kazałeś ją wczytać z renpy.org, oraz to, co nie było jeszcze zapisane przy zamknięciu.
  - `Files`: wcześniejsze kopie twoich skryptów, dźwięków i wideo (jedna dziennie) i obrazów z `game/gui` (przy każdej zmianie), twój folder szablonów i ostatnie sprawdzenie Ren'Py.
  - `bin`: mały program pomocniczy, jeśli aplikacja go potrzebuje (sprawdzany względem jego SHA-256 przed każdym uruchomieniem).
- **Klucze (twoje klucze AI) są przechowywane w postaci zaszyfrowanej** przez własną ochronę Windows dla twojego konta (DPAPI).

## Czego dotyka na twoim komputerze

| | |
|---|---|
| **Czyta** | Projekt, który otwierasz, folder Ren'Py, który dodajesz (jego wersję, dokumentację i listę poleceń), oraz pliki, które wczytujesz. Gdy naciśniesz przycisk dodawania folderu Ren'Py, aplikacja szuka folderów z "renpy" w nazwie obok twojego projektu, w Documents, Downloads, Desktop i twoim własnym folderze oraz na najwyższym poziomie twoich dysków i w kilku typowych folderach na nich (takich jak Games i Program Files). |
| **Zapisuje** | Skrypty, które zmieniasz, dźwięki, wideo i obrazy, które zapisujesz, oraz pliki, które wczytujesz, w otwartym projekcie; plik z dialogami tam, gdzie wskażesz; nowe projekty; swój własny folder wymieniony wyżej. |
| **Usuwa** | Pliki, które usuwasz z projektu, trafiają po pytaniu do Kosza. |
| **Uruchamia** | Twój własny Ren'Py, gdy naciśniesz **▶ Uruchom**, poprosisz o sprawdzenie Ren'Py, tworzysz nowy projekt (Ren'Py tworzy jego menu) lub otwierasz jego launcher. Nowela to program: uruchamiaj tylko projekty i szablony od osób, którym ufasz. |
| **Notatki od aGoldenHub** | Gdy aplikacja działa, mniej więcej dwa razy na sekundę szuka dwóch małych plików z notatkami w swoim folderze `Settings`: `quit.txt`, zostawianego przez [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) przed aktualizacją, odinstalowaniem lub zamknięciem aplikacji albo przez drugą kopię tej aplikacji, gdy wybierzesz w niej **Wymuś zamknięcie**, oraz `raise.txt`, zostawianego przez aGoldenHub, gdy klikniesz tam aplikację, która jest już otwarta. Aplikacja usuwa notatkę i nic z niej nie czyta. Nic nie trafia do internetu. |
| **Wpis w menu Start** | Windows otrzymuje wpis dla aplikacji, gdy po raz pierwszy pokaże ona powiadomienie. Przy każdym uruchomieniu aplikacja sprawdza, czy ten wpis (i kopia przypięta do paska zadań) otwiera zachowany przez Ciebie plik `.exe`, aby ikona i wpis działały także po aktualizacji. Nic innego w menu Start nie jest zmieniane. |
| **Zmiany w Windows** | Tylko jeśli włączysz *Uruchom z Windowsem*: jeden wpis na liście autostartu twojego użytkownika, usuwany po wyłączeniu. |
| **Uprawnienia administratora** | Niepotrzebne. Jedynym wyjątkiem jest **Wymuś zamknięcie**, opisane niżej. |

## Co wysyła przez internet

**Sama z siebie:** nic. Wbudowane sprawdzanie pisowni jest wyłączone, więc żaden słownik też nie jest pobierany.

Cała reszta dzieje się tylko wtedy, gdy używasz danej funkcji:

- **Sprawdzanie aktualizacji:** `github.com`, gdy naciśniesz *Sprawdź dostępność aktualizacji*, lub przy każdym otwarciu, jeśli włączysz *Sprawdzaj dostępność aktualizacji przy uruchomieniu aplikacji* (wyłączone). Nigdy nie instaluje sama, chyba że włączysz *Zainstaluj od razu po naciśnięciu Sprawdź dostępność aktualizacji* (wyłączone).
- **Szablony z GitHub:** słowa, których szukasz, lub projekt, który podajesz, trafiają do `api.github.com`; projekt jest potem pobierany z GitHub.
- **Dokumentacja Ren'Py, jeśli naciśniesz przycisk, by czytać ją z sieci:** jej strony są wczytywane z `www.renpy.org` i przechowywane. Wyszukiwanie w nich odbywa się na twoim komputerze.
- **✨ Asystent, gdy go używasz:** twoje pytanie, otwarty skrypt, lista tego, co jest w twojej noweli, i pasujące części dokumentacji Ren'Py trafiają do wybranej przez ciebie AI: `api.anthropic.com` (Claude), `openrouter.ai` (OpenRouter), pod wpisany przez ciebie adres (Inna usługa) albo nigdzie poza ten komputer (Na tym komputerze, `127.0.0.1:11434`). **Testuj** i **Odśwież** pytają tę usługę o listę jej modeli.
- **Kopia zapasowa na WebDAV / Nextcloud (tylko jeśli dodasz to miejsce):** kopia ustawień trafia pod wpisany przez ciebie adres, z podaną nazwą użytkownika i hasłem aplikacji.
- **Karta i pasek aGoldenHub** (Ustawienia → aGoldenHub; pasek jest na początku wyłączony) pokazują inne publiczne aplikacje aGolden. To zwykłe linki: nic nie jest wczytywane ani wysyłane, dopóki któregoś nie klikniesz.

To pełna lista adresów w kodzie, razem z tymi, które sam wpisujesz. Twoja nowela nigdy nie jest wysyłana, poza otwartym skryptem do wybranej przez ciebie AI, gdy pytasz asystenta. Nie ma konta, reklam, analityki ani serwera dzienników.

## Okienka i okna poleceń

Pytania i komunikaty to własne okienka aplikacji; tylko wybieranie pliku lub folderu korzysta z okna samego Windows. **Osobne okno** otwiera jedno dodatkowe okno z podglądem; zamyka się ono razem z aplikacją. Okno poleceń pojawia się tylko podczas instalowania aktualizacji (wiersz polecenia Windows czeka, aż aplikacja się zamknie, podstawia nową wersję, otwiera ją ponownie i sam się zamyka) oraz przy **Zresetuj aplikację** / **Odinstaluj** w Strefie zagrożenia.

**Wymuś zamknięcie** (proponowane, gdy otwierasz drugą kopię, a jedna jest już otwarta): jeśli otwarta kopia działa jako administrator i Windows odmawia jej zamknięcia, informuje o tym okienko i najpierw pyta. Dopiero po **Tak** aplikacja uruchamia raz Windows PowerShell, aby poprosić Windows o uprawnienia administratora (Windows pokazuje własne pytanie) i zamknąć tę kopię; nic innego nie jest uruchamiane.

<a id="checking-it-yourself"></a>

## Sprawdź to samodzielnie

- **Kod:** wszystko, co aplikacja uruchamia, jest w tym repozytorium (`desktop/` i `web/`).
- **Budowane przez GitHub:** każde wydanie tworzy GitHub Actions z tego kodu ([`.github/workflows/build.yml`](.github/workflows/build.yml)), na maszynach GitHub; nic nie jest przesyłane ręcznie. Każde wydanie podaje commit i prowadzi do dokładnej kompilacji.
- **Podpisane poświadczenia:** GitHub podpisuje zapis o tym, która kompilacja utworzyła każdy plik. Przy użyciu [GitHub CLI](https://cli.github.com):
  ```
  gh attestation verify aGoldenNovelMaker.exe -R SirGoldenTaco/agoldennovelmaker-public
  ```
- **SHA-256 i VirusTotal:** każde wydanie podaje SHA-256 pliku i link do jego skanu w VirusTotal (około 70 silników antywirusowych).
- **Zbuduj samodzielnie:** zrób fork repozytorium i uruchom workflow *Build apps* albo na swoim komputerze (Node.js 22):
  ```
  cd desktop
  xcopy /E /I ..\web web
  npm install
  npm run dist
  ```

## Usuwanie

> ⚠️ **Zresetuj aplikację** i **Odinstaluj** nie da się cofnąć: usuwają ustawienia aplikacji i twoje klucze AI. **Twoje nowele nigdy nie są ruszane.**

**Z aplikacji:** Ustawienia → **Strefa zagrożenia** (ciemnoczerwona, zwinięta, dopóki jej nie otworzysz). Naciśnij przycisk 3 razy, a aplikacja
zapyta jeszcze raz i pokaże dokładnie, co znika, a co zostaje; nic się nie dzieje, dopóki nie wybierzesz Tak.

- **Zresetuj aplikację** opróżnia jej folder `Settings` i otwiera ją ponownie.
- **Odinstaluj** usuwa jej `Settings` i `bin`, skróty i uruchamianie z Windows, a potem mówi ci, gdzie jest plik .exe.
  Wcześniejsze kopie twoich skryptów, obrazów, dźwięków i wideo oraz twój folder szablonów zostają, chyba że zaznaczysz **Usuń też moje zapisane pliki** (na początku niezaznaczone).

**Ręcznie:** zamknij aplikację (także w zasobniku), usuń `aGoldenNovelMaker.exe` stamtąd, gdzie go umieściłeś, a potem `C:\Users\<you>\aGolden\aGoldenNovelMaker`.
Jeśli włączyłeś *Uruchom z Windowsem*, najpierw to wyłącz.

## Uwagi

- To wciąż młoda aplikacja. Zachowaj kopię projektu (lub użyj Git), zanim wypróbujesz ją na noweli, na której ci zależy.
- Sceny i ekrany rysuje ta aplikacja, podobnie do Ren'Py, ale nie sam Ren'Py: **▶ Uruchom** pokazuje prawdziwy wygląd. Ekranów, które kod Python buduje dopiero w trakcie działania noweli, nie da się narysować; zostają kodem.
- Wideo, które potrafi odtworzyć tylko Ren'Py (takie jak `.avi` i `.mpg`), jest na liście, ale nie można go tu pokazać ani zmienić.
- Nie ma jeszcze wersji dla Linux, Mac ani na telefon.
- Edytor kodu w środku to [CodeMirror 5](https://codemirror.net/5/) (licencja MIT, zobacz `web/vendor/codemirror-LICENSE.txt`). [Tuesday JS](https://kirill-live.itch.io/tuesday-js) autorstwa Kirill Live pokazał, jak dobre jest drzewo historii; nie ma tu nic z jego kodu.
- Projekt hobbystyczny, udostępniany w obecnej postaci, bez gwarancji.
- Znalazłeś błąd? [Otwórz zgłoszenie](../../issues/new/choose) (nie podawaj w nim danych osobowych). Problem z bezpieczeństwem? Zobacz [SECURITY.md](.github/SECURITY.md). W aplikacji: **Ustawienia → Zaproponuj pomysł lub zgłoś błąd** (otwiera tę stronę; sama aplikacja niczego nie wysyła).

## Co się zmieniło

Zobacz [CHANGELOG.md](CHANGELOG.md). Każde wydanie wymienia też pliki zmienione od poprzedniego.

## Licencja

[MIT](LICENSE).

## O programie

Program do tworzenia visual novel dla Ren'Py na Windows: drzewo historii, bloki i kod, sceny, postacie, ekrany, transformacje, dźwięki, wideo, reguły budowania i tłumaczenia. Edytuje twoje własne skrypty .rpy. Bez konta, bez śledzenia.
