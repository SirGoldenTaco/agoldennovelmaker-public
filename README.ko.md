<!-- source-sha256: b613fac279102fba26424d733a41e602d8ba98536c1cc7b49c874dec8f527d97 -->
> 이 페이지는 기계 번역되었으며 오류가 있을 수 있습니다. 영어 페이지가 기준입니다: [README.md](README.md)

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenNovelMaker" width="100%"></p>

# aGoldenNovelMaker

Windows에서 [Ren'Py](https://www.renpy.org)로 비주얼 노벨을 만듭니다. 스토리를 트리, 블록 또는 코드로 보고 그 옆에서 장면을 확인합니다. 소설은 평범한 Ren'Py 프로젝트 그대로입니다. Ren'Py와 어떤 편집기로도 열 수 있는 일반 `.rpy` 파일입니다.

무료이며 오픈소스입니다. 다운로드 파일은 이 저장소의 코드를 기반으로 GitHub에서 빌드되며, 직접 확인할 수 있습니다([직접 확인하기](#checking-it-yourself)).

Ren'Py 팀이 만든 것이 아니며 Ren'Py가 들어 있지도 않습니다. 소설을 실행하고 빌드하려면 Ren'Py 자체가 필요합니다(무료, [renpy.org](https://www.renpy.org)에서 받기).

## 언어

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15개 언어: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文, 繁體中文. 영어를 제외한 언어는 모두 AI(Claude)로 번역한 뒤
원어민이 아닌 스크립트로 검사했습니다. 일부 문장은 조금 어색할 수 있습니다. 수정 제안은 언제든 환영합니다(issue를 열어 주세요).

앱은 기기의 언어를 지원하면 그 언어로, 그렇지 않으면 영어로 열립니다. **설정 → 언어**에서 언제든지 바꿀 수
있습니다. 모든 글은 앱 안(`web/lang/`)에 있으며, 온라인에서 번역하거나 내려받는 것은 없습니다. 소설의
이름, 대사, 파일은 절대 번역되지 않습니다.

## 특별히 감사한 분들

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): 인간의 두뇌, 테스트와 아이디어
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): 인간의 두뇌, 테스트와 아이디어
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): 이 앱의 아이디어와 이름, 해야 할 기능의 목록
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): 인간의 두뇌, 테스트와 아이디어

## 미리 보기

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/novelmaker-tree-dark.png"><img src="docs/screenshots/novelmaker-tree-dark.png" width="420" alt="트리로 본 스토리"></a><br><b>트리로 본 스토리</b></td><td align="center" valign="top"><a href="docs/screenshots/novelmaker-blocks-dark.png"><img src="docs/screenshots/novelmaker-blocks-dark.png" width="420" alt="같은 스토리를 블록으로"></a><br><b>같은 스토리를 블록으로</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/novelmaker-screens-dark.png"><img src="docs/screenshots/novelmaker-screens-dark.png" width="420" alt="스크린"></a><br><b>스크린</b></td><td align="center" valign="top"><a href="docs/screenshots/novelmaker-characters-light.png"><img src="docs/screenshots/novelmaker-characters-light.png" width="420" alt="캐릭터 (밝은 테마)"></a><br><b>캐릭터 (밝은 테마)</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/novelmaker-transforms-dark.png"><img src="docs/screenshots/novelmaker-transforms-dark.png" width="420" alt="트랜스폼"></a><br><b>트랜스폼</b></td><td align="center" valign="top"><a href="docs/screenshots/novelmaker-languages-dark.png"><img src="docs/screenshots/novelmaker-languages-dark.png" width="420" alt="소설의 언어"></a><br><b>소설의 언어</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/novelmaker-audio-dark.png"><img src="docs/screenshots/novelmaker-audio-dark.png" width="420" alt="오디오"></a><br><b>오디오</b></td><td align="center" valign="top"><a href="docs/screenshots/novelmaker-video-dark.png"><img src="docs/screenshots/novelmaker-video-dark.png" width="420" alt="동영상"></a><br><b>동영상</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/novelmaker-build-dark.png"><img src="docs/screenshots/novelmaker-build-dark.png" width="420" alt="빌드"></a><br><b>빌드</b></td><td align="center" valign="top"><a href="docs/screenshots/novelmaker-code-dark.png"><img src="docs/screenshots/novelmaker-code-dark.png" width="420" alt="코드, 색 선택기 포함"></a><br><b>코드, 색 선택기 포함</b></td></tr>
</table>

