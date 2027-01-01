<!-- source-sha256: b613fac279102fba26424d733a41e602d8ba98536c1cc7b49c874dec8f527d97 -->
> Esta página foi traduzida automaticamente e pode conter erros. A página em inglês é a referência: [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenNovelMaker" width="100%"></p>

# aGoldenNovelMaker

Cria visual novels com [Ren'Py](https://www.renpy.org), no Windows: a história como árvore, como blocos ou como código, com a cena ao lado. A sua novel continua sendo um projeto Ren'Py comum: arquivos `.rpy` simples, que o Ren'Py e qualquer editor também abrem.

Gratuito e de código aberto. Os downloads são compilados pelo GitHub a partir do código deste repositório, e você pode conferir isso por conta própria (veja [Como conferir por conta própria](#checking-it-yourself)).

Não é feito pela equipe do Ren'Py, e o Ren'Py não vem dentro dele: você precisa do próprio Ren'Py (gratuito, em [renpy.org](https://www.renpy.org)) para executar e compilar a sua novel.

## Idiomas

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 idiomas: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 e 繁體中文. Todos, menos o inglês, foram traduzidos com uma IA (Claude) e depois
conferidos com um script, não por falantes nativos: algumas frases podem soar um pouco duras. Correções são bem-vindas (abra uma issue).

O app abre no idioma do seu dispositivo quando o tem, e em inglês caso contrário. **Configurações → Idioma** muda isso a
qualquer momento. Todos os textos estão no próprio app (`web/lang/`): nada é traduzido online e nada é baixado. Os nomes,
as falas e os arquivos da sua própria novel nunca são traduzidos.

## Agradecimentos especiais

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): cérebro humano, testes e ideias
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): cérebro humano, testes e ideias
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): a ideia deste app, o nome dele e a lista do que ele tinha que fazer
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): cérebro humano, testes e ideias

## Prévia

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/novelmaker-tree-dark.png"><img src="docs/screenshots/novelmaker-tree-dark.png" width="420" alt="A história como árvore"></a><br><b>A história como árvore</b></td><td align="center" valign="top"><a href="docs/screenshots/novelmaker-blocks-dark.png"><img src="docs/screenshots/novelmaker-blocks-dark.png" width="420" alt="A mesma história como blocos"></a><br><b>A mesma história como blocos</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/novelmaker-screens-dark.png"><img src="docs/screenshots/novelmaker-screens-dark.png" width="420" alt="Telas"></a><br><b>Telas</b></td><td align="center" valign="top"><a href="docs/screenshots/novelmaker-characters-light.png"><img src="docs/screenshots/novelmaker-characters-light.png" width="420" alt="Personagens (tema claro)"></a><br><b>Personagens (tema claro)</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/novelmaker-transforms-dark.png"><img src="docs/screenshots/novelmaker-transforms-dark.png" width="420" alt="Transformações"></a><br><b>Transformações</b></td><td align="center" valign="top"><a href="docs/screenshots/novelmaker-languages-dark.png"><img src="docs/screenshots/novelmaker-languages-dark.png" width="420" alt="Idiomas da novel"></a><br><b>Idiomas da novel</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/novelmaker-audio-dark.png"><img src="docs/screenshots/novelmaker-audio-dark.png" width="420" alt="Áudio"></a><br><b>Áudio</b></td><td align="center" valign="top"><a href="docs/screenshots/novelmaker-video-dark.png"><img src="docs/screenshots/novelmaker-video-dark.png" width="420" alt="Vídeo"></a><br><b>Vídeo</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/novelmaker-build-dark.png"><img src="docs/screenshots/novelmaker-build-dark.png" width="420" alt="Gerar jogo"></a><br><b>Gerar jogo</b></td><td align="center" valign="top"><a href="docs/screenshots/novelmaker-code-dark.png"><img src="docs/screenshots/novelmaker-code-dark.png" width="420" alt="Código, com seletor de cores"></a><br><b>Código, com seletor de cores</b></td></tr>
</table>

<sub>As capturas de tela são do próprio app com uma novel inventada, "Harbour Lights".</sub>

## Primeiro início

Na primeira vez que você o abre (e uma vez depois de uma atualização), uma breve **Iniciar configuração** passa por todas as configurações, uma tela por vez. Nada muda a menos que você mude; **Pular a configuração inicial** deixa tudo como está.

