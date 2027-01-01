<!-- source-sha256: b613fac279102fba26424d733a41e602d8ba98536c1cc7b49c874dec8f527d97 -->
> 本页面为机器翻译，可能存在错误。以英文页面为准：[README.md](README.md)

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenNovelMaker" width="100%"></p>

# aGoldenNovelMaker

在 Windows 上用 [Ren'Py](https://www.renpy.org) 制作视觉小说：故事可以用树状、积木或代码方式查看，场景就在旁边。您的小说始终是普通的 Ren'Py 项目：纯文本的 `.rpy` 文件，Ren'Py 和任何编辑器都能打开。

免费且开源。下载文件由 GitHub 基于本仓库的代码构建，您可以自行验证（参见 [自行检查](#checking-it-yourself)）。

它并非由 Ren'Py 团队制作，也不包含 Ren'Py：要运行和构建您的小说，需要 Ren'Py 本身（免费，来自 [renpy.org](https://www.renpy.org)）。

## 语言

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 种语言：English、Français、Español、Deutsch、Português (Brasil)、Italiano、Nederlands、Polski、Русский、
Українська、Türkçe、日本語、한국어、简体中文 和 繁體中文。除 English 外，其余均由 AI（Claude）翻译，再用脚本检查，
未经母语者校对：少数行读起来可能略显生硬。欢迎提交更正（请 open an issue）。

如果应用支持您设备的语言，就会以该语言打开，否则使用英语。随时可以通过 **设置 → 语言** 更改。
所有文本都包含在应用本身中（`web/lang/`）：没有在线翻译，也不会下载任何内容。您小说里的
名称、台词和文件永远不会被翻译。

## 特别鸣谢

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): 人类大脑，测试与创意
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): 人类大脑，测试与创意
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): 本应用的点子、名称以及它需要实现的功能清单
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): 人类大脑，测试与创意

## 预览

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/novelmaker-tree-dark.png"><img src="docs/screenshots/novelmaker-tree-dark.png" width="420" alt="树状显示的故事"></a><br><b>树状显示的故事</b></td><td align="center" valign="top"><a href="docs/screenshots/novelmaker-blocks-dark.png"><img src="docs/screenshots/novelmaker-blocks-dark.png" width="420" alt="同一个故事的积木视图"></a><br><b>同一个故事的积木视图</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/novelmaker-screens-dark.png"><img src="docs/screenshots/novelmaker-screens-dark.png" width="420" alt="界面"></a><br><b>界面</b></td><td align="center" valign="top"><a href="docs/screenshots/novelmaker-characters-light.png"><img src="docs/screenshots/novelmaker-characters-light.png" width="420" alt="角色（浅色主题）"></a><br><b>角色（浅色主题）</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/novelmaker-transforms-dark.png"><img src="docs/screenshots/novelmaker-transforms-dark.png" width="420" alt="动效"></a><br><b>动效</b></td><td align="center" valign="top"><a href="docs/screenshots/novelmaker-languages-dark.png"><img src="docs/screenshots/novelmaker-languages-dark.png" width="420" alt="小说的语言"></a><br><b>小说的语言</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/novelmaker-audio-dark.png"><img src="docs/screenshots/novelmaker-audio-dark.png" width="420" alt="音频"></a><br><b>音频</b></td><td align="center" valign="top"><a href="docs/screenshots/novelmaker-video-dark.png"><img src="docs/screenshots/novelmaker-video-dark.png" width="420" alt="视频"></a><br><b>视频</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/novelmaker-build-dark.png"><img src="docs/screenshots/novelmaker-build-dark.png" width="420" alt="构建"></a><br><b>构建</b></td><td align="center" valign="top"><a href="docs/screenshots/novelmaker-code-dark.png"><img src="docs/screenshots/novelmaker-code-dark.png" width="420" alt="代码，带取色器"></a><br><b>代码，带取色器</b></td></tr>
</table>

<sub>截图是应用本身搭配一部虚构小说 "Harbour Lights"。</sub>

