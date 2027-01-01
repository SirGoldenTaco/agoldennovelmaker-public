<!-- source-sha256: b613fac279102fba26424d733a41e602d8ba98536c1cc7b49c874dec8f527d97 -->
> 本頁面為機器翻譯，可能有錯誤。以英文頁面為準：[README.md](README.md)

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenNovelMaker" width="100%"></p>

# aGoldenNovelMaker

在 Windows 上用 [Ren'Py](https://www.renpy.org) 製作視覺小說：故事可以用樹狀、積木或程式碼方式檢視，場景就在旁邊。您的小說始終是一般的 Ren'Py 專案：純文字的 `.rpy` 檔案，Ren'Py 和任何編輯器都能開啟。

免費且開放原始碼。下載檔案由 GitHub 從本儲存庫的程式碼建置而成，您可以自行驗證（請參閱 [自行檢查](#checking-it-yourself)）。

它並非由 Ren'Py 團隊製作，裡面也不包含 Ren'Py：要執行和建置您的小說，需要 Ren'Py 本身（免費，來自 [renpy.org](https://www.renpy.org)）。

## 語言

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 種語言：English、Français、Español、Deutsch、Português (Brasil)、Italiano、Nederlands、Polski、Русский、
Українська、Türkçe、日本語、한국어、简体中文 和 繁體中文。除 English 外，其餘皆由 AI（Claude）翻譯，再用指令碼檢查，
未經母語人士校對：少數行讀起來可能略顯生硬。歡迎提出修正（開啟一個 issue）。

若應用程式支援您裝置的語言，就會以該語言開啟，否則使用英文。隨時可以透過 **設定 → 語言** 變更。
所有文字都包含在應用程式本身（`web/lang/`）：不會進行線上翻譯，也不會下載任何內容。您小說裡的
名稱、台詞和檔案永遠不會被翻譯。

## 特別感謝

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): 人腦、測試與點子
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): 人腦、測試與點子
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): 這個應用程式的構想、名稱，以及它必須做到的事項清單
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): 人腦、測試與點子

## 預覽

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/novelmaker-tree-dark.png"><img src="docs/screenshots/novelmaker-tree-dark.png" width="420" alt="以樹狀顯示的故事"></a><br><b>以樹狀顯示的故事</b></td><td align="center" valign="top"><a href="docs/screenshots/novelmaker-blocks-dark.png"><img src="docs/screenshots/novelmaker-blocks-dark.png" width="420" alt="同一個故事的積木檢視"></a><br><b>同一個故事的積木檢視</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/novelmaker-screens-dark.png"><img src="docs/screenshots/novelmaker-screens-dark.png" width="420" alt="畫面"></a><br><b>畫面</b></td><td align="center" valign="top"><a href="docs/screenshots/novelmaker-characters-light.png"><img src="docs/screenshots/novelmaker-characters-light.png" width="420" alt="角色（淺色主題）"></a><br><b>角色（淺色主題）</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/novelmaker-transforms-dark.png"><img src="docs/screenshots/novelmaker-transforms-dark.png" width="420" alt="動態效果"></a><br><b>動態效果</b></td><td align="center" valign="top"><a href="docs/screenshots/novelmaker-languages-dark.png"><img src="docs/screenshots/novelmaker-languages-dark.png" width="420" alt="小說的語言"></a><br><b>小說的語言</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/novelmaker-audio-dark.png"><img src="docs/screenshots/novelmaker-audio-dark.png" width="420" alt="音訊"></a><br><b>音訊</b></td><td align="center" valign="top"><a href="docs/screenshots/novelmaker-video-dark.png"><img src="docs/screenshots/novelmaker-video-dark.png" width="420" alt="影片"></a><br><b>影片</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/novelmaker-build-dark.png"><img src="docs/screenshots/novelmaker-build-dark.png" width="420" alt="建置"></a><br><b>建置</b></td><td align="center" valign="top"><a href="docs/screenshots/novelmaker-code-dark.png"><img src="docs/screenshots/novelmaker-code-dark.png" width="420" alt="程式碼，附選色器"></a><br><b>程式碼，附選色器</b></td></tr>
</table>

<sub>螢幕截圖是應用程式本身搭配一部虛構小說 "Harbour Lights"。</sub>

## 首次啟動

