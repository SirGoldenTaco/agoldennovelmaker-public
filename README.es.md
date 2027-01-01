<!-- source-sha256: b613fac279102fba26424d733a41e602d8ba98536c1cc7b49c874dec8f527d97 -->
> Esta página se tradujo automáticamente y puede contener errores. La página en inglés es la referencia: [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenNovelMaker" width="100%"></p>

# aGoldenNovelMaker

Crea novelas visuales con [Ren'Py](https://www.renpy.org), en Windows: la historia como árbol, como bloques o como código, con la escena al lado. Tu novela sigue siendo un proyecto de Ren'Py normal: simples archivos `.rpy` que Ren'Py y cualquier editor también abren.

Gratis y de código abierto. Las descargas las compila GitHub a partir del código de este repositorio, y puedes comprobarlo tú mismo (consulta [Comprobarlo tú mismo](#checking-it-yourself)).

No la hace el equipo de Ren'Py, y Ren'Py no viene incluido: necesitas el propio Ren'Py (gratis, en [renpy.org](https://www.renpy.org)) para ejecutar y compilar tu novela.

## Idiomas

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 idiomas: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 y 繁體中文. Todos menos el inglés se tradujeron con una IA (Claude) y después
se revisaron con un script, no con hablantes nativos: puede que algunas líneas suenen un poco rígidas. Se agradecen las correcciones (abre una incidencia).

La aplicación se abre en el idioma de tu dispositivo cuando lo tiene, y en inglés en caso contrario. **Ajustes → Idioma** lo cambia en cualquier
momento. Todos los textos están en la propia aplicación (`web/lang/`): nada se traduce en línea y no se descarga nada. Los nombres,
las líneas y los archivos de tu novela nunca se traducen.

## Agradecimientos especiales

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): cerebro humano, pruebas e ideas
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): cerebro humano, pruebas e ideas
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): la idea de esta aplicación, su nombre y la lista de lo que tenía que hacer
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): cerebro humano, pruebas e ideas

## Vista previa

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/novelmaker-tree-dark.png"><img src="docs/screenshots/novelmaker-tree-dark.png" width="420" alt="La historia como árbol"></a><br><b>La historia como árbol</b></td><td align="center" valign="top"><a href="docs/screenshots/novelmaker-blocks-dark.png"><img src="docs/screenshots/novelmaker-blocks-dark.png" width="420" alt="La misma historia como bloques"></a><br><b>La misma historia como bloques</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/novelmaker-screens-dark.png"><img src="docs/screenshots/novelmaker-screens-dark.png" width="420" alt="Pantallas"></a><br><b>Pantallas</b></td><td align="center" valign="top"><a href="docs/screenshots/novelmaker-characters-light.png"><img src="docs/screenshots/novelmaker-characters-light.png" width="420" alt="Personajes (tema claro)"></a><br><b>Personajes (tema claro)</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/novelmaker-transforms-dark.png"><img src="docs/screenshots/novelmaker-transforms-dark.png" width="420" alt="Transformaciones"></a><br><b>Transformaciones</b></td><td align="center" valign="top"><a href="docs/screenshots/novelmaker-languages-dark.png"><img src="docs/screenshots/novelmaker-languages-dark.png" width="420" alt="Idiomas de la novela"></a><br><b>Idiomas de la novela</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/novelmaker-audio-dark.png"><img src="docs/screenshots/novelmaker-audio-dark.png" width="420" alt="Audio"></a><br><b>Audio</b></td><td align="center" valign="top"><a href="docs/screenshots/novelmaker-video-dark.png"><img src="docs/screenshots/novelmaker-video-dark.png" width="420" alt="Vídeo"></a><br><b>Vídeo</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/novelmaker-build-dark.png"><img src="docs/screenshots/novelmaker-build-dark.png" width="420" alt="Crear juego"></a><br><b>Crear juego</b></td><td align="center" valign="top"><a href="docs/screenshots/novelmaker-code-dark.png"><img src="docs/screenshots/novelmaker-code-dark.png" width="420" alt="Código, con selector de color"></a><br><b>Código, con selector de color</b></td></tr>
</table>

<sub>Las capturas son de la propia aplicación con una novela inventada, “Harbour Lights”.</sub>

## Primer inicio

La primera vez que la abres (y una vez tras una actualización), un breve **Iniciar configuración** repasa cada ajuste, una pantalla a la vez. Nada cambia a menos que lo modifiques; **Omitir la configuración** deja todo como está.