Depois abra um projeto que você já tem (a pasta que tem uma pasta `game` dentro) crie um novo ou pressione **Experimentar a novel de exemplo** para antes dar uma olhada em uma história curta inventada. Para executar a sua novel, e para o app saber exatamente o que a sua versão consegue fazer, adicione a sua pasta do Ren'Py: **Configurações → Ren'Py**. Ali aparecem as que o app encontra no seu PC, seja qual for o nome da pasta (`renpy-8.3.3-sdk`, …), ou você mesmo escolhe o `renpy.exe`.

## O que ele faz

- **História, de três jeitos:** **Árvore** (um cartão com imagem para cada fala, ramos para cada escolha; Shift + roda do mouse amplia, arrastar com o botão do meio a move para qualquer lugar, **Ajustar** mostra toda a largura), **Blocos** (um bloco colorido por linha, com listas para escolher) e **Código** (cores, um quadrado da cor antes de cada código de cor com um seletor ao clicar, recolhimento, localizar e substituir, sugestões com Ctrl + Space). São o mesmo arquivo: uma mudança em um aparece nos outros. Os arquivos abrem em abas, e **Todos os arquivos como um mapa** mostra como os scripts levam uns aos outros. A visão de código sugere todos os nomes da documentação do Ren'Py que cabem onde você está, com o que vai entre os parênteses.
- **A cena ao lado:** o que o leitor vê naquela linha, na caixa de texto, nas fontes e nos botões de escolha do seu próprio jogo, com as tonalidades (`matrixcolor`), o desfoque e os shaders dele. Mude quem fala e o que diz, adicione ou remova personagens, e defina para cada um como entra, onde fica e como sai. **Abrir à parte** abre a cena em uma janela própria no tamanho real do jogo, e ela acompanha enquanto você escreve. As imagens laterais, os balões de fala, o sinal de clicar para continuar, os shaders de texto e a caixa do `renpy.input` também aparecem.
- **Personagens:** todos os criados com `Character()`: nome, cor, as imagens deles e onde falam.
- **Imagens:** cada imagem e animação (`image`), reproduzida como se move. As imagens em camadas (`layeredimage`) mostram as suas aparências, prontas para testar.
- **Valores:** cada `define`, `default` e `persistent`, e onde é usado.
- **Telas:** os menus `screen`, desenhados com o visual do seu próprio jogo: as fontes, os tamanhos e as cores de `gui.rpy`, e as imagens de botões e molduras da pasta `gui` dele. Arraste uma parte, mude as configurações dela ou adicione uma. **Mostrar como** testa cada `if` da tela, e **Abrir à parte** também funciona aqui. As setas do teclado movem uma parte em passos pequenos. **▶** reproduz os movimentos das partes, para ver onde cada uma termina. A imagem amplia e se arrasta como a árvore. Uma parte arrastada se encaixa no meio, nas bordas e nas outras partes, e um clique a alinha. Ctrl + clique escolhe várias partes, para mover, alinhar e distribuir todas juntas. Clique em uma parte para ver as cores, a fonte e o tamanho de `gui.rpy` que ela usa, e mude-os ali mesmo. **Estilos** mostra os valores `style` por trás de uma parte, também os de uma só linha como `style window is default`; você pode mudá-los ou adicionar outros. Segure Shift e aponte para um botão para ver a imagem, as cores, a dica e o movimento dele sob o mouse. **Captura**, ou F12, salva a imagem que você vê aqui ou na história como PNG no tamanho real do jogo, em uma pasta à sua escolha. **Adicionar parte  → Área do mouse** coloca um `mousearea`, um lugar que mostra outra tela enquanto o mouse está dentro: arraste, mude o tamanho pelo canto e segure Shift em cima para ver essa tela aparecer.
- **Suas próprias teclas:** **Configurações → Teclas** mostra o que cada tecla faz; clique em uma para mudá-la.
- **Transformações:** movimentos, passo a passo, testados em uma imagem sua, também os que rodam só uma vez ou só quando o mouse está em cima. **Normal**, **On show** e **On hide** são tocados e editados separadamente, e um clique adiciona o que falta.
- **Áudio:** ouça cada som e veja-o como uma onda. Mantenha, recorte, silencie ou aplique um fade em um trecho; deixe mais alto ou mais baixo, mais rápido ou mais lento, faça-o dar a volta sem salto, coloque outro som dentro dele ou sobreponha um. Salva como `.ogg` ou `.wav`.
- **Vídeo:** reproduza cada vídeo quadro a quadro. Mantenha um trecho, corte as bordas, gire, mude o tamanho, a velocidade e o som, aplique um fade ou salve um momento como imagem. Salva como `.webm`.
- **Idiomas:** a pasta `tl` da sua novel como lista: a sua fala à esquerda, a tradução à direita e o que ainda falta.
- **Seu romance em números:** palavras, tempo de leitura, escolhas e finais, quem fala quanto e os arquivos que nenhum script cita (no menu do projeto).
- **Procurar em todos os scripts** (Ctrl + Shift + F): cada lugar aparece em uma lista antes de qualquer mudança, e **Substituir tudo** volta em um só passo com **Desfazer**. Pode procurar só no que se lê e não mexe nas suas traduções. Os lugares que você desmarcar ficam como estão.
- **Os diálogos em um arquivo:** as falas de todos ou de um personagem, como texto ou tabela (`.csv`), para dubladores ou para reler (no menu do projeto). Uma tabela corrigida pode voltar para os scripts: antes, cada fala mudada é mostrada.
- **Verificação de vozes:** quais falas têm arquivo de voz, quais não têm e quais arquivos estão ausentes, personagem por personagem (no menu do projeto).
- **Gerar jogo:** o que entra no jogo pronto: `build.classify`, `build.archive` e `build.documentation` como listas que você altera e coloca em ordem. Para cada arquivo, mostra para onde ele vai e qual regra decidiu isso. Depois o próprio launcher do Ren'Py cria o jogo.
- **A sua versão do Ren'Py:** ele lê a versão no projeto ou na sua pasta do Ren'Py e marca, com a linha, o que essa versão ainda não consegue fazer. Por exemplo, `while` funciona na história, mas nunca dentro de uma `screen`, e o Ren'Py 7 usa o Python 2.7.
- **Quando o Ren'Py informa um erro:** o app lê os arquivos `traceback.txt` e `errors.txt` do próprio Ren'Py, diz em palavras simples o que deu errado e abre a linha. Se você usa o assistente, um clique pergunta a ele sobre o erro.
- **▶ Executar** inicia a novel com o seu Ren'Py, **Executar daqui** a inicia na linha em que você está, e a verificação do próprio Ren'Py (lint) pode ser pedida na lista de problemas.
- **Novos projetos** a partir do modelo do próprio app, da sua própria pasta de modelo, do GitHub (digite `name/project` ou pesquise) ou de um `.zip` que você tenha. Programas dentro de um modelo (`.exe`, `.bat` e semelhantes) ficam de fora.
- **A documentação do Ren'Py** ao lado da sua história, com pesquisa: da sua pasta do Ren'Py, ou lida uma vez de renpy.org quando você pressiona o botão.
- **Cuidadoso com os seus arquivos:** só as linhas que você muda são gravadas; comentários, linhas vazias e finais de linha continuam. As mudanças são salvas cerca de um segundo depois, **Desfazer** volta passo a passo em todos os arquivos, e uma cópia anterior de cada script, som e vídeo alterado é guardada por dia. Se outro programa alterou um arquivo que você também alterou, o app pergunta. As imagens de `game/gui` são guardadas cada vez que uma muda; **Cópias anteriores** traz de volta uma ou todas.
- **Várias novels ao mesmo tempo:** **+** ou Ctrl + T abre outra aba na mesma janela, cada uma com sua novel, seu desfazer e sua prévia.
- **Salvar do seu jeito:** um botão **Salvar**, e **Configurações → Salvamento** para escolher quando ele salva sozinho: um instante depois de cada mudança, a cada tantos minutos ou nunca. O texto não salvo e a lista de novels abertas ficam na pasta `Settings` do app, neste PC; depois de uma falha ou queda de energia, ele oferece **Restaurar** ou **Começar do zero**.
- **Versão da sua novel:** marca uma beta, uma alpha ou uma demo (`1.0.1d`), e pode contar sozinha (desativado).
- **✨ Assistente (opcional, desativado):** responde perguntas sobre o seu script e sugere mudanças. Cada mudança é mostrada antes e conferida pelo leitor de scripts do próprio app; nada entra antes de você pressionar **Inserir**. Quem responde é escolha sua: **Claude** (a sua própria chave, `api.anthropic.com`), **OpenRouter** (a sua própria chave, `openrouter.ai`; os modelos gratuitos são executados por provedores que podem guardar o que você envia, e o cartão avisa isso), **Outro serviço** (qualquer endereço compatível com OpenAI e a chave que você digitar) ou **Neste PC** (Ollama em `127.0.0.1:11434`: nada sai do seu computador).
- **A IA fica fora de vista até você querer.** Configurações → **Mostrar recursos de IA** começa desativado: até você ativar, nada é enviado a uma IA.
- **Backup (opcional, desativado):** cópias das configurações deste app nos lugares que você escolher: uma pasta (pastas do OneDrive, Google Drive e Dropbox também funcionam), um pen drive ou WebDAV / Nextcloud (um endereço que você digita). As suas chaves só entram em uma cópia quando você a protege com uma senha (AES-256-GCM). As suas novels não estão nela: guarde as suas próprias cópias delas.
- **Configurações → Registros:** o app mantém uma lista curta dos próprios erros somente neste computador (`Settings\logs\errors.txt`, no máximo 512 KB); nada é enviado.
- **A sua aparência:** temas Claro, Escuro e AMOLED, tamanho do texto, movimento, opções de bandeja e *Iniciar com o Windows*, tudo desativado.
- **Bloqueio do app (opcional, desativado):** um PIN, um padrão ou uma senha antes de o app abrir, ou o Windows Hello ou uma chave de acesso. Ele esconde o que está no app; não criptografa seus arquivos. O PIN nunca é guardado, só uma impressão dele, lenta de calcular.