<sub>스크린샷은 가상의 소설 "Harbour Lights"를 연 실제 앱 화면입니다.</sub>

## 처음 실행

처음 열 때(그리고 업데이트 후 한 번), 짧은 **설정 시작** 과정이 모든 설정을 한 화면씩 안내합니다. 직접 바꾸지 않으면 아무것도 바뀌지 않으며, **설정 시작 건너뛰기**를 누르면 모든 것이 그대로 유지됩니다.

그런 다음 이미 있는 프로젝트(`game` 폴더가 들어 있는 폴더)를 열거나, 새로 만들거나, **예제 소설 사용해 보기**를 눌러 지어낸 짧은 이야기로 먼저 둘러보세요. 소설을 실행하고 앱이 사용 중인 버전에서 정확히 무엇이 되는지 알게 하려면 Ren'Py 폴더를 추가하세요: **설정 → Ren'Py**. 폴더 이름이 무엇이든(`renpy-8.3.3-sdk`, …) PC에서 찾은 것들을 목록으로 보여 주며, `renpy.exe`를 직접 고를 수도 있습니다.

## 하는 일

- **스토리를 세 가지 방식으로:** **트리**(대사마다 그림 카드, 선택지마다 분기; Shift + 마우스 휠로 확대/축소, 가운데 버튼으로 끌어 어디로든 이동, **맞추기**로 전체 너비 보기), **블록**(한 줄에 색 블록 하나, 목록에서 고르기), **코드**(색 구분, 색 코드 앞에 그 색의 네모와 누르면 열리는 색 선택기, 접기, 찾아 바꾸기, Ctrl + Space 자동 완성). 모두 같은 파일이라 한 곳을 바꾸면 다른 곳에도 나타납니다. 파일은 탭으로 열리며, **모든 파일을 지도로 보기**는 스크립트가 서로 어떻게 이어지는지 보여 줍니다. 코드 보기는 Ren'Py 문서에 있는 이름 중 지금 위치에 맞는 것을 모두, 괄호 안에 들어갈 내용과 함께 제안합니다.
- **옆에 있는 장면:** 독자가 해당 줄에서 보는 모습을 내 게임의 텍스트 상자, 글꼴, 선택지 버튼 그대로, 색조(`matrixcolor`), 흐림, 셰이더까지 함께 보여 줍니다. 말하는 사람과 대사를 바꾸고, 캐릭터를 추가하거나 빼고, 각자의 등장 방식, 서는 위치, 퇴장 방식을 설정합니다. **별도 창**을 누르면 게임의 실제 크기로 된 별도의 창에서 열리며, 글을 쓰는 대로 따라옵니다. 사이드 이미지, 말풍선, 클릭 대기 표시, 텍스트 셰이더, `renpy.input` 입력 칸도 보입니다.
- **캐릭터:** `Character()`로 만든 모든 인물의 이름, 색, 그림, 말하는 곳.
- **이미지:** 모든 그림과 애니메이션(`image`)을 움직이는 그대로 재생합니다. 레이어 이미지(`layeredimage`)는 여러 모습을 바로 시험해 볼 수 있습니다.
- **변수:** 모든 `define`, `default`, `persistent`와 사용 위치.
- **스크린:** `screen` 메뉴를 내 게임의 모습 그대로 그립니다. `gui.rpy`의 글꼴, 크기, 색과 게임의 `gui` 폴더에 있는 버튼 및 프레임 그림을 사용합니다. 부품을 끌고, 설정을 바꾸거나, 새로 추가하세요. **이렇게 보기**로 스크린의 각 `if`를 시험해 볼 수 있고, **별도 창**은 여기에서도 됩니다. 화살표 키로 부분을 조금씩 옮길 수 있습니다. **▶**로 각 부분의 움직임을 재생해 어디에 놓이는지 볼 수 있습니다. 그림도 트리처럼 확대/축소하고 끌어서 움직일 수 있습니다. 끌고 있는 부분은 가운데, 가장자리, 다른 부분에 달라붙고, 클릭 한 번으로 맞출 수 있습니다. Ctrl + 클릭으로 여러 부분을 골라 함께 움직이고, 맞추고, 간격을 고르게 할 수 있습니다. 부분을 클릭하면 사용하는 `gui.rpy`의 색, 글꼴, 크기가 보이고 바로 바꿀 수 있습니다. **스타일**에는 부분의 바탕이 되는 `style` 값이 나옵니다. `style window is default`처럼 한 줄짜리도 보이며, 바꾸거나 추가할 수 있습니다. Shift를 누른 채 버튼에 마우스를 올리면 그때의 그림, 색, 도움말, 움직임을 볼 수 있습니다. **스크린샷** 또는 F12를 누르면 여기나 스토리에 보이는 그림이 게임의 실제 크기 PNG로, 고른 폴더에 저장됩니다. **부품 추가  → 마우스 영역**은 `mousearea`를 넣습니다. 마우스가 안에 있는 동안 다른 화면을 보여 주는 자리입니다. 끌어서 옮기고, 모서리로 크기를 바꾸고, 그 위에서 Shift를 누르고 있으면 그 화면이 나타나는 것을 볼 수 있습니다.
- **나만의 키:** **설정 → 키**에서 각 키가 하는 일을 보고, 클릭해서 바꿀 수 있습니다.
- **트랜스폼:** 움직임을 단계별로 만들고 내 그림에 적용해 봅니다. 한 번만 실행되거나 마우스를 올렸을 때만 실행되는 움직임도 됩니다. **일반**, **On show**, **On hide**는 따로 재생하고 편집하며, 없는 것은 클릭 한 번으로 추가합니다.
- **오디오:** 모든 소리를 듣고 파형으로 봅니다. 일부를 남기거나, 잘라 내거나, 무음으로 만들거나, 페이드를 넣고, 더 크게 또는 작게, 더 빠르게 또는 느리게 만들고, 튀지 않고 반복되게 하고, 다른 소리를 끼워 넣거나 위에 겹칩니다. `.ogg` 또는 `.wav`로 저장합니다.
- **동영상:** 모든 동영상을 한 장면씩 재생합니다. 일부를 남기고, 가장자리를 잘라 내고, 돌리고, 크기·속도·소리를 바꾸고, 페이드를 넣거나, 한 순간을 그림으로 저장합니다. `.webm`으로 저장합니다.
- **언어:** 소설의 `tl` 폴더를 목록으로 봅니다. 왼쪽은 원래 대사, 오른쪽은 번역, 그리고 아직 빠진 것이 보입니다.
- **숫자로 보는 내 소설:** 단어 수, 읽는 시간, 선택지와 결말, 누가 얼마나 말하는지, 어떤 스크립트에도 이름이 없는 파일(프로젝트 메뉴).
- **모든 스크립트에서 찾기** (Ctrl + Shift + F): 바꾸기 전에 모든 위치를 목록으로 보여 주고, **모두 바꾸기**는 **실행 취소** 한 번으로 되돌립니다. 읽히는 글에서만 찾을 수도 있고, 번역은 건드리지 않습니다. 체크를 해제한 곳은 그대로 남습니다.
- **대사를 파일로:** 모두의 대사나 한 인물의 대사를 텍스트나 표(`.csv`)로 저장합니다. 성우에게 주거나 다시 읽어 볼 때 좋습니다(프로젝트 메뉴). 고친 표를 스크립트로 다시 가져올 수 있으며, 바뀌는 대사를 먼저 모두 보여 줍니다.
- **음성 확인:** 음성 파일이 있는 대사와 없는 대사, 빠진 파일을 인물별로 보여 줍니다(프로젝트 메뉴).
- **빌드:** 완성된 게임에 무엇이 들어갈지 정합니다. `build.classify`, `build.archive`, `build.documentation`을 목록으로 바꾸고 순서를 정합니다. 모든 파일에 대해 어디로 들어가는지, 어떤 규칙이 그렇게 정했는지 보여 줍니다. 그런 다음 Ren'Py 자체 런처가 게임을 만듭니다.
- **사용 중인 Ren'Py 버전:** 프로젝트나 Ren'Py 폴더에서 버전을 읽고, 그 버전에서 아직 안 되는 것을 줄과 함께 표시합니다. 예를 들어 `while`은 스토리에서는 되지만 `screen` 안에서는 절대 되지 않으며, Ren'Py 7은 Python 2.7을 실행합니다.
- **Ren'Py가 오류를 알릴 때:** 앱이 Ren'Py의 `traceback.txt`와 `errors.txt`를 읽고, 무엇이 잘못되었는지 쉬운 말로 알려 주며 그 줄을 엽니다. 도우미를 쓴다면 한 번 눌러 오류에 대해 물을 수 있습니다.
- **▶ 실행**은 사용자의 Ren'Py로 소설을 시작하고, **여기서부터 실행**은 지금 있는 줄에서 시작합니다. Ren'Py 자체 검사(lint)는 문제 목록에서 요청할 수 있습니다.
- **새 프로젝트**는 앱 자체 템플릿, 내 템플릿 폴더, GitHub(`name/project` 입력 또는 검색), 또는 가지고 있는 `.zip`에서 만듭니다. 템플릿 안의 프로그램(`.exe`, `.bat` 등)은 제외됩니다.
- **Ren'Py 문서**를 스토리 옆에서 검색할 수 있습니다. Ren'Py 폴더에서 읽거나, 버튼을 누르면 renpy.org에서 한 번 읽어 옵니다.
- **파일을 조심스럽게 다룹니다:** 바꾼 줄만 기록하며, 주석, 빈 줄, 줄 끝 문자는 그대로 남습니다. 변경은 약 1초 뒤에 저장되고, **실행 취소**는 모든 파일에 걸쳐 한 단계씩 되돌립니다. 바뀐 스크립트, 소리, 동영상마다 하루에 하나씩 이전 사본이 보관됩니다. 내가 바꾼 파일을 다른 프로그램도 바꿨다면 앱이 묻습니다. `game/gui`의 그림은 바뀔 때마다 보관되며, **이전 사본**에서 하나 또는 전부를 되돌립니다.
- **여러 소설을 동시에:** **+** 또는 Ctrl + T로 같은 창에 다른 탭을 엽니다. 탭마다 소설, 실행 취소, 미리보기가 따로 있습니다.
- **원하는 방식으로 저장:** **저장** 버튼과, 자동 저장 시점을 고르는 **설정 → 저장 방식**: 바꿀 때마다 잠시 뒤, 몇 분마다, 또는 안 함. 저장 안 된 글과 열린 소설 목록은 이 PC의 앱 `Settings` 폴더에 보관됩니다. 비정상 종료나 정전 뒤에는 **복원**하거나 **새로 시작**할 수 있습니다.
- **소설의 버전:** 베타, 알파, 데모 표시(`1.0.1d`)를 붙일 수 있으며 자동으로 올려 세기도 됩니다(꺼짐).
- **✨ 도우미(선택, 꺼짐):** 스크립트에 관한 질문에 답하고 변경을 제안합니다. 모든 변경은 먼저 보여 주고 앱의 스크립트 판독기로 검사하며, **넣기**를 누르기 전에는 아무것도 들어가지 않습니다. 누가 답할지는 직접 고릅니다: **Claude**(내 키, `api.anthropic.com`), **OpenRouter**(내 키, `openrouter.ai`; 무료 모델은 보낸 내용을 보관할 수 있는 업체가 운영하며 카드에 그 사실이 표시됩니다), **기타 서비스**(직접 입력한 OpenAI 호환 주소와 키), **이 PC에서**(`127.0.0.1:11434`의 Ollama: 컴퓨터 밖으로 아무것도 나가지 않습니다).
- **AI는 원하기 전에는 보이지 않습니다.** 설정 → **AI 기능 표시**는 처음에 꺼져 있으며, 켜기 전에는 AI에 아무것도 보내지 않습니다.
- **백업(선택, 꺼짐):** 이 앱의 설정 사본을 고른 곳에 저장합니다: 폴더(OneDrive, Google Drive, Dropbox 폴더도 가능), USB 메모리, 또는 WebDAV / Nextcloud(직접 입력한 주소). 키는 암호로 잠근 경우에만 사본에 들어갑니다(AES-256-GCM). 소설은 포함되지 않으니 직접 사본을 보관하세요.
- **설정 → 로그:** 앱은 자체 오류의 짧은 목록을 이 컴퓨터에만 보관합니다(`Settings\logs\errors.txt`, 최대 512 KB). 아무것도 보내지 않습니다.
- **모양:** 밝은, 어두운, AMOLED 테마, 글자 크기, 움직임, 트레이 옵션, *Windows 시작 시*. 모두 꺼져 있습니다.
- **앱 잠금(선택, 꺼짐):** 앱이 열리기 전에 PIN, 패턴, 비밀번호 또는 Windows Hello나 패스키를 묻습니다. 앱 안의 내용을 숨길 뿐 파일을 암호화하지는 않습니다. PIN 자체는 저장하지 않고, 계산이 느린 지문(해시)만 저장합니다.

