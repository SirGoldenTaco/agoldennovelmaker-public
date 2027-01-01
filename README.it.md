<!-- source-sha256: b613fac279102fba26424d733a41e602d8ba98536c1cc7b49c874dec8f527d97 -->
> Questa pagina è stata tradotta automaticamente e può contenere errori. La pagina in inglese è il riferimento: [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenNovelMaker" width="100%"></p>

# aGoldenNovelMaker

Crea visual novel con [Ren'Py](https://www.renpy.org), su Windows: la storia come albero, a blocchi o come codice, con la scena accanto. Il tuo romanzo resta un normale progetto Ren'Py: semplici file `.rpy` che aprono anche Ren'Py e qualsiasi editor.

Gratuito e open source. I file da scaricare sono compilati da GitHub a partire dal codice di questo repository, e puoi verificarlo tu stesso (vedi [Verificarlo da te](#checking-it-yourself)).

Non è fatta dal team di Ren'Py, e Ren'Py non è incluso: ti serve Ren'Py stesso (gratuito, da [renpy.org](https://www.renpy.org)) per avviare e compilare il tuo romanzo.

## Lingue

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 lingue: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 e 繁體中文. Tutte tranne l'inglese sono state tradotte con un'AI (Claude) e poi
controllate con uno script, non da madrelingua: qualche riga può suonare un po' rigida. Le correzioni sono benvenute (apri una segnalazione).

L'app si apre nella lingua del tuo dispositivo quando ce l'ha, altrimenti in inglese. **Impostazioni → Lingua** la cambia in qualsiasi
momento. Tutti i testi sono nell'app stessa (`web/lang/`): niente viene tradotto online e niente viene scaricato. I nomi,
le battute e i file del tuo romanzo non vengono mai tradotti.

## Ringraziamenti speciali

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): cervello umano, test e idee
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): cervello umano, test e idee
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): l'idea di questa app, il suo nome e l'elenco di ciò che doveva fare
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): cervello umano, test e idee

## Anteprima

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/novelmaker-tree-dark.png"><img src="docs/screenshots/novelmaker-tree-dark.png" width="420" alt="La storia come albero"></a><br><b>La storia come albero</b></td><td align="center" valign="top"><a href="docs/screenshots/novelmaker-blocks-dark.png"><img src="docs/screenshots/novelmaker-blocks-dark.png" width="420" alt="La stessa storia a blocchi"></a><br><b>La stessa storia a blocchi</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/novelmaker-screens-dark.png"><img src="docs/screenshots/novelmaker-screens-dark.png" width="420" alt="Schermate"></a><br><b>Schermate</b></td><td align="center" valign="top"><a href="docs/screenshots/novelmaker-characters-light.png"><img src="docs/screenshots/novelmaker-characters-light.png" width="420" alt="Personaggi (tema chiaro)"></a><br><b>Personaggi (tema chiaro)</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/novelmaker-transforms-dark.png"><img src="docs/screenshots/novelmaker-transforms-dark.png" width="420" alt="Trasformazioni"></a><br><b>Trasformazioni</b></td><td align="center" valign="top"><a href="docs/screenshots/novelmaker-languages-dark.png"><img src="docs/screenshots/novelmaker-languages-dark.png" width="420" alt="Lingue del romanzo"></a><br><b>Lingue del romanzo</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/novelmaker-audio-dark.png"><img src="docs/screenshots/novelmaker-audio-dark.png" width="420" alt="Audio"></a><br><b>Audio</b></td><td align="center" valign="top"><a href="docs/screenshots/novelmaker-video-dark.png"><img src="docs/screenshots/novelmaker-video-dark.png" width="420" alt="Video"></a><br><b>Video</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/novelmaker-build-dark.png"><img src="docs/screenshots/novelmaker-build-dark.png" width="420" alt="Crea gioco"></a><br><b>Crea gioco</b></td><td align="center" valign="top"><a href="docs/screenshots/novelmaker-code-dark.png"><img src="docs/screenshots/novelmaker-code-dark.png" width="420" alt="Codice, con selettore di colori"></a><br><b>Codice, con selettore di colori</b></td></tr>
</table>

<sub>Le schermate sono dell'app stessa con un romanzo inventato, “Harbour Lights”.</sub>

## Primo avvio

La prima volta che la apri (e una volta dopo un aggiornamento), una breve **Avvia la configurazione** ripercorre ogni impostazione, una schermata alla volta. Nulla cambia a meno che tu non lo cambi; **Salta la configurazione iniziale** lascia tutto com'è.