第一次開啟應用程式時（以及更新後一次），簡短的 **開始設定** 會逐一畫面帶您看過所有設定。除非您自己變更，否則什麼都不會改；**跳過開始設定** 會讓一切維持原樣。

接著開啟您現有的專案（也就是含有 `game` 資料夾的那個資料夾）、建立一個新專案，或按下 **試試範例小說**，先在一個虛構的小故事裡四處看看。要執行小說，並讓應用程式確切知道您的版本能做什麼，請新增您的 Ren'Py 資料夾：**設定 → Ren'Py**。它會列出在您電腦上找到的那些，無論資料夾叫什麼名稱（`renpy-8.3.3-sdk`、…），您也可以自己挑選 `renpy.exe`。

## 功能

- **故事的三種檢視：** **樹狀**（每行台詞一張圖片卡片，每個選項一條分支；Shift + 滑鼠滾輪縮放，按住中鍵可隨意拖曳，**符合寬度** 顯示整個寬度）、**積木**（每行一個彩色積木，內容從清單中挑選）和 **程式碼**（語法上色、每個顏色代碼前有對應顏色的方塊，點擊可開啟選色器、摺疊、尋找和取代、按 Ctrl + Space 取得建議）。它們是同一個檔案：在一處修改，其他檢視會跟著顯示。檔案以分頁開啟，**以地圖檢視所有檔案** 會顯示腳本之間如何彼此通往。程式碼檢視會提示 Ren'Py 文件中適合目前位置的所有名稱，並顯示括號裡要填的內容。
- **旁邊的場景：** 讀者在那一行看到的畫面，使用您遊戲自己的文字框、字型和選項按鈕，並帶有它的色調（`matrixcolor`）、模糊和著色器。可以變更說話者和台詞、新增或移除角色，並為每個角色設定如何出現、站在哪裡、如何退場。**獨立視窗** 會依遊戲的實際大小在單獨的視窗中開啟它，並在您編寫時隨之更新。側邊圖片、對話氣泡、點擊繼續標誌、文字著色器和 `renpy.input` 的輸入框也會顯示。
- **角色：** 所有用 `Character()` 建立的角色：名字、顏色、他們的圖片以及在哪裡說話。
- **圖片：** 每張圖片和每個動畫（`image`），依實際動作播放。分層圖片（`layeredimage`）會列出各種外觀，可以直接試用。
- **變數：** 每個 `define`、`default` 和 `persistent`，以及使用它的位置。
- **畫面：** `screen` 選單，依您遊戲自己的外觀繪製：`gui.rpy` 的字型、大小和顏色，以及遊戲 `gui` 資料夾中的按鈕和外框圖片。可以拖曳元件、修改其設定或新增元件。**顯示為** 可試看畫面的每個 `if`，**獨立視窗** 在這裡也能用。方向鍵可以小步移動元件。**▶** 播放各元件的動作，讓你看到每個元件最後停在哪裡。圖片也能像故事樹一樣縮放和拖曳。拖曳的元件會吸附到中間、邊緣和其他元件，按一下即可對齊。Ctrl + 按一下可選取多個元件，一起移動、對齊和平均分布。點一下部件，就能看到它使用的 `gui.rpy` 顏色、字型和大小，並直接在那裡修改。**樣式** 顯示部件背後的 `style` 值，包括 `style window is default` 這樣的單行寫法，您可以變更或新增。按住 Shift 並指向按鈕，可以看到滑鼠停留時的圖片、顏色、提示和動作。**截圖** 或 F12 會把您在這裡或故事中看到的畫面，以遊戲的實際尺寸儲存為 PNG，放到您選擇的資料夾。**新增元件  → 滑鼠區域** 會放入一個 `mousearea`，滑鼠在其中時顯示另一個畫面：拖曳它，用角改變大小，在它上面按住 Shift 就能看到那個畫面出現。
- **自訂按鍵：** **設定 → 按鍵** 列出每個按鍵的作用，點擊即可變更。
- **動態效果：** 一步一步編排動作，並在您自己的圖片上試用，也包括只執行一次或只在滑鼠指向時執行的動作。**一般**、**On show** 和 **On hide** 分開播放和編輯，缺少的一項點一下就能新增。
- **音訊：** 聆聽每一個聲音，並以波形檢視。保留、剪掉、靜音或淡化某一段；調得更大聲或更小聲、更快或更慢，讓它無跳接地循環，插入另一個聲音或在上面疊加一個。儲存為 `.ogg` 或 `.wav`。
- **影片：** 逐格播放每一部影片。保留某一段、裁掉邊緣、旋轉、變更尺寸、速度和聲音、加上淡化，或把某一瞬間儲存為圖片。儲存為 `.webm`。
- **語言：** 以清單顯示小說的 `tl` 資料夾：左邊是原文行，右邊是譯文，以及還缺哪些內容。
- **用數字看你的小說：** 字詞數、閱讀時間、選項和結局、誰說了多少，以及沒有腳本提到的檔案（在專案選單中）。
- **在所有腳本中尋找**（Ctrl + Shift + F）：變更之前會列出每一處，**全部取代**用一次**復原**即可還原。可以只尋找會讀到的文字，不會更動您的翻譯。取消勾選的地方保持不變。
- **把台詞存成檔案：** 所有人或某個角色的台詞，儲存為文字或表格（`.csv`），可交給配音員或用來通讀（在專案選單中）。改好的表格可以匯回腳本：會先列出每一句有改動的台詞。
- **語音檢查：** 依角色顯示哪些台詞有語音檔、哪些沒有、缺少哪些檔案（在專案選單中）。
- **建置：** 決定哪些內容放入完成的遊戲：`build.classify`、`build.archive` 和 `build.documentation` 以清單呈現，供您修改和排序。每個檔案都會顯示它的去處，以及是哪條規則決定的。接著由 Ren'Py 自己的啟動器製作遊戲。
- **您的 Ren'Py 版本：** 從專案或您的 Ren'Py 資料夾讀取版本，並連同所在行標示出該版本尚未支援的內容。例如，`while` 可以用在故事中，但絕不能用在 `screen` 裡，而 Ren'Py 7 執行的是 Python 2.7。
- **Ren'Py 回報錯誤時：** 應用程式會讀取 Ren'Py 自己的 `traceback.txt` 和 `errors.txt`，用簡單的話說明出了什麼問題，並開啟那一行。如果您使用助手，按一下就能向它詢問這個錯誤。
- **▶ 執行** 用您的 Ren'Py 啟動小說，**從這裡執行** 從目前所在的行啟動，也可以在問題清單中要求執行 Ren'Py 自己的檢查（lint）。
- **新增專案**：可使用應用程式內建的範本、您自己的範本資料夾、GitHub（輸入 `name/project` 或搜尋），或您手上的 `.zip` 檔。範本中的程式（`.exe`、`.bat` 等）會被略過。
- **Ren'Py 說明文件** 就在故事旁邊，可供搜尋：來自您的 Ren'Py 資料夾，或在您按下按鈕時從 renpy.org 讀取一次。
- **謹慎對待您的檔案：** 只寫入您改過的行；註解、空行和換行字元維持不變。變更約一秒後儲存，**復原** 可跨所有檔案逐步退回，每個改過的腳本、聲音和影片每天保留一份較早的複本。若另一個程式改了您也改過的檔案，應用程式會詢問您。`game/gui` 中的圖片每次變更都會保留；**較早的複本** 可恢復其中一張或全部。
- **同時開啟多部小說：** **+** 或 Ctrl + T 會在同一視窗中開啟另一個分頁，每個分頁都有自己的小說、復原和預覽。
- **依您的方式儲存：** 有一個**儲存**按鈕，並可在**設定 → 儲存方式**中選擇何時自動儲存：每次變更後片刻、每隔幾分鐘，或從不。未儲存的文字和開啟的小說清單保存在這台電腦上應用程式的 `Settings` 資料夾中；當機或停電之後，應用程式會讓您選擇**還原**或**重新開始**。
- **小說版本號：** 標示 beta 版、alpha 版或試玩版（`1.0.1d`），並可自動累加（預設關閉）。
- **✨ 助理（選用，預設關閉）：** 回答關於腳本的問題並提出修改建議。每項修改都會先顯示出來，並由應用程式自己的腳本讀取器檢查；在您按下 **寫入** 之前，不會寫入任何內容。由誰回答由您決定：**Claude**（您自己的金鑰，`api.anthropic.com`）、**OpenRouter**（您自己的金鑰，`openrouter.ai`；免費模型由可能保留您所傳內容的供應商執行，卡片上會註明）、**其他服務**（您輸入的任何相容 OpenAI 的位址和金鑰）或 **這台電腦**（位於 `127.0.0.1:11434` 的 Ollama：任何內容都不會離開您的電腦）。
- **不想用時，AI 不會出現。** 設定 → **顯示 AI 功能** 一開始是關閉的：在您開啟之前，絕不會傳送任何內容給 AI。
- **備份（選用，預設關閉）：** 將本應用程式的設定複本存到您挑選的位置：資料夾（OneDrive、Google Drive 和 Dropbox 資料夾也可以）、USB 隨身碟，或 WebDAV / Nextcloud（您輸入的位址）。只有當您用密碼鎖定複本（AES-256-GCM）時，金鑰才會放進複本。您的小說不在其中：請自行保存它們的複本。
- **設定 → 日誌：** 應用程式只在這台電腦上保存一份簡短的自身錯誤清單（`Settings\logs\errors.txt`，最多 512 KB）；不會傳送任何內容。
- **您的外觀：** 淺色、深色和 AMOLED 主題、文字大小、動態效果、系統匣選項以及 *隨 Windows 啟動*，全部預設關閉。
- **應用程式鎖（選用，預設關閉）：** 開啟應用程式前需要 PIN、圖形或密碼，或者 Windows Hello 或通行密鑰。它隱藏應用程式裡的內容，不會加密您的檔案。PIN 本身從不儲存，只儲存一個計算緩慢的指紋（雜湊）。