## 首次启动

第一次打开应用时（以及更新后一次），简短的 **开始设置** 会逐屏过一遍所有设置。除非您自己更改，否则什么都不会变；**跳过设置** 会让一切保持原样。

然后打开您已有的项目（即包含 `game` 文件夹的那个文件夹），新建一个，或按 **试试示例小说**，先在一个虚构的小故事里四处看看。要运行小说，并让应用准确了解您的版本能做什么，请添加您的 Ren'Py 文件夹：**设置 → Ren'Py**。它会列出在您电脑上找到的那些，无论文件夹叫什么（`renpy-8.3.3-sdk`、…），您也可以自己选择 `renpy.exe`。

## 功能

- **故事的三种视图：** **树状**（每行台词一张图片卡片，每个选项一条分支；Shift + 鼠标滚轮缩放，按住中键可随意拖动，**适应宽度** 显示整个宽度）、**积木**（每行一个彩色积木，内容从列表中选择）和 **代码**（语法着色、每个颜色代码前有对应颜色的方块，点击可打开取色器、折叠、查找和替换、按 Ctrl + Space 获取提示）。它们是同一个文件：在一处修改，其他视图随之显示。文件以标签页打开，**以地图显示所有文件** 会展示脚本之间如何相互通向。代码视图会提示 Ren'Py 文档中适合当前位置的所有名称，并显示括号里要填的内容。
- **旁边的场景：** 读者在那一行看到的画面，使用您游戏自己的文本框、字体和选项按钮，并带有它的色调（`matrixcolor`）、模糊和着色器。可以更改说话者和台词、添加或移除角色，并为每个角色设置如何出现、站在哪里、如何退场。**独立窗口** 会按游戏的实际大小在单独的窗口中打开它，并在您编写时随之更新。侧边图像、对话气泡、点击继续标志、文本着色器和 `renpy.input` 的输入框也会显示。
- **角色：** 所有用 `Character()` 创建的角色：名字、颜色、他们的图片以及在哪里说话。
- **图片：** 每张图片和每个动画（`image`），按实际动作播放。分层图像（`layeredimage`）会列出各种外观，可以直接试用。
- **变量：** 每个 `define`、`default` 和 `persistent`，以及它的使用位置。
- **界面：** `screen` 菜单，按您游戏自己的外观绘制：`gui.rpy` 的字体、字号和颜色，以及游戏 `gui` 文件夹中的按钮和边框图片。可以拖动部件、修改其设置或添加部件。**显示为** 可试看界面的每个 `if`，**独立窗口** 在这里也能用。方向键可以小步移动部件。**▶** 播放各部件的动作，让你看到每个部件最终停在哪里。图片也能像故事树一样缩放和拖动。拖动的部件会吸附到中间、边缘和其他部件，点一下即可对齐。Ctrl + 点击可选中多个部件，一起移动、对齐和均匀分布。点击一个部件，就能看到它使用的 `gui.rpy` 颜色、字体和大小，并直接在那里修改。**样式** 显示部件背后的 `style` 值，包括 `style window is default` 这样的单行写法，您可以更改或添加。按住 Shift 并指向按钮，可以看到鼠标悬停时的图片、颜色、提示和动作。**截图** 或 F12 会把您在这里或故事中看到的画面，以游戏的实际尺寸保存为 PNG，放到您选择的文件夹。**添加部件  → 鼠标区域** 会放入一个 `mousearea`，鼠标在其中时显示另一个界面：拖动它，用角改变大小，在它上面按住 Shift 就能看到那个界面出现。
- **自定义按键：** **设置 → 按键** 列出每个按键的作用，点击即可更改。
- **动效：** 一步一步地编排动作，并在您自己的图片上试用，也包括只运行一次或只在鼠标指向时运行的动作。**常规**、**On show** 和 **On hide** 分开播放和编辑，缺少的一项点一下就能添加。
- **音频：** 收听每一个声音，并以波形查看。保留、剪掉、静音或淡化某一段；调得更响或更轻、更快或更慢，让它无跳变地循环，插入另一个声音或在上面叠加一个。保存为 `.ogg` 或 `.wav`。
- **视频：** 逐帧播放每一个视频。保留某一段、裁掉边缘、旋转、更改尺寸、速度和声音、添加淡化，或把某一瞬间保存为图片。保存为 `.webm`。
- **语言：** 以列表显示小说的 `tl` 文件夹：左边是原文行，右边是译文，以及还缺哪些内容。
- **用数字看你的小说：** 字词数、阅读时间、选项和结局、谁说了多少，以及没有脚本提到的文件（在项目菜单中）。
- **在所有脚本中查找**（Ctrl + Shift + F）：更改之前会列出每一处，**全部替换**用一次**撤销**即可恢复。可以只查找会读到的文字，不会改动您的翻译。取消勾选的地方保持不变。
- **把台词存成文件：** 所有人或某个角色的台词，保存为文本或表格（`.csv`），可交给配音演员或用来通读（在项目菜单中）。改好的表格可以导回脚本：会先列出每一句有改动的台词。
- **语音检查：** 按角色显示哪些台词有语音文件、哪些没有、缺少哪些文件（在项目菜单中）。
- **构建：** 决定哪些内容进入成品游戏：`build.classify`、`build.archive` 和 `build.documentation` 以列表形式供您修改和排序。对每个文件，它都会显示其去向以及是哪条规则决定的。然后由 Ren'Py 自己的启动器生成游戏。
- **您的 Ren'Py 版本：** 从项目或您的 Ren'Py 文件夹读取版本号，并连同所在行标出该版本尚不支持的内容。例如，`while` 可以用在故事中，但绝不能用在 `screen` 里，而 Ren'Py 7 运行的是 Python 2.7。
- **Ren'Py 报告错误时：** 应用会读取 Ren'Py 自己的 `traceback.txt` 和 `errors.txt`，用简单的话说明出了什么问题，并打开那一行。如果您使用助手，按一下就能向它询问这个错误。
- **▶ 运行** 用您的 Ren'Py 启动小说，**从这里运行** 从当前所在行启动，还可以在问题列表中请求 Ren'Py 自带的检查（lint）。
- **新建项目**：可基于应用自带的模板、您自己的模板文件夹、GitHub（输入 `name/project` 或搜索），或您手头的 `.zip` 文件。模板中的程序（`.exe`、`.bat` 等）会被排除。
- **Ren'Py 文档** 就在故事旁边，可搜索：来自您的 Ren'Py 文件夹，或在您按下按钮时从 renpy.org 读取一次。
- **谨慎对待您的文件：** 只写入您改动过的行；注释、空行和换行符保持不变。更改大约一秒后保存，**撤销** 可跨所有文件逐步回退，每个改过的脚本、声音和视频每天保留一份较早的副本。如果另一个程序改动了您也改过的文件，应用会询问您。`game/gui` 中的图片每次改动都会保留；**较早的副本** 可恢复其中一张或全部。
- **同时打开多部小说：** **+** 或 Ctrl + T 会在同一窗口中打开另一个标签页，每个标签页都有自己的小说、撤销和预览。
- **按您的方式保存：** 有一个**保存**按钮，并可在**设置 → 保存方式**中选择何时自动保存：每次更改后片刻、每隔几分钟，或从不。未保存的文字和打开的小说列表保存在这台电脑上应用的 `Settings` 文件夹中；崩溃或停电之后，应用会让您选择**恢复**或**重新开始**。
- **小说版本号：** 标记 beta 版、alpha 版或演示版（`1.0.1d`），并可自动累加（默认关闭）。
- **✨ 助手（可选，默认关闭）：** 回答关于脚本的问题并提出修改建议。每处修改都会先显示出来，并由应用自己的脚本读取器检查；在您按下 **写入** 之前，什么都不会写进去。由谁回答由您决定：**Claude**（您自己的密钥，`api.anthropic.com`）、**OpenRouter**（您自己的密钥，`openrouter.ai`；免费模型由可能保留您所发送内容的提供商运行，卡片上会注明）、**其他服务**（您输入的任何兼容 OpenAI 的地址和密钥）或 **这台电脑**（位于 `127.0.0.1:11434` 的 Ollama：任何内容都不会离开您的电脑）。
- **不想用时，AI 不会出现。** 设置 → **显示 AI 功能** 初始为关闭：在您开启之前，绝不会向任何 AI 发送内容。
- **备份（可选，默认关闭）：** 把本应用的设置副本存到您选择的位置：文件夹（OneDrive、Google Drive 和 Dropbox 文件夹也可以）、U 盘，或 WebDAV / Nextcloud（您输入的地址）。只有当您用密码锁定副本（AES-256-GCM）时，密钥才会放进副本。您的小说不在其中：请自行保存它们的副本。
- **设置 → 日志：** 应用仅在这台电脑上保存一份简短的自身错误列表（`Settings\logs\errors.txt`，最多 512 KB）；不会发送任何内容。
- **您的外观：** 浅色、深色和 AMOLED 主题、文本大小、动效、托盘选项以及 *随 Windows 启动*，全部默认关闭。
- **应用锁（可选，默认关闭）：** 打开应用前需要 PIN、图案或密码，或者 Windows Hello 或通行密钥。它隐藏应用里的内容，不会加密您的文件。PIN 本身从不保存，只保存一个计算缓慢的指纹（哈希）。