**Tudo começa desativado.** Todas as chaves em Configurações estão desligadas na primeira vez que você abre, e o app não acessa a internet até você pressionar algo. O tema segue a configuração claro / escuro do seu dispositivo até você escolher um.

## Baixar e executar

### Windows 10 / 11 (64 bits)
1. Baixe o **`aGoldenNovelMaker.exe`** na [versão mais recente](https://github.com/SirGoldenTaco/agoldennovelmaker-public/releases/latest).
2. Execute. Não há nada para instalar.
3. O arquivo não tem assinatura de código (isso custa dinheiro todo ano), então o Windows pode dizer *"O Windows protegeu o computador"*: clique em **Mais informações → Executar assim mesmo**. Para ter certeza de que o arquivo foi mesmo compilado a partir deste código, veja [Como conferir por conta própria](#checking-it-yourself).

O .exe roda em qualquer pasta em que você o colocar, e você pode movê-lo quando quiser.

## Onde ele guarda as coisas

- **As suas novels** ficam onde estão. As novas vão para `Documents\Ren'Py projects`, ou para uma pasta que você escolher.
- **As coisas do próprio app** ficam em uma pasta da sua conta do Windows, `C:\Users\<you>\aGolden\aGoldenNovelMaker`:
  - `Settings`: as configurações dele, os projetos que você abriu recentemente, as suas chaves de IA se você adicionar alguma, a lista de erros, a documentação do Ren'Py se você mandou lê-la de renpy.org, e o que ainda não estava salvo quando ele foi fechado.
  - `Files`: as cópias anteriores dos seus scripts, sons e vídeos (uma por dia) e das imagens de `game/gui` (cada vez que uma muda), a sua própria pasta de modelo e a última verificação do Ren'Py.
  - `bin`: um pequeno programa auxiliar, se o app precisar (conferido pelo SHA-256 antes de cada início).
- **As chaves (as suas chaves de IA) são guardadas criptografadas** com a proteção do próprio Windows para a sua conta (DPAPI).

## Em que ele mexe no seu PC

| | |
|---|---|
| **Lê** | O projeto que você abre, a pasta do Ren'Py que você adiciona (a versão, a documentação e a lista de comandos) e os arquivos que você traz. Quando você pressiona o botão para adicionar uma pasta do Ren'Py, ele procura pastas com "renpy" no nome ao lado do seu projeto, em Documentos, Downloads, Área de Trabalho e na sua própria pasta, e na raiz das suas unidades e em algumas pastas comuns ali (como Games e Program Files). |
| **Grava** | Os scripts que você altera, os sons, vídeos e imagens que você salva e os arquivos que você traz, dentro do projeto aberto; o arquivo dos diálogos, onde você escolher; novos projetos; a própria pasta acima. |
| **Apaga** | Os arquivos que você remove de um projeto vão para a Lixeira, depois de uma pergunta. |
| **Inicia** | O seu próprio Ren'Py, quando você pressiona **▶ Executar**, pede a verificação do Ren'Py, cria um novo projeto (o Ren'Py cria os menus dele) ou abre o launcher dele. Uma novel é um programa: só execute projetos e modelos de pessoas em quem você confia. |
| **Recados do aGoldenHub** | Enquanto o app está em execução, ele procura, cerca de duas vezes por segundo, dois pequenos arquivos de recado na própria pasta `Settings`: `quit.txt`, deixado pelo [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) antes de atualizar, desinstalar ou fechar o app, ou por uma segunda cópia deste app quando você escolhe o **Forçar o fechamento** dela, e `raise.txt`, deixado pelo aGoldenHub quando você clica no app lá enquanto ele já está aberto. O app apaga o recado e não lê nada dele. Nada vai para a internet. |
| **Entrada no menu Iniciar** | O Windows recebe uma para o aplicativo na primeira vez que ele mostra um aviso. A cada início, o aplicativo verifica se essa entrada (e uma cópia fixada na barra de tarefas) abre o `.exe` que você guarda, para que o ícone e a entrada continuem funcionando depois de uma atualização. Nada mais no menu Iniciar é alterado. |
| **Mudanças no Windows** | Somente se você ativar *Iniciar com o Windows*: uma entrada na lista de inicialização do seu usuário, removida quando você desativa. |
| **Direitos de administrador** | Não são necessários. A única exceção é **Forçar o fechamento**, abaixo. |

## O que ele envia pela internet

**Por conta própria:** nada. O corretor ortográfico embutido está desativado, então nenhum dicionário é baixado também.

Todo o resto acontece somente quando você usa o recurso:

- **Verificação de atualizações:** `github.com`, quando você pressiona *Verificar atualizações*, ou a cada vez que o app abre, se você ativar *Verificar atualizações ao abrir o app* (desativado). Ele nunca instala sozinho, a menos que você ative *Instalar automaticamente quando eu clicar em Verificar atualizações* (desativado).
- **Modelos do GitHub:** as palavras que você pesquisa, ou o projeto que você indica, vão para `api.github.com`; depois o projeto é baixado do GitHub.
- **Documentação do Ren'Py, se você pressionar o botão para lê-la online:** as páginas são lidas de `www.renpy.org` e guardadas. A pesquisa nelas acontece no seu PC.
- **✨ Assistente, quando você o usa:** a sua pergunta, o script aberto, uma lista do que há na sua novel e as partes da documentação do Ren'Py que se encaixam vão para a IA que você escolheu: `api.anthropic.com` (Claude), `openrouter.ai` (OpenRouter), o endereço que você digitou (Outro serviço) ou para lugar nenhum fora deste computador (Neste PC, `127.0.0.1:11434`). **Testar** e **Atualizar** pedem a esse serviço a lista de modelos.
- **Backup para WebDAV / Nextcloud (somente se você adicionar esse lugar):** a cópia das configurações vai para o endereço que você digitou, com o nome de usuário e a senha de app que você informou.
- **O cartão e a barra do aGoldenHub** (Configurações → aGoldenHub; a barra começa desativada) mostram outros apps aGolden públicos. São links simples: nada é carregado nem enviado até você clicar em um.

Essa é a lista completa dos endereços no código, junto com os que você mesmo digita. A sua novel nunca é enviada, exceto o script aberto para a IA que você escolheu quando você pergunta ao assistente. Não há conta, anúncios, análise de uso nem servidor de registros.

## Janelas pop-up e janelas de comando

As perguntas e mensagens são pop-ups do próprio app; somente a escolha de um arquivo ou pasta usa a janela do próprio Windows. **Abrir à parte** abre uma janela extra para a prévia; ela se fecha com o app. Uma janela de comando só aparece enquanto uma atualização é instalada (o prompt de comando do próprio Windows espera o app fechar, coloca a nova versão no lugar, abre-a novamente e se fecha), e para **Redefinir o app** / **Desinstalar** na Zona de perigo.

**Forçar o fechamento** (oferecido quando você abre uma segunda cópia enquanto outra já está aberta): se a cópia aberta roda como administrador e o Windows se recusa a fechá-la, um pop-up avisa isso e pergunta antes. Somente depois de **Sim** o app inicia o Windows PowerShell uma vez para pedir ao Windows direitos de administrador (o Windows mostra a própria pergunta) e fechar essa cópia; nada mais é executado.

<a id="checking-it-yourself"></a>

## Como conferir por conta própria

- **O código:** tudo o que o app executa está neste repositório (`desktop/` e `web/`).
- **Compilado pelo GitHub:** cada versão é feita pelo GitHub Actions a partir deste código ([`.github/workflows/build.yml`](.github/workflows/build.yml)), nas máquinas do próprio GitHub; nada é enviado à mão. Cada versão informa o commit e tem o link da compilação exata.
- **Atestados assinados:** o GitHub assina um registro de qual compilação criou cada arquivo. Com o [GitHub CLI](https://cli.github.com):
  ```
  gh attestation verify aGoldenNovelMaker.exe -R SirGoldenTaco/agoldennovelmaker-public
  ```
- **SHA-256 e VirusTotal:** cada versão lista o SHA-256 do arquivo e tem o link da análise no VirusTotal (cerca de 70 mecanismos antivírus).
- **Compile você mesmo:** faça um fork do repositório e execute o workflow *Build apps*, ou no seu PC (Node.js 22):
  ```
  cd desktop
  xcopy /E /I ..\web web
  npm install
  npm run dist
  ```

## Como remover

> ⚠️ **Redefinir o app** e **Desinstalar** não podem ser desfeitos: apagam as configurações do app e as suas chaves de IA. **As suas novels nunca são tocadas.**

**Pelo app:** Configurações → **Zona de perigo** (vermelho-escuro, recolhida até você abrir). Pressione um botão 3 vezes, então o app
pergunta mais uma vez e mostra exatamente o que sai e o que fica; nada acontece a menos que você diga Sim.

- **Redefinir o app** esvazia a pasta `Settings` dele e o abre novamente.
- **Desinstalar** remove `Settings` e `bin`, os atalhos e a inicialização com o Windows, e depois diz onde está o .exe.
  As cópias anteriores dos seus scripts, imagens, sons e vídeos e a sua pasta de modelo ficam, a menos que você marque **Apagar também meus arquivos salvos** (desmarcado no começo).

**À mão:** feche-o (também pela bandeja), apague o `aGoldenNovelMaker.exe` onde quer que você o tenha colocado e depois `C:\Users\<you>\aGolden\aGoldenNovelMaker`.
Se você ativou *Iniciar com o Windows*, desative primeiro.

## Observações

- Ainda é um app novo. Guarde uma cópia do seu projeto (ou use Git) antes de experimentá-lo em uma novel importante para você.
- As cenas e telas são desenhadas por este app, de forma parecida com o Ren'Py, mas não pelo próprio Ren'Py: **▶ Executar** mostra o resultado de verdade. Telas que o código Python monta enquanto a novel roda não podem ser desenhadas; elas continuam como código.
- Vídeos que só o Ren'Py consegue reproduzir (como `.avi` e `.mpg`) aparecem na lista, mas não podem ser mostrados nem alterados aqui.
- Ainda não há versão para Linux, Mac ou celular.
- O editor de código interno é o [CodeMirror 5](https://codemirror.net/5/) (licença MIT, veja `web/vendor/codemirror-LICENSE.txt`). O [Tuesday JS](https://kirill-live.itch.io/tuesday-js), de Kirill Live, mostrou como uma árvore de história pode ser boa; nada do código dele está aqui.
- Um projeto de hobby, fornecido como está, sem garantia.
- Encontrou um erro? [Abra uma issue](../../issues/new/choose) (não coloque dados pessoais nela). Um problema de segurança? Veja [SECURITY.md](.github/SECURITY.md). No app: **Configurações → Sugerir uma ideia ou relatar um bug** (abre esta página; o app em si não envia nada).

## O que mudou

Veja [CHANGELOG.md](CHANGELOG.md). Cada versão também lista os arquivos alterados desde a anterior.

## Licença

[MIT](LICENSE).

## Sobre

Um criador de visual novels para Ren'Py no Windows: árvore da história, blocos e código, cenas, personagens, telas, transformações, sons, vídeos, regras de compilação e traduções. Ele edita os seus próprios scripts .rpy. Sem conta, sem rastreamento.