Después abre un proyecto que ya tengas (la carpeta que tiene dentro una carpeta `game`), crea uno nuevo, o pulsa **Probar la novela de ejemplo** para echar antes un vistazo en una historia corta inventada. Para ejecutar tu novela, y para que la aplicación sepa exactamente qué puede hacer tu versión, añade tu carpeta de Ren'Py: **Ajustes → Ren'Py**. Ahí aparecen las que encuentra en tu PC, se llame como se llame la carpeta (`renpy-8.3.3-sdk`, …), o eliges `renpy.exe` tú mismo.

## Qué hace

- **La historia, de tres maneras:** **Árbol** (una tarjeta con imagen para cada línea, ramas para cada opción; Mayús + rueda del ratón amplía, arrastrar con el botón central lo mueve a cualquier sitio, **Ajustar** muestra todo el ancho), **Bloques** (un bloque de color por línea, con listas donde elegir) y **Código** (colores, un cuadrado con su color delante de cada código de color y un selector al hacer clic, plegado, buscar y reemplazar, sugerencias con Ctrl + Espacio). Son el mismo archivo: un cambio en una se ve en las otras. Los archivos se abren en pestañas, y **Todos los archivos como mapa** muestra cómo se llevan unos scripts a otros. La vista de código sugiere todos los nombres de la documentación de Ren'Py que encajan donde estás, con lo que va entre sus paréntesis.
- **La escena al lado:** lo que ve el lector en esa línea, en el cuadro de texto, las fuentes y los botones de opción de tu propio juego, con sus tintes (`matrixcolor`), desenfoque y shaders. Cambia quién habla y qué dice, añade o quita personajes, y ajusta para cada uno cómo entra, dónde se coloca y cómo sale. **Abrir aparte** la abre en su propia ventana al tamaño real del juego, y va siguiendo mientras escribes. También se ven las imágenes laterales, los bocadillos, la señal de clic para continuar, los shaders de texto y el cuadro de `renpy.input`.
- **Personajes:** todos los creados con `Character()`: nombre, color, sus imágenes y dónde hablan.
- **Imágenes:** cada imagen y animación (`image`), reproducida tal como se mueve. Las imágenes por capas (`layeredimage`) muestran sus aspectos, listos para probar.
- **Valores:** cada `define`, `default` y `persistent`, y dónde se usa.
- **Pantallas:** los menús `screen` dibujados con el aspecto propio de tu juego: las fuentes, tamaños y colores de `gui.rpy`, y las imágenes de botones y marcos de su carpeta `gui`. Arrastra un elemento, cambia sus ajustes o añade uno. **Mostrarla como** prueba cada `if` de la pantalla, y **Abrir aparte** también funciona aquí. Las flechas del teclado mueven un elemento en pasos pequeños. **▶** reproduce los movimientos de sus elementos, para ver dónde acaba cada uno. La imagen se amplía y se arrastra como el árbol. Una parte arrastrada se ajusta al centro, a los bordes y a las otras partes, y un clic la alinea. Ctrl + clic elige varias partes para moverlas, alinearlas y repartirlas juntas. Haz clic en una parte para ver los colores, la fuente y el tamaño de `gui.rpy` que usa, y cámbialos ahí mismo. **Estilos** muestra los valores `style` que hay detrás de una parte, también los de una sola línea como `style window is default`; puedes cambiarlos o añadir otros. Mantén Mayús y señala un botón para ver su imagen, colores, texto de ayuda y movimiento al pasar el ratón. **Captura**, o F12, guarda la imagen que ves aquí o en la historia como PNG al tamaño real del juego, en la carpeta que elijas. **Añadir un elemento  → Zona de ratón** pone un `mousearea`, un lugar que muestra otra pantalla mientras el ratón está dentro: arrástralo, cambia su tamaño por la esquina y mantén Shift encima para ver aparecer esa pantalla.
- **Tus propias teclas:** **Ajustes → Teclas** muestra qué hace cada tecla; haz clic en una para cambiarla.
- **Transformaciones:** movimientos, paso a paso, probados en una imagen tuya, también los que se ejecutan una sola vez o solo al pasar el ratón por encima. **Normal**, **On show** y **On hide** se reproducen y editan por separado, y un clic añade el que falta.
- **Audio:** escucha cada sonido y velo como una onda. Conserva, recorta, silencia o funde una parte; hazlo más fuerte o más suave, más rápido o más lento, haz que dé la vuelta sin salto, mete otro sonido dentro o ponle uno encima. Guarda como `.ogg` o `.wav`.
- **Vídeo:** reproduce cada vídeo fotograma a fotograma. Conserva una parte, recorta los bordes, gíralo, cambia su tamaño, velocidad y sonido, fúndelo o guarda un momento como imagen. Guarda como `.webm`.
- **Idiomas:** la carpeta `tl` de tu novela como lista: tu línea a la izquierda, la traducción a la derecha, y lo que aún falta.
- **Tu novela en cifras:** palabras, tiempo de lectura, opciones y finales, quién habla cuánto y los archivos que ningún script nombra (en el menú del proyecto).
- **Buscar en todos los scripts** (Ctrl + Mayús + F): cada lugar aparece en una lista antes de que cambie nada, y **Reemplazar todo** se deshace en un solo paso con **Deshacer**. Puede buscar solo en lo que se lee y no toca tus traducciones. Los lugares que desmarques quedan como están.
- **El diálogo como archivo:** las líneas de todos o de un personaje, como texto o como tabla (`.csv`), para actores de voz o para repasarlo (en el menú del proyecto). Una tabla corregida puede volver a los scripts: antes se muestra cada línea cambiada.
- **Revisión de voces:** qué líneas tienen archivo de voz, cuáles no y qué archivos faltan, personaje por personaje (en el menú del proyecto).
- **Crear juego:** lo que entra en el juego terminado: `build.classify`, `build.archive` y `build.documentation` como listas que cambias y ordenas. Para cada archivo muestra a dónde va y qué regla lo decidió. Después el propio lanzador de Ren'Py crea el juego.
- **Tu versión de Ren'Py:** lee la versión del proyecto o de tu carpeta de Ren'Py y marca, con la línea, lo que esa versión todavía no puede hacer. Por ejemplo, `while` funciona en la historia pero nunca dentro de un `screen`, y Ren'Py 7 usa Python 2.7.
- **Cuando Ren'Py informa de un error:** la aplicación lee los propios `traceback.txt` y `errors.txt` de Ren'Py, dice con palabras sencillas qué falló y abre la línea. Si usas el asistente, con una pulsación le preguntas por el error.
- **▶ Ejecutar** inicia la novela con tu Ren'Py, **Ejecutar desde aquí** la inicia en la línea en la que estás, y la comprobación propia de Ren'Py (lint) se puede pedir desde la lista de problemas.
- **Proyectos nuevos** a partir de la plantilla de la aplicación, de tu propia carpeta de plantilla, de GitHub (escribe `name/project`, o busca) o de un `.zip` que tengas. Los programas que haya dentro de una plantilla (`.exe`, `.bat` y similares) se dejan fuera.
- **La documentación de Ren'Py** junto a tu historia, con búsqueda: desde tu carpeta de Ren'Py, o leída una vez de renpy.org cuando pulsas el botón.
- **Cuidadosa con tus archivos:** solo se escriben las líneas que cambias; los comentarios, las líneas vacías y los finales de línea se quedan. Los cambios se guardan aproximadamente un segundo después, **Deshacer** retrocede paso a paso en todos los archivos, y se conserva una copia anterior de cada script, sonido y vídeo cambiado por cada día. Si otro programa cambió un archivo que tú también cambiaste, la aplicación pregunta. Las imágenes de `game/gui` se guardan cada vez que una cambia; **Copias anteriores** recupera una o todas.
- **Varias novelas a la vez:** **+** o Ctrl + T abre otra pestaña en la misma ventana, cada una con su novela, su deshacer y su vista previa.
- **Guardar a tu manera:** un botón **Guardar**, y **Ajustes → Guardado** para elegir cuándo guarda sola: un momento después de cada cambio, cada ciertos minutos o nunca. El texto sin guardar y la lista de novelas abiertas se conservan en la carpeta `Settings` de la aplicación, en este PC; tras un fallo o un corte de luz ofrece **Restaurar** o **Empezar de nuevo**.
- **Versión de tu novela:** marca una beta, una alfa o una demo (`1.0.1d`), y puede subir sola (desactivado).
- **✨ Asistente (opcional, desactivado):** responde preguntas sobre tu script y sugiere cambios. Cada cambio se muestra primero y lo revisa el propio lector de scripts de la aplicación; no entra nada antes de que pulses **Insertarlo**. Quién responde lo eliges tú: **Claude** (tu propia clave, `api.anthropic.com`), **OpenRouter** (tu propia clave, `openrouter.ai`; los modelos gratuitos los ejecutan proveedores que pueden conservar lo que envías, y la tarjeta lo dice), **Otro servicio** (cualquier dirección y clave compatibles con OpenAI que escribas) o **En este PC** (Ollama en `127.0.0.1:11434`: nada sale de tu equipo).
- **La IA se queda fuera de la vista hasta que la quieras.** Ajustes → **Mostrar funciones de IA** empieza desactivado: hasta que lo actives, nunca se envía nada a una IA.
- **Copia de seguridad (opcional, desactivada):** copias de los ajustes de esta aplicación en los lugares que elijas: una carpeta (también sirven las de OneDrive, Google Drive y Dropbox), una memoria USB o WebDAV / Nextcloud (una dirección que escribes). Tus claves solo van en una copia si la bloqueas con una contraseña (AES-256-GCM). Tus novelas no van en ella: guarda tus propias copias.
- **Ajustes → Registros:** la aplicación guarda una lista corta de sus propios errores solo en este equipo (`Settings\logs\errors.txt`, 512 KB como máximo); no se envía nada.
- **Tu aspecto:** temas Claro, Oscuro y AMOLED, tamaño del texto, movimiento, opciones de la bandeja e *Iniciar con Windows*, todo desactivado.
- **Bloqueo de la app (opcional, desactivado):** un PIN, un patrón o una contraseña antes de que se abra la aplicación, o Windows Hello o una clave de acceso. Oculta lo que hay en la aplicación; no cifra tus archivos. El PIN nunca se guarda, solo una huella suya de cálculo lento.