**모든 것은 꺼진 상태로 시작합니다.** 처음 열면 설정의 모든 스위치가 꺼져 있고, 무언가를 누르기 전에는 앱이 인터넷에 연결하지 않습니다. 테마는 직접 고를 때까지 기기의 밝은 / 어두운 설정을 따릅니다.

## 내려받아 실행하기

### Windows 10 / 11 (64비트)
1. [최신 릴리스](https://github.com/SirGoldenTaco/agoldennovelmaker-public/releases/latest)에서 **`aGoldenNovelMaker.exe`** 를 내려받습니다.
2. 실행합니다. 설치할 것은 없습니다.
3. 파일에는 코드 서명이 없어서(매년 비용이 듭니다) Windows가 *"Windows의 PC 보호"* 를 표시할 수 있습니다. **추가 정보 → 실행**을 클릭하세요. 파일이 정말 이 코드로 빌드되었는지 확인하려면 [직접 확인하기](#checking-it-yourself)를 보세요.

.exe는 어느 폴더에 두어도 실행되며 언제든지 옮길 수 있습니다.

## 저장 위치

- **내 소설**은 있던 곳에 그대로 둡니다. 새 소설은 `Documents\Ren'Py projects` 또는 고른 폴더에 만들어집니다.
- **앱의 자체 데이터**는 Windows 계정의 폴더 하나 `C:\Users\<you>\aGolden\aGoldenNovelMaker`에 있습니다:
  - `Settings`: 설정, 최근에 연 프로젝트, 추가했다면 AI 키, 오류 목록, renpy.org에서 읽어 오게 했다면 Ren'Py 문서, 닫을 때 아직 저장되지 않았던 내용.
  - `Files`: 스크립트, 소리, 동영상의 이전 사본(하루에 하나), `game/gui` 그림의 이전 사본(바뀔 때마다), 내 템플릿 폴더, Ren'Py의 마지막 검사 결과.
  - `bin`: 앱에 필요할 때 쓰는 작은 도우미 프로그램(시작할 때마다 SHA-256과 대조합니다).
- **키(AI 키)는 암호화하여 보관합니다.** 계정에 대한 Windows 자체 보호 기능(DPAPI)을 사용합니다.

## PC에서 건드리는 것

| | |
|---|---|
| **읽기** | 연 프로젝트, 추가한 Ren'Py 폴더(버전, 문서, 명령 목록), 가져오는 파일. Ren'Py 폴더를 추가하는 버튼을 누르면, 이름에 "renpy"가 들어간 폴더를 프로젝트 옆, 문서, 다운로드, 바탕 화면, 사용자 폴더, 그리고 드라이브의 맨 위와 그곳의 몇몇 흔한 폴더(Games, Program Files 등)에서 찾습니다. |
| **쓰기** | 열린 프로젝트 안에서 바꾼 스크립트, 저장한 소리·동영상·그림, 가져온 파일, 고른 위치에 저장하는 대사 파일, 새 프로젝트, 위에 적은 자체 폴더. |
| **삭제** | 프로젝트에서 제거한 파일은 확인 질문 후 휴지통으로 갑니다. |
| **실행** | **▶ 실행**을 누르거나, Ren'Py 검사를 요청하거나, 새 프로젝트를 만들거나(Ren'Py가 메뉴를 만듭니다), 런처를 열 때 사용자의 Ren'Py를 실행합니다. 소설은 프로그램입니다. 믿을 수 있는 사람의 프로젝트와 템플릿만 실행하세요. |
| **aGoldenHub의 메모** | 앱이 실행되는 동안 자체 `Settings` 폴더에 있는 작은 메모 파일 두 개를 초당 두 번 정도 확인합니다. `quit.txt`는 앱을 업데이트, 제거, 종료하기 전에 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public)가 남기거나, 이 앱의 두 번째 복사본에서 **강제 종료**를 선택할 때 남깁니다. `raise.txt`는 앱이 이미 열려 있을 때 aGoldenHub에서 앱을 클릭하면 aGoldenHub가 남깁니다. 앱은 메모를 지우며 내용은 전혀 읽지 않습니다. 온라인으로 나가는 것은 없습니다. |
| **시작 메뉴 항목** | 앱이 처음 알림을 표시할 때 Windows에 이 앱의 항목이 하나 만들어집니다. 앱은 시작할 때마다 이 항목(및 작업 표시줄에 고정된 사본)이 보관 중인 `.exe`를 여는지 확인하므로 업데이트 후에도 아이콘과 항목이 제대로 작동합니다. 시작 메뉴의 다른 것은 건드리지 않습니다. |
| **Windows 변경** | *Windows 시작 시*를 켠 경우에만: 사용자의 시작 목록에 항목 하나를 추가하고, 끄면 삭제합니다. |
| **관리자 권한** | 필요하지 않습니다. 유일한 예외는 아래의 **강제 종료**입니다. |