Poi apri un progetto che hai già (la cartella che contiene una cartella `game`), creane uno nuovo, oppure premi **Prova il romanzo di esempio** per dare prima un'occhiata in una breve storia inventata. Per avviare il tuo romanzo, e perché l'app sappia esattamente cosa può fare la tua versione, aggiungi la tua cartella di Ren'Py: **Impostazioni → Ren'Py**. Lì sono elencate quelle che l'app trova sul tuo PC, comunque si chiami la cartella (`renpy-8.3.3-sdk`, …), oppure scegli tu stesso `renpy.exe`.

## Cosa fa

- **La storia, in tre modi:** **Albero** (una scheda illustrata per ogni riga, rami per ogni scelta; Maiusc + rotellina ingrandisce, trascinando con il tasto centrale lo sposti ovunque, **Adatta** mostra tutta la larghezza), **Blocchi** (un blocco colorato per riga, con elenchi da cui scegliere) e **Codice** (colori, un quadratino del suo colore davanti a ogni codice colore con un selettore al clic, compressione, cerca e sostituisci, suggerimenti con Ctrl + Spazio). Sono lo stesso file: una modifica in uno compare negli altri. I file si aprono in schede, e **Tutti i file come mappa** mostra come gli script portano l'uno all'altro. La vista del codice suggerisce ogni nome della documentazione di Ren'Py adatto al punto in cui sei, con ciò che va tra le parentesi.
- **La scena accanto:** ciò che il lettore vede a quella riga, nel riquadro di testo, con i font e i pulsanti di scelta del tuo gioco, con le sue tinte (`matrixcolor`), la sfocatura e gli shader. Cambia chi parla e cosa dice, aggiungi o togli personaggi, e imposta per ciascuno come entra, dove sta e come esce. **Stacca** la apre in una finestra a sé alla dimensione reale del gioco, e segue mentre scrivi. Si vedono anche le immagini laterali, i fumetti, il segno «clicca per continuare», gli shader di testo e la casella di `renpy.input`.
- **Personaggi:** tutti quelli creati con `Character()`: nome, colore, le loro immagini e dove parlano.
- **Immagini:** ogni immagine e animazione (`image`), riprodotta come si muove. Le immagini a livelli (`layeredimage`) mostrano i loro aspetti, pronti da provare.
- **Valori:** ogni `define`, `default` e `persistent`, e dove è usato.
- **Schermate:** i menu `screen` disegnati con l'aspetto del tuo gioco: i font, le dimensioni e i colori di `gui.rpy`, e le immagini di pulsanti e cornici della sua cartella `gui`. Trascina un elemento, cambia le sue impostazioni o aggiungine uno. **Mostrala come** prova ogni `if` della schermata, e anche qui funziona **Stacca**. Le frecce della tastiera spostano un elemento a piccoli passi. **▶** riproduce i movimenti dei suoi elementi, così vedi dove finisce ognuno. L'immagine si ingrandisce e si trascina come l'albero. Un elemento trascinato si aggancia al centro, ai bordi e agli altri elementi, e un clic lo allinea. Ctrl + clic sceglie più elementi, per spostarli, allinearli e distanziarli insieme. Fai clic su una parte per vedere i colori, il carattere e la dimensione di `gui.rpy` che usa, e cambiali lì. **Stili** mostra i valori `style` dietro a una parte, anche quelli di una sola riga come `style window is default`; puoi cambiarli o aggiungerne. Tieni premuto Maiusc e punta un pulsante per vederne immagine, colori, suggerimento e movimento sotto il mouse. **Istantanea**, o F12, salva l'immagine che vedi qui o nella storia come PNG alla dimensione reale del gioco, in una cartella a tua scelta. **Aggiungi un elemento  → Area del mouse** inserisce un `mousearea`, un punto che mostra un'altra schermata mentre il mouse è dentro: trascinalo, cambiane la grandezza dall'angolo e tieni premuto Maiusc sopra per vedere comparire quella schermata.
- **I tuoi tasti:** **Impostazioni → Tasti** mostra che cosa fa ogni tasto; clicca per cambiarlo.
- **Trasformazioni:** movimenti, passo per passo, provati su una tua immagine, anche quelli che vengono eseguiti una volta sola o solo quando ci si passa sopra col puntatore. **Normale**, **On show** e **On hide** si riproducono e si modificano a parte, e un clic aggiunge quello che manca.
- **Audio:** ascolta ogni suono e guardalo come un'onda. Tieni, taglia via, silenzia o sfuma una parte; rendilo più forte o più piano, più veloce o più lento, fallo girare senza salti, mettici dentro un altro suono o sovrapponine uno. Salva come `.ogg` o `.wav`.
- **Video:** riproduci ogni video fotogramma per fotogramma. Tieni una parte, taglia i bordi, giralo, cambia dimensioni, velocità e audio, sfumalo o salva un momento come immagine. Salva come `.webm`.
- **Lingue:** la cartella `tl` del tuo romanzo come elenco: la tua riga a sinistra, la traduzione a destra, e ciò che manca ancora.
- **Il tuo romanzo in numeri:** parole, tempo di lettura, scelte e finali, chi parla quanto e i file che nessuno script nomina (nel menu del progetto).
- **Cerca in tutti gli script** (Ctrl + Maiusc + F): ogni punto è in un elenco prima che cambi qualcosa, e **Sostituisci tutto** si annulla in un solo passo con **Annulla**. Può cercare solo in ciò che si legge e non tocca le tue traduzioni. I punti che deselezioni restano come sono.
- **I dialoghi come file:** le battute di tutti o di un personaggio, come testo o come tabella (`.csv`), per i doppiatori o per rileggerli (nel menu del progetto). Una tabella corretta può tornare negli script: prima vedi ogni battuta cambiata.
- **Controllo delle voci:** quali battute hanno un file della voce, quali no e quali file mancano, personaggio per personaggio (nel menu del progetto).
- **Crea gioco:** cosa finisce nel gioco completo: `build.classify`, `build.archive` e `build.documentation` come elenchi che modifichi e metti in ordine. Per ogni file mostra dove va e quale regola l'ha deciso. Poi è il launcher di Ren'Py a creare il gioco.
- **La tua versione di Ren'Py:** legge la versione dal progetto o dalla tua cartella di Ren'Py e segnala, con la riga, ciò che quella versione non sa ancora fare. Per esempio, `while` funziona nella storia ma mai dentro uno `screen`, e Ren'Py 7 esegue Python 2.7.
- **Quando Ren'Py segnala un errore:** l'app legge i file `traceback.txt` ed `errors.txt` di Ren'Py, dice in parole semplici che cosa è andato storto e apre la riga. Se usi l'assistente, con un clic gli chiedi dell'errore.
- **▶ Avvia** avvia il romanzo con il tuo Ren'Py, **Avvia da qui** lo avvia dalla riga in cui sei, e il controllo proprio di Ren'Py (lint) si può chiedere dall'elenco dei problemi.
- **Nuovi progetti** dal modello dell'app, dalla tua cartella modello, da GitHub (scrivi `name/project`, o cerca) oppure da uno `.zip` che hai. I programmi dentro un modello (`.exe`, `.bat` e simili) vengono lasciati fuori.
- **La documentazione di Ren'Py** accanto alla tua storia, con ricerca: dalla tua cartella di Ren'Py, o letta una volta da renpy.org quando premi il pulsante.
- **Attenta ai tuoi file:** vengono scritte solo le righe che cambi; commenti, righe vuote e fine riga restano. Le modifiche si salvano circa un secondo dopo, **Annulla** torna indietro passo per passo su tutti i file, e si conserva una copia precedente di ogni script, suono e video modificato per ogni giorno. Se un altro programma ha modificato un file che hai modificato anche tu, l'app lo chiede. Le immagini di `game/gui` si conservano ogni volta che una cambia; **Copie precedenti** ne ripristina una o tutte.
- **Più romanzi insieme:** **+** o Ctrl + T apre un'altra scheda nella stessa finestra, ognuna con il suo romanzo, i suoi annullamenti e la sua anteprima.
- **Salvare a modo tuo:** un pulsante **Salva**, e **Impostazioni → Salvataggio** per scegliere quando salva da sola: un attimo dopo ogni modifica, ogni tot minuti o mai. Il testo non salvato e l'elenco dei romanzi aperti restano nella cartella `Settings` dell'app, su questo PC; dopo un arresto anomalo o un blackout propone **Ripristina** o **Ricomincia**.
- **Versione del tuo romanzo:** indica una beta, un'alfa o una demo (`1.0.1d`), e può aumentare da sé (disattivato).
- **✨ Assistente (facoltativo, disattivato):** risponde alle domande sul tuo script e suggerisce modifiche. Ogni modifica viene prima mostrata e controllata dal lettore di script dell'app; non entra nulla prima che tu prema **Inseriscila**. Chi risponde lo scegli tu: **Claude** (la tua chiave, `api.anthropic.com`), **OpenRouter** (la tua chiave, `openrouter.ai`; i modelli gratuiti sono eseguiti da fornitori che possono conservare ciò che invii, e la scheda lo dice), **Altro servizio** (qualsiasi indirizzo e chiave compatibili con OpenAI che scrivi) o **Su questo PC** (Ollama su `127.0.0.1:11434`: niente lascia il tuo computer).
- **L'AI resta fuori dalla vista finché non la vuoi.** Impostazioni → **Mostra le funzioni AI** all'inizio è disattivato: finché non lo attivi, non viene mai inviato nulla a un'AI.
- **Backup (facoltativo, disattivato):** copie delle impostazioni di questa app nei posti che scegli: una cartella (vanno bene anche quelle di OneDrive, Google Drive e Dropbox), una chiavetta USB, o WebDAV / Nextcloud (un indirizzo che scrivi tu). Le tue chiavi finiscono in una copia solo se la blocchi con una password (AES-256-GCM). I tuoi romanzi non ci sono: conservane copie tue.
- **Impostazioni → Log:** l'app conserva un breve elenco dei propri errori solo su questo computer (`Settings\logs\errors.txt`, al massimo 512 KB); non viene inviato nulla.
- **Il tuo aspetto:** temi Chiaro, Scuro e AMOLED, dimensione del testo, movimento, opzioni dell'area di notifica e *Avvia con Windows*, tutti disattivati.
- **Blocco dell'app (facoltativo, disattivato):** un PIN, una sequenza o una password prima che l'app si apra, oppure Windows Hello o una passkey. Nasconde quello che c'è nell'app; non cifra i tuoi file. Il PIN non viene mai conservato, solo una sua impronta lenta da calcolare.