**Todo empieza desactivado.** Cada interruptor de Ajustes está desactivado la primera vez que la abres, y la aplicación no se conecta a internet hasta que pulses algo. El tema sigue el ajuste claro / oscuro de tu dispositivo hasta que elijas uno.

## Descargar y ejecutar

### Windows 10 / 11 (64 bits)
1. Descarga **`aGoldenNovelMaker.exe`** de la [última versión publicada](https://github.com/SirGoldenTaco/agoldennovelmaker-public/releases/latest).
2. Ejecútalo. No hay que instalar nada.
3. El archivo no está firmado (eso cuesta dinero cada año), así que Windows puede decir *“Windows protegió su PC”*: haz clic en **Más información → Ejecutar de todas formas**. Para asegurarte de que el archivo se compiló de verdad con este código, consulta [Comprobarlo tú mismo](#checking-it-yourself).

El .exe funciona desde cualquier carpeta en la que lo pongas, y puedes moverlo cuando quieras.

## Dónde guarda las cosas

- **Tus novelas** se quedan donde están. Las nuevas van a `Documents\Ren'Py projects`, o a una carpeta que elijas.
- **Las cosas de la aplicación** están en una sola carpeta de tu cuenta de Windows, `C:\Users\<you>\aGolden\aGoldenNovelMaker`:
  - `Settings`: sus ajustes, los proyectos que abriste últimamente, tus claves de IA si añades alguna, su lista de errores, la documentación de Ren'Py si la hiciste leer de renpy.org, y lo que no estaba guardado al cerrarse.
  - `Files`: las copias anteriores de tus scripts, sonidos y vídeos (una por día) y de las imágenes de `game/gui` (cada vez que una cambia), tu propia carpeta de plantilla y la última comprobación de Ren'Py.
  - `bin`: un pequeño programa auxiliar si la aplicación lo necesita (se comprueba con su SHA-256 antes de cada inicio).
- **Las claves (tus claves de IA) se guardan cifradas** con la protección propia de Windows para tu cuenta (DPAPI).

## Qué toca en tu PC

| | |
|---|---|
| **Lee** | El proyecto que abres, la carpeta de Ren'Py que añades (su versión, su documentación y su lista de comandos) y los archivos que traes. Cuando pulsas el botón para añadir una carpeta de Ren'Py, busca carpetas con "renpy" en el nombre junto a tu proyecto, en Documentos, Descargas, Escritorio y tu propia carpeta, y en la raíz de tus unidades y en algunas carpetas habituales de ellas (como Games y Program Files). |
| **Escribe** | Los scripts que cambias, los sonidos, vídeos e imágenes que guardas y los archivos que traes, dentro del proyecto abierto; el archivo del diálogo, donde elijas; proyectos nuevos; su propia carpeta de arriba. |
| **Borra** | Los archivos que quitas de un proyecto van a la Papelera de reciclaje, después de una pregunta. |
| **Inicia** | Tu propio Ren'Py, cuando pulsas **▶ Ejecutar**, pides la comprobación de Ren'Py, creas un proyecto nuevo (Ren'Py crea sus menús) o abres su lanzador. Una novela es un programa: ejecuta solo proyectos y plantillas de gente en la que confíes. |
| **Notas de aGoldenHub** | Mientras la aplicación está en marcha, busca unas dos veces por segundo dos pequeños archivos de nota en su propia carpeta `Settings`: `quit.txt`, que deja [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) antes de actualizar, desinstalar o cerrar la aplicación, o una segunda copia de esta aplicación cuando eliges **Forzar el cierre**, y `raise.txt`, que deja aGoldenHub cuando haces clic allí en la aplicación y ya está abierta. La aplicación borra la nota y no lee nada de ella. No sale nada a internet. |
| **Entrada del menú Inicio** | Windows recibe una para la aplicación la primera vez que muestra un aviso. En cada inicio la aplicación comprueba que esa entrada (y una copia anclada a la barra de tareas) abra el `.exe` que usted conserva, para que su icono y la entrada sigan funcionando después de una actualización. No se toca nada más del menú Inicio. |
| **Cambios en Windows** | Solo si activas *Iniciar con Windows*: una entrada en la lista de inicio de tu usuario, que se quita cuando lo desactivas. |
| **Permisos de administrador** | No hacen falta. La única excepción es **Forzar el cierre**, más abajo. |

## Qué envía por internet

**Por sí sola:** nada. El corrector ortográfico integrado está desactivado, así que tampoco se descarga ningún diccionario.

Todo lo demás ocurre solo cuando usas la función:

- **Búsqueda de actualizaciones:** `github.com`, cuando pulsas *Buscar actualizaciones*, o cada vez que se abre si activas *Buscar actualizaciones al abrir la aplicación* (desactivado). Nunca instala por su cuenta, salvo que actives *Instalar inmediatamente cuando presione Buscar actualizaciones* (desactivado).
- **Plantillas de GitHub:** las palabras que buscas, o el proyecto que nombras, van a `api.github.com`; después el proyecto se descarga de GitHub.
- **La documentación de Ren'Py, si pulsas el botón para leerla en línea:** sus páginas se leen de `www.renpy.org` y se guardan. La búsqueda en ellas se hace en tu PC.
- **✨ Asistente, cuando lo usas:** tu pregunta, el script abierto, una lista de lo que hay en tu novela y las partes de la documentación de Ren'Py que encajan van a la IA que elegiste: `api.anthropic.com` (Claude), `openrouter.ai` (OpenRouter), la dirección que escribiste (Otro servicio), o a ningún sitio fuera de este equipo (En este PC, `127.0.0.1:11434`). **Probar** y **Actualizar** piden a ese servicio su lista de modelos.
- **Copia de seguridad en WebDAV / Nextcloud (solo si añades ese lugar):** la copia de los ajustes va a la dirección que escribiste, con el nombre de usuario y la contraseña de aplicación que diste.
- **La tarjeta y la barra de aGoldenHub** (Ajustes → aGoldenHub; la barra está desactivada al principio) muestran otras aplicaciones públicas de aGolden. Son enlaces normales: no se carga ni se envía nada hasta que haces clic en uno.

Esa es la lista completa de direcciones del código, junto con las que escribes tú. Tu novela nunca se sube, salvo el script abierto a la IA que elegiste cuando preguntas al asistente. No hay cuenta, ni anuncios, ni estadísticas de uso ni servidor de registros.

## Ventanas emergentes y ventanas de comandos

Las preguntas y los mensajes son las ventanas propias de la aplicación; solo elegir un archivo o una carpeta usa la ventana de Windows. **Abrir aparte** abre una ventana más para la vista previa; se cierra con la aplicación. Una ventana de comandos aparece solo mientras se instala una actualización (el símbolo del sistema de Windows espera a que la aplicación se cierre, coloca la versión nueva, la vuelve a abrir y se cierra), y para **Restablecer la app** / **Desinstalar** en la Zona de peligro.

**Forzar el cierre** (se ofrece cuando abres una segunda copia mientras ya hay una abierta): si la copia abierta se ejecuta como administrador y Windows se niega a cerrarla, una ventana lo dice y pregunta primero. Solo después de **Sí** la aplicación inicia Windows PowerShell una vez para pedir a Windows permisos de administrador (Windows muestra su propia pregunta) y cerrar esa copia; no se ejecuta nada más.

<a id="checking-it-yourself"></a>

## Comprobarlo tú mismo

- **El código:** todo lo que ejecuta la aplicación está en este repositorio (`desktop/` y `web/`).
- **Compilado por GitHub:** cada versión la hace GitHub Actions a partir de este código ([`.github/workflows/build.yml`](.github/workflows/build.yml)), en las máquinas de GitHub; no se sube nada a mano. Cada versión nombra el commit y enlaza la compilación exacta.
- **Atestaciones firmadas:** GitHub firma un registro de qué compilación creó cada archivo. Con la [CLI de GitHub](https://cli.github.com):
  ```
  gh attestation verify aGoldenNovelMaker.exe -R SirGoldenTaco/agoldennovelmaker-public
  ```
- **SHA-256 y VirusTotal:** cada versión indica el SHA-256 del archivo y enlaza su análisis de VirusTotal (unos 70 motores antivirus).
- **Compílalo tú mismo:** haz un fork del repositorio y ejecuta el workflow *Build apps*, o en tu PC (Node.js 22):
  ```
  cd desktop
  xcopy /E /I ..\web web
  npm install
  npm run dist
  ```

## Quitarla

> ⚠️ **Restablecer la app** y **Desinstalar** no se pueden deshacer: borran los ajustes de la aplicación y tus claves de IA. **Tus novelas no se tocan nunca.**

**Desde la aplicación:** Ajustes → **Zona de peligro** (rojo oscuro, plegada hasta que la abres). Pulsa un botón 3 veces; después la aplicación
pregunta una vez más y muestra exactamente qué se va y qué se queda; no pasa nada a menos que digas Sí.

- **Restablecer la app** vacía su carpeta `Settings` y la vuelve a abrir.
- **Desinstalar** quita sus carpetas `Settings` y `bin`, sus accesos directos y el inicio con Windows, y después te dice dónde está el .exe.
  Las copias anteriores de tus scripts, imágenes, sonidos y vídeos y tu carpeta de plantilla se quedan, salvo que marques **Borrar también mis archivos guardados** (sin marcar al principio).

**A mano:** ciérrala (también desde la bandeja), borra `aGoldenNovelMaker.exe` de donde lo pusieras y después `C:\Users\<you>\aGolden\aGoldenNovelMaker`.
Si activaste *Iniciar con Windows*, desactívalo primero.

## Notas

- Todavía es una aplicación joven. Guarda una copia de tu proyecto (o usa Git) antes de probarla en una novela que te importe.
- Las escenas y las pantallas las dibuja esta aplicación, de forma parecida a Ren'Py pero no el propio Ren'Py: **▶ Ejecutar** muestra lo real. Las pantallas que el código Python construye mientras la novela se ejecuta no se pueden dibujar; se quedan como código.
- Los vídeos que solo Ren'Py puede reproducir (como `.avi` y `.mpg`) aparecen en la lista, pero no se pueden mostrar ni cambiar aquí.
- Todavía no hay versión para Linux, Mac ni teléfono.
- El editor de código que lleva dentro es [CodeMirror 5](https://codemirror.net/5/) (licencia MIT, consulta `web/vendor/codemirror-LICENSE.txt`). [Tuesday JS](https://kirill-live.itch.io/tuesday-js), de Kirill Live, demostró lo bueno que es un árbol de historia; aquí no hay nada de su código.
- Un proyecto por afición, ofrecido tal cual, sin garantía.
- ¿Encontraste un error? [Abre una incidencia](../../issues/new/choose) (sin incluir datos personales). ¿Un problema de seguridad? Consulta [SECURITY.md](.github/SECURITY.md). En la app: **Ajustes → Proponer una idea o informar de un error** (abre esta página; la app no envía nada).

## Qué ha cambiado

Consulta [CHANGELOG.md](CHANGELOG.md). Cada versión también enumera los archivos cambiados desde la anterior.

## Licencia

[MIT](LICENSE).

## Acerca de

Un creador de novelas visuales para Ren'Py en Windows: árbol de la historia, bloques y código, escenas, personajes, pantallas, transformaciones, sonidos, vídeos, reglas de compilación y traducciones. Edita tus propios scripts .rpy. Sin cuenta, sin rastreo.