## 인터넷으로 보내는 것

**스스로 보내는 것:** 없습니다. 내장 맞춤법 검사기는 꺼져 있어 사전도 내려받지 않습니다.

그 밖의 것은 해당 기능을 사용할 때만 일어납니다:

- **업데이트 확인:** *업데이트 확인*을 누를 때, 또는 *앱 실행 시 업데이트 확인*을 켠 경우(꺼짐) 열 때마다 `github.com`에 연결합니다. *업데이트 확인 버튼을 누르면 즉시 설치*를 켜지 않는 한(꺼짐) 스스로 설치하지 않습니다.
- **GitHub의 템플릿:** 검색하는 단어나 지정한 프로젝트 이름이 `api.github.com`으로 가며, 그다음 GitHub에서 프로젝트를 내려받습니다.
- **Ren'Py 문서(온라인으로 읽는 버튼을 누른 경우):** 페이지를 `www.renpy.org`에서 읽어 보관합니다. 검색은 PC에서 이루어집니다.
- **✨ 도우미를 사용할 때:** 질문, 열린 스크립트, 소설에 들어 있는 것의 목록, 관련된 Ren'Py 문서 부분이 고른 AI로 갑니다: `api.anthropic.com`(Claude), `openrouter.ai`(OpenRouter), 입력한 주소(기타 서비스), 또는 이 컴퓨터 밖으로는 나가지 않음(이 PC에서, `127.0.0.1:11434`). **테스트**와 **새로 고침**은 해당 서비스에 모델 목록을 요청합니다.
- **WebDAV / Nextcloud 백업(그 위치를 추가한 경우에만):** 설정 사본이 입력한 주소로, 지정한 사용자 이름과 앱 암호와 함께 전송됩니다.
- **aGoldenHub 카드와 바**(설정 → aGoldenHub; 바는 처음에 꺼져 있음)는 공개된 다른 aGolden 앱을 보여 줍니다. 단순한 링크이므로 클릭하기 전에는 아무것도 불러오거나 보내지 않습니다.