**一切預設關閉。** 第一次開啟時，「設定」中的每個開關都是關閉的，在您按下某個按鈕之前，應用程式不會連上網路。在您選定主題之前，主題會跟隨裝置的淺色 / 深色設定。

## 下載與執行

### Windows 10 / 11（64 位元）
1. 從 [最新版本](https://github.com/SirGoldenTaco/agoldennovelmaker-public/releases/latest) 下載 **`aGoldenNovelMaker.exe`**。
2. 執行它。不需安裝任何東西。
3. 這個檔案沒有程式碼簽章（那每年都要花錢），因此 Windows 可能顯示 *「Windows 已保護您的電腦」*：按一下 **其他資訊 → 仍要執行**。要確認此檔案確實由這份程式碼建置，請參閱 [自行檢查](#checking-it-yourself)。

.exe 放在任何資料夾都能執行，而且可以隨時移動。

## 東西存放在哪裡

- **您的小說** 留在原處。新小說會放在 `Documents\Ren'Py projects`，或您挑選的資料夾。
- **應用程式自己的東西** 放在您 Windows 帳戶的一個資料夾 `C:\Users\<you>\aGolden\aGoldenNovelMaker`：
  - `Settings`：它的設定、您最近開啟過的專案、您新增的 AI 金鑰（如有）、它的錯誤清單、您讓它從 renpy.org 讀取過的 Ren'Py 說明文件（如有），以及關閉時尚未儲存的內容。
  - `Files`：腳本、聲音和影片的較早複本（每天一份）以及 `game/gui` 中圖片的較早複本（每次變更時）、您自己的範本資料夾，以及 Ren'Py 最近一次檢查的結果。
  - `bin`：應用程式需要時使用的小型輔助程式（每次啟動前都會以 SHA-256 核對）。
- **金鑰（您的 AI 金鑰）以加密方式保存**，使用 Windows 為您帳戶提供的保護機制（DPAPI）。

## 它會動到電腦上的什麼

| | |
|---|---|
| **讀取** | 您開啟的專案、您新增的 Ren'Py 資料夾（版本、說明文件和指令清單），以及您匯入的檔案。當您按下新增 Ren'Py 資料夾的按鈕時，它會在您的專案旁邊、「文件」、「下載」、「桌面」和您自己的使用者資料夾中，以及各磁碟機的根目錄和那裡的幾個常見資料夾（例如 Games 和 Program Files）中，尋找名稱裡帶有 "renpy" 的資料夾。 |
| **寫入** | 您修改的腳本、您儲存的聲音、影片和圖片以及匯入的檔案（在開啟中的專案內）；儲存到您所選位置的台詞檔案；新專案；上述它自己的資料夾。 |
| **刪除** | 您從專案移除的檔案，會在詢問後移至資源回收筒。 |
| **啟動** | 您自己的 Ren'Py：當您按下 **▶ 執行**、要求 Ren'Py 檢查、建立新專案（選單由 Ren'Py 產生）或開啟其啟動器時。小說本身就是程式：只執行您信任的人提供的專案和範本。 |
| **來自 aGoldenHub 的便條** | 應用程式執行期間，大約每秒兩次查看它自己的 `Settings` 資料夾中是否有兩個小便條檔：`quit.txt`，由 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) 在更新、解除安裝或關閉本應用程式之前留下，或由本應用程式的第二個複本在您選擇其 **強制關閉** 時留下；以及 `raise.txt`，當您在 aGoldenHub 中點選已經開啟的本應用程式時由它留下。應用程式會刪除便條，不讀取其中任何內容。沒有任何東西傳到網路上。 |
| **開始功能表項目** | 應用程式第一次顯示通知時，Windows 會為它建立一個開始功能表項目。應用程式每次啟動時都會檢查該項目（以及釘選到工作列的副本）是否開啟您保留的 `.exe`，這樣更新後圖示和該項目仍然有效。開始功能表中的其他內容不會被更動。 |
| **對 Windows 的變更** | 只有在您開啟 *隨 Windows 啟動* 時：在您使用者的啟動清單中加入一個項目，關閉該選項時移除。 |
| **系統管理員權限** | 不需要。唯一的例外是下文的 **強制關閉**。 |

## 它透過網際網路傳送什麼

**自行傳送：** 什麼都不傳。內建的拼字檢查已關閉，因此也不會下載字典。

其他一切只在您使用該功能時發生：

- **更新檢查：** 當您按下 *檢查更新* 時連到 `github.com`；若開啟了 *應用程式開啟時檢查更新*（預設關閉），則每次開啟時連線。它絕不會自行安裝，除非您開啟 *按下「檢查更新」時立即安裝*（預設關閉）。
- **來自 GitHub 的範本：** 您搜尋的字詞或指定的專案會傳送到 `api.github.com`；接著從 GitHub 下載該專案。
- **Ren'Py 說明文件（如果您按下按鈕線上讀取）：** 其頁面從 `www.renpy.org` 讀取並保存。搜尋在您的電腦上進行。
- **✨ 助理（當您使用時）：** 您的問題、開啟中的腳本、小說內容清單以及相關的 Ren'Py 說明文件段落，會傳給您選的 AI：`api.anthropic.com`（Claude）、`openrouter.ai`（OpenRouter）、您輸入的位址（其他服務），或完全不離開本機（這台電腦，`127.0.0.1:11434`）。**測試** 和 **重新整理** 會向該服務索取模型清單。
- **備份到 WebDAV / Nextcloud（僅在您新增了該位置時）：** 設定複本會連同您提供的使用者名稱和應用程式密碼傳送到您輸入的位址。
- **aGoldenHub 卡片和橫列**（設定 → aGoldenHub；橫列一開始是關閉的）展示其他公開的 aGolden 應用程式。它們只是一般連結：在您點選之前不會載入或傳送任何東西。

以上就是程式碼中的全部位址，再加上您自己輸入的位址。除了在您詢問助理時把開啟中的腳本傳給您選的 AI 之外，您的小說絕不會被上傳。沒有帳戶、沒有廣告、沒有分析追蹤，也沒有日誌伺服器。

## 彈出視窗和命令視窗

提問和訊息使用應用程式自己的彈出視窗；只有挑選檔案或資料夾時使用 Windows 自己的視窗。**獨立視窗** 會為預覽另外開啟一個視窗；它會隨應用程式一起關閉。命令視窗只在安裝更新時出現（Windows 自己的命令提示字元等待應用程式關閉，放入新版本，重新開啟應用程式，然後自行關閉），以及在危險區域中執行 **重置應用程式** / **解除安裝** 時出現。

**強制關閉**（在已開啟一個複本時又開啟第二個複本時提供）：如果開啟中的那個複本以系統管理員身分執行，而 Windows 拒絕關閉它，彈出視窗會說明情況並先徵詢您。只有在選擇 **是** 之後，應用程式才會啟動一次 Windows PowerShell，向 Windows 要求系統管理員權限（Windows 會顯示它自己的詢問）並關閉那個複本；不會執行其他任何東西。

<a id="checking-it-yourself"></a>

## 自行檢查

- **程式碼：** 應用程式執行的一切都在本儲存庫中（`desktop/` 和 `web/`）。
- **由 GitHub 建置：** 每個版本都由 GitHub Actions 在 GitHub 自己的機器上從這份程式碼產生（[`.github/workflows/build.yml`](.github/workflows/build.yml)）；沒有任何東西是手動上傳的。每個版本都註明提交，並連結到確切的建置。
- **簽署證明：** GitHub 會簽署一份紀錄，說明每個檔案由哪次建置產生。使用 [GitHub CLI](https://cli.github.com)：
  ```
  gh attestation verify aGoldenNovelMaker.exe -R SirGoldenTaco/agoldennovelmaker-public
  ```
- **SHA-256 和 VirusTotal：** 每個版本都列出檔案的 SHA-256，並連結其 VirusTotal 掃描結果（約 70 個防毒引擎）。
- **自己建置：** fork 本儲存庫並執行 *Build apps* 工作流程，或在您的電腦上（Node.js 22）：
  ```
  cd desktop
  xcopy /E /I ..\web web
  npm install
  npm run dist
  ```

## 移除應用程式

> ⚠️ **重置應用程式** 和 **解除安裝** 無法復原：它們會刪除應用程式的設定和您的 AI 金鑰。**您的小說絕不會被動到。**

**在應用程式中：** 設定 → **危險區域**（深紅色，打開前是摺疊的）。按按鈕 3 次，接著應用程式
會再詢問一次，並確切顯示哪些會刪除、哪些會保留；除非您選擇「是」，否則什麼都不會發生。

- **重置應用程式** 會清空它的 `Settings` 資料夾並重新開啟應用程式。
- **解除安裝** 會移除它的 `Settings` 和 `bin`、捷徑以及隨 Windows 啟動的項目，然後告訴您 .exe 在哪裡。
  腳本、圖片、聲音和影片的較早複本以及您的範本資料夾會保留，除非您勾選 **同時刪除我儲存的檔案**（一開始未勾選）。

**手動：** 關閉應用程式（也要從系統匣關閉），刪除您所放位置的 `aGoldenNovelMaker.exe`，再刪除 `C:\Users\<you>\aGolden\aGoldenNovelMaker`。
如果您開啟過 *隨 Windows 啟動*，請先關閉它。

## 注意事項

- 這還是一個年輕的應用程式。在您重視的小說上試用之前，請先保留專案的複本（或使用 Git）。
- 場景和畫面由本應用程式繪製，接近 Ren'Py 的效果，但並非由 Ren'Py 本身繪製：**▶ 執行** 顯示實際樣子。由 Python 程式碼在小說執行時建立的畫面無法繪製，會維持程式碼形式。
- 只有 Ren'Py 能播放的影片（例如 `.avi` 和 `.mpg`）會列出來，但無法在這裡顯示或修改。
- 目前還沒有 Linux、Mac 或手機版本。
- 內建的程式碼編輯器是 [CodeMirror 5](https://codemirror.net/5/)（MIT 授權，見 `web/vendor/codemirror-LICENSE.txt`）。Kirill Live 的 [Tuesday JS](https://kirill-live.itch.io/tuesday-js) 展示了故事樹可以多麼好用；這裡沒有使用它的任何程式碼。
- 這是業餘專案，依現狀提供，不附任何擔保。
- 發現 bug？[開啟一個 issue](../../issues/new/choose)（請勿在其中放入個人資訊）。安全性問題？請參閱 [SECURITY.md](.github/SECURITY.md)。在應用程式中：**設定 → 提出建議或回報錯誤**（會開啟此頁面；應用程式本身不傳送任何內容）。

## 變更內容

請參閱 [CHANGELOG.md](CHANGELOG.md)。每個版本也會列出自上一版以來變更過的檔案。

## 授權

[MIT](LICENSE)。

## 關於

Windows 上的 Ren'Py 視覺小說製作工具：故事樹、積木和程式碼、場景、角色、畫面、動態效果、聲音、影片、建置規則和翻譯。它直接編輯您自己的 .rpy 腳本。不需帳戶，不做任何追蹤。