**一切默认关闭。** 第一次打开时，设置里的每个开关都是关闭的，应用在您按下某个按钮之前不会联网。在您选定主题之前，主题跟随设备的浅色 / 深色设置。

## 下载和运行

### Windows 10 / 11（64 位）
1. 从 [最新版本](https://github.com/SirGoldenTaco/agoldennovelmaker-public/releases/latest) 下载 **`aGoldenNovelMaker.exe`**。
2. 运行它。无需安装任何东西。
3. 该文件没有代码签名（那每年都要花钱），因此 Windows 可能提示 *“Windows 已保护你的电脑”*：点击 **更多信息 → 仍要运行**。要确认该文件确实由这些代码构建，请参见 [自行检查](#checking-it-yourself)。

.exe 放在任何文件夹中都能运行，并且可以随时移动。

## 文件保存位置

- **您的小说** 留在原处。新小说放在 `Documents\Ren'Py projects`，或您选择的文件夹中。
- **应用自己的内容** 位于您 Windows 账户下的一个文件夹 `C:\Users\<you>\aGolden\aGoldenNovelMaker`：
  - `Settings`：它的设置、您最近打开过的项目、您添加的 AI 密钥（如有）、它的错误列表、您让它从 renpy.org 读取过的 Ren'Py 文档（如有），以及关闭时尚未保存的内容。
  - `Files`：脚本、声音和视频的较早副本（每天一份）以及 `game/gui` 中图片的较早副本（每次改动时）、您自己的模板文件夹，以及 Ren'Py 最近一次检查的结果。
  - `bin`：应用需要时使用的小型辅助程序（每次启动前都会用 SHA-256 校验）。
- **密钥（您的 AI 密钥）以加密形式保存**，使用 Windows 为您账户提供的保护机制（DPAPI）。

## 它会接触电脑上的什么

| | |
|---|---|
| **读取** | 您打开的项目、您添加的 Ren'Py 文件夹（版本、文档和命令列表），以及您导入的文件。当您按下添加 Ren'Py 文件夹的按钮时，它会在您的项目旁边、“文档”、“下载”、“桌面”和您自己的用户文件夹中，以及各驱动器的根目录和那里的几个常见文件夹（如 Games 和 Program Files）中，查找名称里带有 "renpy" 的文件夹。 |
| **写入** | 您改动的脚本、您保存的声音、视频和图片以及导入的文件（在打开的项目内）；保存到您所选位置的台词文件；新项目；上述它自己的文件夹。 |
| **删除** | 您从项目中移除的文件会在询问后移到回收站。 |
| **启动** | 您自己的 Ren'Py：当您按下 **▶ 运行**、请求 Ren'Py 检查、新建项目（菜单由 Ren'Py 生成）或打开其启动器时。小说本身就是程序：只运行您信任的人提供的项目和模板。 |
| **来自 aGoldenHub 的便条** | 应用运行期间，大约每秒两次查看它自己的 `Settings` 文件夹中是否有两个小便条文件：`quit.txt`，由 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) 在更新、卸载或关闭本应用之前留下，或由本应用的第二个副本在您选择其 **强制关闭** 时留下；以及 `raise.txt`，当您在 aGoldenHub 中点击已经打开的本应用时由它留下。应用会删除便条，不读取其内容。没有任何内容联网发送。 |
| **开始菜单项** | 应用第一次显示通知时，Windows 会为它建立一个开始菜单项。应用每次启动时都会检查该项（以及固定到任务栏的副本）是否打开您保留的 `.exe`，这样更新后图标和该项仍然有效。开始菜单中的其他内容不会被改动。 |
| **对 Windows 的更改** | 仅当您开启 *随 Windows 启动* 时：在您用户的启动列表中添加一项，关闭该选项时移除。 |
| **管理员权限** | 不需要。唯一的例外是下文的 **强制关闭**。 |

## 通过互联网发送什么

**自行发送：** 什么都不发。内置拼写检查器已关闭，因此也不会下载词典。

其他一切只在您使用相应功能时发生：

- **更新检查：** 当您按下 *检查更新* 时访问 `github.com`；如果开启了 *应用程序启动时检查更新*（默认关闭），则每次打开时访问。它绝不会自行安装，除非您开启 *当我按下检查更新时立即安装*（默认关闭）。
- **来自 GitHub 的模板：** 您搜索的词或指定的项目会发送到 `api.github.com`；随后从 GitHub 下载该项目。
- **Ren'Py 文档（如果您按下按钮在线读取）：** 其页面从 `www.renpy.org` 读取并保存。搜索在您的电脑上进行。
- **✨ 助手（当您使用时）：** 您的问题、打开的脚本、小说内容清单以及相关的 Ren'Py 文档部分会发送给您选择的 AI：`api.anthropic.com`（Claude）、`openrouter.ai`（OpenRouter）、您输入的地址（其他服务），或者不离开本机（这台电脑，`127.0.0.1:11434`）。**测试** 和 **刷新** 会向该服务请求模型列表。
- **备份到 WebDAV / Nextcloud（仅当您添加了该位置）：** 设置副本会连同您提供的用户名和应用密码发送到您输入的地址。
- **aGoldenHub 卡片和横条**（设置 → aGoldenHub；横条初始关闭）展示其他公开的 aGolden 应用。它们只是普通链接：在您点击之前不会加载或发送任何内容。

以上就是代码中的全部地址，再加上您自己输入的地址。除了在您向助手提问时把打开的脚本发给您选择的 AI 之外，您的小说绝不会被上传。没有账户、没有广告、没有数据分析，也没有日志服务器。

## 弹窗和命令窗口

提问和消息使用应用自己的弹窗；只有选择文件或文件夹时使用 Windows 自己的窗口。**独立窗口** 会为预览额外打开一个窗口；它随应用一起关闭。命令窗口只在安装更新时出现（Windows 自带的命令提示符等待应用关闭，放入新版本，重新打开应用，然后自行关闭），以及在危险区域中执行 **重置应用** / **卸载** 时出现。

**强制关闭**（在已有一个副本打开时又打开第二个副本时提供）：如果打开的那个副本以管理员身份运行而 Windows 拒绝关闭它，弹窗会说明情况并先征求您的同意。只有在选择 **是** 之后，应用才会启动一次 Windows PowerShell，向 Windows 请求管理员权限（Windows 会显示它自己的询问）并关闭那个副本；不会运行其他任何东西。

<a id="checking-it-yourself"></a>

## 自行检查

- **代码：** 应用运行的一切都在本仓库中（`desktop/` 和 `web/`）。
- **由 GitHub 构建：** 每个版本都由 GitHub Actions 在 GitHub 自己的机器上根据这些代码生成（[`.github/workflows/build.yml`](.github/workflows/build.yml)）；没有任何内容是手动上传的。每个版本都注明提交，并链接到对应的构建。
- **签名证明：** GitHub 会签署一份记录，说明每个文件由哪次构建生成。使用 [GitHub CLI](https://cli.github.com)：
  ```
  gh attestation verify aGoldenNovelMaker.exe -R SirGoldenTaco/agoldennovelmaker-public
  ```
- **SHA-256 和 VirusTotal：** 每个版本都列出文件的 SHA-256，并链接其 VirusTotal 扫描结果（约 70 个杀毒引擎）。
- **自己构建：** fork 本仓库并运行 *Build apps* 工作流，或在您的电脑上（Node.js 22）：
  ```
  cd desktop
  xcopy /E /I ..\web web
  npm install
  npm run dist
  ```

## 移除应用

> ⚠️ **重置应用** 和 **卸载** 无法撤销：它们会删除应用的设置和您的 AI 密钥。**您的小说绝不会被触碰。**

**在应用内：** 设置 → **危险区域**（深红色，打开前处于折叠状态）。按按钮 3 次，然后应用
会再询问一次，并准确显示哪些会删除、哪些会保留；除非您选择“是”，否则什么都不会发生。

- **重置应用** 会清空它的 `Settings` 文件夹并重新打开应用。
- **卸载** 会移除它的 `Settings` 和 `bin`、快捷方式以及随 Windows 启动项，然后告诉您 .exe 在哪里。
  脚本、图片、声音和视频的较早副本以及您的模板文件夹会保留，除非您勾选 **同时删除我保存的文件**（初始未勾选）。

**手动：** 关闭应用（包括从托盘关闭），删除您放置位置的 `aGoldenNovelMaker.exe`，然后删除 `C:\Users\<you>\aGolden\aGoldenNovelMaker`。
如果您开启过 *随 Windows 启动*，请先关闭它。

## 说明

- 这还是一个年轻的应用。在您珍视的小说上试用之前，请先保留项目副本（或使用 Git）。
- 场景和界面由本应用绘制，接近 Ren'Py 的效果，但并非由 Ren'Py 本身绘制：**▶ 运行** 显示真实效果。由 Python 代码在小说运行时构建的界面无法绘制，会保持代码形式。
- 只有 Ren'Py 能播放的视频（例如 `.avi` 和 `.mpg`）会列出来，但无法在这里显示或修改。
- 目前还没有 Linux、Mac 或手机版本。
- 内置的代码编辑器是 [CodeMirror 5](https://codemirror.net/5/)（MIT 许可证，见 `web/vendor/codemirror-LICENSE.txt`）。Kirill Live 的 [Tuesday JS](https://kirill-live.itch.io/tuesday-js) 展示了故事树可以有多好用；这里没有使用它的任何代码。
- 这是一个业余项目，按原样提供，不附带任何担保。
- 发现了 bug？[提交 issue](../../issues/new/choose)（请勿在其中写入个人信息）。安全问题？参见 [SECURITY.md](.github/SECURITY.md)。在应用中：**设置 → 提出建议或报告错误**（会打开此页面；应用本身不发送任何内容）。

## 更新内容

参见 [CHANGELOG.md](CHANGELOG.md)。每个版本还会列出自上一版本以来改动过的文件。

## 许可证

[MIT](LICENSE)。

## 关于

一款 Windows 上的 Ren'Py 视觉小说制作工具：故事树、积木和代码、场景、角色、界面、动效、声音、视频、构建规则和翻译。它直接编辑您自己的 .rpy 脚本。无需账户，不做任何追踪。