직접 입력하는 주소를 포함해, 코드에 있는 주소는 이것이 전부입니다. 도우미에게 물을 때 열린 스크립트가 고른 AI로 가는 것 외에는 소설이 업로드되지 않습니다. 계정, 광고, 분석, 로그 서버가 없습니다.

## 팝업과 명령 창

질문과 메시지는 앱 자체의 팝업이며, 파일이나 폴더를 고를 때만 Windows의 창을 사용합니다. **별도 창**은 미리 보기용 창을 하나 더 열며, 이 창은 앱과 함께 닫힙니다. 명령 창은 업데이트를 설치하는 동안(Windows 명령 프롬프트가 앱이 닫히기를 기다렸다가 새 버전을 배치하고 다시 연 뒤 스스로 닫힙니다)과 위험 구역의 **앱 초기화** / **제거**를 할 때만 나타납니다.

**강제 종료**(이미 열려 있는데 두 번째 복사본을 열 때 제안됨): 열린 복사본이 관리자 권한으로 실행 중이고 Windows가 종료를 거부하면, 팝업이 이를 알리고 먼저 묻습니다. **예**를 선택한 뒤에만 앱이 Windows PowerShell을 한 번 실행해 Windows에 관리자 권한을 요청하고(Windows 자체 확인 창이 뜹니다) 그 복사본을 닫습니다. 그 밖에는 아무것도 실행하지 않습니다.