**All'inizio è tutto disattivato.** Ogni interruttore nelle Impostazioni è disattivato la prima volta che la apri, e l'app non va online finché non premi qualcosa. Il tema segue l'impostazione chiaro / scuro del tuo dispositivo finché non ne scegli uno.

## Scaricare e avviare

### Windows 10 / 11 (64 bit)
1. Scarica **`aGoldenNovelMaker.exe`** dall'[ultima versione pubblicata](https://github.com/SirGoldenTaco/agoldennovelmaker-public/releases/latest).
2. Avvialo. Non c'è niente da installare.
3. Il file non è firmato (costa denaro ogni anno), quindi Windows può dire *“PC protetto da Windows”*: fai clic su **Ulteriori informazioni → Esegui comunque**. Per essere sicuro che il file sia davvero compilato da questo codice, vedi [Verificarlo da te](#checking-it-yourself).

Il file .exe funziona da qualsiasi cartella in cui lo metti, e puoi spostarlo quando vuoi.

## Dove tiene le cose

- **I tuoi romanzi** restano dove sono. Quelli nuovi vanno in `Documents\Ren'Py projects`, o in una cartella che scegli.
- **Le cose dell'app** sono in un'unica cartella del tuo account Windows, `C:\Users\<you>\aGolden\aGoldenNovelMaker`:
  - `Settings`: le sue impostazioni, i progetti aperti di recente, le tue chiavi AI se ne aggiungi, il suo elenco di errori, la documentazione di Ren'Py se l'hai fatta leggere da renpy.org, e ciò che non era ancora salvato alla chiusura.
  - `Files`: le copie precedenti dei tuoi script, suoni e video (una al giorno) e delle immagini di `game/gui` (ogni volta che una cambia), la tua cartella modello e l'ultimo controllo di Ren'Py.
  - `bin`: un piccolo programma di supporto se l'app ne ha bisogno (controllato con il suo SHA-256 prima di ogni avvio).
- **Le chiavi (le tue chiavi AI) sono conservate cifrate** con la protezione di Windows per il tuo account (DPAPI).

## Cosa tocca sul tuo PC

| | |
|---|---|
| **Legge** | Il progetto che apri, la cartella di Ren'Py che aggiungi (la sua versione, la documentazione e l'elenco dei comandi) e i file che importi. Quando premi il pulsante per aggiungere una cartella di Ren'Py, cerca le cartelle con "renpy" nel nome accanto al tuo progetto, in Documenti, Download, Desktop e nella tua cartella personale, e nella radice delle tue unità e in alcune cartelle abituali al loro interno (come Games e Program Files). |
| **Scrive** | Gli script che modifichi, i suoni, i video e le immagini che salvi e i file che importi, dentro il progetto aperto; il file dei dialoghi, dove scegli tu; i nuovi progetti; la sua cartella qui sopra. |
| **Elimina** | I file che togli da un progetto vanno nel Cestino, dopo una domanda. |
| **Avvia** | Il tuo Ren'Py, quando premi **▶ Avvia**, chiedi il controllo di Ren'Py, crei un nuovo progetto (Ren'Py ne crea i menu) o apri il suo launcher. Un romanzo è un programma: avvia solo progetti e modelli di persone di cui ti fidi. |
| **Note da aGoldenHub** | Mentre l'app è in esecuzione, circa due volte al secondo cerca due piccoli file di nota nella propria cartella `Settings`: `quit.txt`, lasciato da [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) prima di aggiornare, disinstallare o chiudere l'app, oppure da una seconda copia di questa app quando scegli **Forza la chiusura**, e `raise.txt`, lasciato da aGoldenHub quando lì fai clic sull'app mentre è già aperta. L'app elimina la nota e non ne legge nulla. Niente va online. |
| **Voce del menu Start** | Windows ne riceve una per l'app la prima volta che mostra un avviso. A ogni avvio l'app controlla che questa voce (e una copia aggiunta alla barra delle applicazioni) apra il file `.exe` che conservi, così l'icona e la voce funzionano anche dopo un aggiornamento. Nient'altro nel menu Start viene toccato. |
| **Modifiche a Windows** | Solo se attivi *Avvia con Windows*: una voce nell'elenco di avvio del tuo utente, rimossa quando lo disattivi. |
| **Diritti di amministratore** | Non servono. L'unica eccezione è **Forza la chiusura**, qui sotto. |

## Cosa invia su internet

**Da sola:** niente. Il correttore ortografico integrato è disattivato, quindi non viene scaricato neanche alcun dizionario.

Tutto il resto avviene solo quando usi la funzione:

- **Controllo aggiornamenti:** `github.com`, quando premi *Verifica aggiornamenti*, o a ogni apertura se attivi *Controlla aggiornamenti all'apertura dell'app* (disattivato). Non installa mai da sola, a meno che tu non attivi *Installa subito quando premo Verifica aggiornamenti* (disattivato).
- **Modelli da GitHub:** le parole che cerchi, o il progetto che indichi, vanno a `api.github.com`; il progetto viene poi scaricato da GitHub.
- **La documentazione di Ren'Py, se premi il pulsante per leggerla online:** le sue pagine vengono lette da `www.renpy.org` e conservate. La ricerca avviene sul tuo PC.
- **✨ Assistente, quando lo usi:** la tua domanda, lo script aperto, un elenco di ciò che c'è nel tuo romanzo e le parti pertinenti della documentazione di Ren'Py vanno all'AI che hai scelto: `api.anthropic.com` (Claude), `openrouter.ai` (OpenRouter), l'indirizzo che hai scritto (Altro servizio), oppure da nessuna parte fuori da questo computer (Su questo PC, `127.0.0.1:11434`). **Prova** e **Aggiorna** chiedono a quel servizio il suo elenco di modelli.
- **Backup su WebDAV / Nextcloud (solo se aggiungi quel posto):** la copia delle impostazioni va all'indirizzo che hai scritto, con il nome utente e la password per app che hai dato.
- **La scheda e la barra aGoldenHub** (Impostazioni → aGoldenHub; all'inizio la barra è disattivata) mostrano altre app pubbliche aGolden. Sono semplici link: niente viene caricato o inviato finché non fai clic su uno.

Questo è l'elenco completo degli indirizzi nel codice, insieme a quelli che scrivi tu. Il tuo romanzo non viene mai caricato, tranne lo script aperto verso l'AI scelta quando chiedi all'assistente. Non ci sono account, pubblicità, statistiche d'uso né server di log.

## Finestre a comparsa e finestre dei comandi

Domande e messaggi sono le finestre dell'app; solo la scelta di un file o di una cartella usa la finestra di Windows. **Stacca** apre una finestra in più per l'anteprima; si chiude con l'app. Una finestra dei comandi compare solo mentre si installa un aggiornamento (il prompt dei comandi di Windows attende che l'app si chiuda, mette al suo posto la nuova versione, la riapre e si chiude), e per **Ripristina l'app** / **Disinstalla** nella Zona pericolosa.

**Forza la chiusura** (proposta quando apri una seconda copia mentre una è già aperta): se la copia aperta è in esecuzione come amministratore e Windows rifiuta di chiuderla, una finestra lo dice e chiede prima. Solo dopo **Sì** l'app avvia una volta Windows PowerShell per chiedere a Windows i diritti di amministratore (Windows mostra la propria domanda) e chiudere quella copia; non viene eseguito altro.

<a id="checking-it-yourself"></a>

## Verificarlo da te

- **Il codice:** tutto ciò che l'app esegue è in questo repository (`desktop/` e `web/`).
- **Compilata da GitHub:** ogni versione è creata da GitHub Actions a partire da questo codice ([`.github/workflows/build.yml`](.github/workflows/build.yml)), sulle macchine di GitHub; niente viene caricato a mano. Ogni versione indica il commit e rimanda alla compilazione esatta.
- **Attestazioni firmate:** GitHub firma un registro di quale compilazione ha prodotto ogni file. Con la [CLI di GitHub](https://cli.github.com):
  ```
  gh attestation verify aGoldenNovelMaker.exe -R SirGoldenTaco/agoldennovelmaker-public
  ```
- **SHA-256 e VirusTotal:** ogni versione riporta lo SHA-256 del file e rimanda alla sua scansione VirusTotal (circa 70 motori antivirus).
- **Compilala da te:** fai un fork del repository ed esegui il workflow *Build apps*, oppure sul tuo PC (Node.js 22):
  ```
  cd desktop
  xcopy /E /I ..\web web
  npm install
  npm run dist
  ```

## Rimuoverla

> ⚠️ **Ripristina l'app** e **Disinstalla** non si possono annullare: eliminano le impostazioni dell'app e le tue chiavi AI. **I tuoi romanzi non vengono mai toccati.**

**Dall'app:** Impostazioni → **Zona pericolosa** (rosso scuro, chiusa finché non la apri). Premi un pulsante 3 volte, poi l'app
chiede ancora una volta e mostra esattamente cosa va via e cosa resta; non succede nulla se non dici Sì.

- **Ripristina l'app** svuota la sua cartella `Settings` e la riapre.
- **Disinstalla** rimuove le cartelle `Settings` e `bin`, i collegamenti e l'avvio con Windows, poi ti dice dove si trova il file .exe.
  Le copie precedenti dei tuoi script, immagini, suoni e video e la tua cartella modello restano, a meno che tu non spunti **Elimina anche i miei file salvati** (all'inizio non spuntata).

**A mano:** chiudila (anche dall'area di notifica), elimina `aGoldenNovelMaker.exe` da dove l'hai messo, poi `C:\Users\<you>\aGolden\aGoldenNovelMaker`.
Se hai attivato *Avvia con Windows*, disattivalo prima.

## Note

- È ancora un'app giovane. Conserva una copia del tuo progetto (o usa Git) prima di provarla su un romanzo a cui tieni.
- Scene e schermate sono disegnate da quest'app, in modo simile a Ren'Py ma non da Ren'Py stesso: **▶ Avvia** mostra il risultato reale. Le schermate che il codice Python costruisce mentre il romanzo è in esecuzione non si possono disegnare; restano come codice.
- I video che solo Ren'Py sa riprodurre (come `.avi` e `.mpg`) sono elencati, ma qui non si possono mostrare né modificare.
- Non c'è ancora una versione per Linux, Mac o telefono.
- L'editor di codice al suo interno è [CodeMirror 5](https://codemirror.net/5/) (licenza MIT, vedi `web/vendor/codemirror-LICENSE.txt`). [Tuesday JS](https://kirill-live.itch.io/tuesday-js) di Kirill Live ha mostrato quanto sia utile un albero della storia; qui non c'è nulla del suo codice.
- Un progetto amatoriale, fornito così com'è, senza garanzia.
- Hai trovato un bug? [Apri una segnalazione](../../issues/new/choose) (senza inserire dati personali). Un problema di sicurezza? Vedi [SECURITY.md](.github/SECURITY.md). Nell'app: **Impostazioni → Suggerisci un'idea o segnala un bug** (apre questa pagina; l'app non invia nulla).

## Cosa è cambiato

Vedi [CHANGELOG.md](CHANGELOG.md). Ogni versione elenca anche i file modificati rispetto alla precedente.

## Licenza

[MIT](LICENSE).

## Informazioni

Un creatore di visual novel per Ren'Py su Windows: albero della storia, blocchi e codice, scene, personaggi, schermate, trasformazioni, suoni, video, regole di compilazione e traduzioni. Modifica i tuoi script .rpy. Nessun account, nessun tracciamento.