<a id="checking-it-yourself"></a>

## 직접 확인하기

- **코드:** 앱이 실행하는 모든 것은 이 저장소에 있습니다(`desktop/`과 `web/`).
- **GitHub에서 빌드:** 모든 릴리스는 GitHub Actions가 이 코드([`.github/workflows/build.yml`](.github/workflows/build.yml))로 GitHub의 컴퓨터에서 만듭니다. 손으로 업로드하는 것은 없습니다. 각 릴리스에는 커밋이 적혀 있고 해당 빌드로 연결됩니다.
- **서명된 증명:** GitHub는 어떤 빌드가 각 파일을 만들었는지에 대한 기록에 서명합니다. [GitHub CLI](https://cli.github.com) 사용:
  ```
  gh attestation verify aGoldenNovelMaker.exe -R SirGoldenTaco/agoldennovelmaker-public
  ```
- **SHA-256과 VirusTotal:** 모든 릴리스에는 파일의 SHA-256이 적혀 있고 VirusTotal 검사 결과(약 70개 백신 엔진)로 연결됩니다.
- **직접 빌드:** 저장소를 포크해 *Build apps* 워크플로를 실행하거나, PC에서(Node.js 22):
  ```
  cd desktop
  xcopy /E /I ..\web web
  npm install
  npm run dist
  ```

## 삭제하기

> ⚠️ **앱 초기화**와 **제거**는 되돌릴 수 없습니다. 앱 설정과 AI 키가 삭제됩니다. **소설은 절대 건드리지 않습니다.**

**앱에서:** 설정 → **위험 구역**(짙은 빨간색이며 열기 전에는 접혀 있음). 버튼을 3번 누르면 앱이
한 번 더 물으며 무엇이 지워지고 무엇이 남는지 정확히 보여 줍니다. 예를 선택하지 않으면 아무 일도 일어나지 않습니다.

- **앱 초기화**는 `Settings` 폴더를 비우고 앱을 다시 엽니다.
- **제거**는 `Settings`와 `bin`, 바로 가기, Windows 시작 시 실행을 제거한 다음 .exe의 위치를 알려 줍니다.
  **저장한 파일도 삭제**를 선택하지 않으면(처음에는 선택 해제) 스크립트, 그림, 소리, 동영상의 이전 사본과 템플릿 폴더는 남습니다.

**직접 지우기:** 앱을 닫고(트레이에서도), 둔 곳의 `aGoldenNovelMaker.exe`를 삭제한 다음 `C:\Users\<you>\aGolden\aGoldenNovelMaker`를 삭제합니다.
*Windows 시작 시*를 켰다면 먼저 끄세요.

## 참고

- 아직 초기 단계의 앱입니다. 아끼는 소설에 써 보기 전에 프로젝트 사본을 보관하세요(또는 Git을 사용하세요).
- 장면과 스크린은 이 앱이 그리는 것으로, Ren'Py에 가깝지만 Ren'Py가 직접 그리는 것은 아닙니다. 실제 모습은 **▶ 실행**으로 확인하세요. 소설 실행 중에 Python 코드가 만드는 스크린은 그릴 수 없으며 코드로 남습니다.
- Ren'Py만 재생할 수 있는 동영상(`.avi`, `.mpg` 등)은 목록에는 나오지만 여기에서 보여 주거나 바꿀 수 없습니다.
- 아직 Linux, Mac, 휴대폰 버전은 없습니다.
- 내장 코드 편집기는 [CodeMirror 5](https://codemirror.net/5/)입니다(MIT 라이선스, `web/vendor/codemirror-LICENSE.txt` 참조). Kirill Live의 [Tuesday JS](https://kirill-live.itch.io/tuesday-js)는 스토리 트리가 얼마나 좋을 수 있는지 보여 주었습니다. 그 코드는 여기에 전혀 들어 있지 않습니다.
- 취미 프로젝트이며, 보증 없이 있는 그대로 제공합니다.
- 버그를 발견했나요? [issue를 열어 주세요](../../issues/new/choose)(개인 정보는 넣지 마세요). 보안 문제라면 [SECURITY.md](.github/SECURITY.md)를 참조하세요. 앱에서는 **설정 → 아이디어 제안 또는 버그 신고** (이 페이지가 열리며, 앱 자체는 아무것도 보내지 않습니다).

## 변경 사항

[CHANGELOG.md](CHANGELOG.md)를 참조하세요. 각 릴리스에는 이전 릴리스 이후 바뀐 파일 목록도 있습니다.

## 라이선스

[MIT](LICENSE).

## 소개

Windows용 Ren'Py 비주얼 노벨 제작 도구입니다. 스토리 트리, 블록과 코드, 장면, 캐릭터, 스크린, 트랜스폼, 소리, 동영상, 빌드 규칙, 번역을 다룹니다. 직접 가진 .rpy 스크립트를 편집합니다. 계정도 추적도 없습니다.
