# AGENDA TV GRAPHICS (Fase 1 + nueva versión)
1. Sube la carpeta a GitHub Pages (los módulos ES necesitan http/https).
2. Crea un proyecto Firebase con Realtime Database y pega tu config en `firebase-config.js`.
3. Reglas temporales de prueba: `{ "rules": { ".read": true, ".write": true } }` (se endurecerán en la Fase 6).
4. Panel: `/control/index.html`. OBS: Fuente de navegador con `/output/index.html`, 1920x1080, sin recargar nunca.
Sin `databaseURL` funciona en modo local (mismo navegador), solo para pruebas.

## Novedades
- **Elementos independientes**: cada texto, logo, forma o cintilla tiene su propia posición y tamaño; mover o agrandar uno no desplaza a los demás.
- **Texto grande**: tamaño máximo/mínimo, ancho y alto propios, varias líneas y ajuste automático (el texto se reduce hasta caber y nunca sale de su caja).
- **10 plantillas** de canal informativo (logo, subtítulo, categoría, noticia secundaria, cintilla…).
- **Logotipos**: subir PNG/JPG/WebP, cambiar, quitar, mover y redimensionar conservando proporciones (arrastrando en PREVIEW).
- **Cintilla**: noticias editables, movimiento continuo sin huecos, velocidad, dirección, colores, tipografía, altura/posición, separadores, pausa/reanudar y activar/ocultar EN VIVO (barra amarilla), independiente del titular.
- **Diseño**: añadir/duplicar/eliminar textos, imágenes, logos, formas y cintillas; guardar plantillas propias.
- **Titulares guardados** (sin categorías): guardar con nombre, editar, duplicar, eliminar, buscar y cargar; opcionalmente con todo su diseño y cintilla.
- Todo se sincroniza con `/program` en tiempo real, con fondo transparente. Datos nuevos: `/headlines` y `/templates`.
- Los datos antiguos de la Fase 1 (sin elementos) se ignoran y se sustituyen por plantillas nuevas.

## Animaciones, grupos y salida al aire
- **Entrada y salida** equivalentes (inversa por defecto o la que elijas), con 16 animaciones, dirección, duración, retardo y velocidad; por grupo completo o por elemento. Pruebas en PREVIEW: ▶ Entrada, ▶ Salida, ▶ Ambas, ⟲ Repetir.
- **Grupos**: Mayús + clic para multiselección; Agrupar, Desagrupar, Duplicar, Bloquear; mover y escalar con proporciones; doble clic entra en un grupo. **Alinear** y distribuir; flechas del teclado para ajuste fino.
- **Vista previa grande** (pestaña Diseño): botón «⤢ Ampliar»; Esc para cerrar.
- **Plantilla «En blanco»** (sin elementos) en Plantillas y botón «Empezar en blanco» en Diseño.
- **SALIDA AL AIRE**: un botón grande por gráfico (clic = mostrar y se pone en rojo; otro clic = ocultar). «+ Añadir gráfico» crea más (datos en `/slots`); se apilan en filas de tres.

## Cambios de la última versión
- **Capas**: la cintilla siempre va por encima; los demás gráficos entran y salen por detrás de ella, sin superponerse.
- **Switches** (pestaña propia): fila PROGRAMA (rojo, al aire) y fila PREVIEW (verde), con el nombre de cada gráfico.
- **Cintilla**: las noticias se pegan en un solo cuadro (separadas por Enter, | o •).
- **Diseño** reorganizado en tarjetas; sin iconos ni emojis en la interfaz.

## Última actualización
- **Switches** dentro de Operación, bajo los monitores: botón «Abrir switches» / «Cerrar switches» y «Añadir gráfico».
- **Empezar en blanco** crea un gráfico nuevo y vacío sin tocar el que estaba seleccionado.
- **Cintilla**: separación automática de noticias (Enter, |, • y fin de frase) con lista de las noticias detectadas.

## Versión 5
- **Diseño tiene su propio editor**: ya no se edita sobre PREVIEW. En la pestaña Diseño se ocultan los monitores PREVIEW y PROGRAMA y se muestra solo el editor, que enseña siempre el gráfico que estás editando aunque su switch esté apagado.
- **Corregido el bug del switch**: entrar a Diseño o editar allí ya no enciende el switch de PREVIEW ni abre el gráfico apagado.
- **Copiar y pegar**: botones Copiar / Pegar, clic derecho sobre el editor (Copiar, Pegar, Eliminar) y atajos Ctrl+C / Ctrl+V. Funciona con un elemento, varios o un grupo, y se puede pegar en otra fuente (cambia de fuente en «Editando» y pega).
- **Deshacer / Rehacer**: botones y atajos Ctrl+Z / Ctrl+Y (también Ctrl+Mayús+Z). Un arrastre o un rato escribiendo cuenta como un solo paso. Historial independiente por gráfico (hasta 100 pasos).
- **Textura**: formas y cuadros de texto admiten una imagen de relleno (Cargar textura / Quitar textura) con ajuste: rellenar, ajustar, estirar o mosaico.

## Versión 6 (limpieza y teléfono)
- **Diseño reordenado**: arriba solo «Editando» y la vista del editor; debajo van Añadir, Historial, Copiar y pegar y «Empezar en blanco». En pantallas grandes el editor queda a la izquierda y la lista de elementos, propiedades, grupos y alinear a la derecha (con su propio desplazamiento), así la página no se hace larga.
- **Se quitó la pestaña Animaciones**: todo está en Operación. Las opciones básicas siguen a la vista y las avanzadas (retardos, velocidad, por elemento) están en «Animación avanzada», plegada.
- **Se quitó la barra duplicada** de grupos y alinear que estaba sobre el editor (siguen en el panel derecho).
- **Teléfono**: menú superior con desplazamiento lateral, monitores lado a lado, columnas en una sola, botones y campos más grandes, y tirador y bordes de selección que se ven y se tocan bien aunque el editor sea pequeño. Mantener pulsado sobre un elemento abre el menú de copiar, pegar y eliminar.

## Versión 7 (Diseño como antes, pero más cómodo)
- **Todo vuelve abajo**: se quitó el panel pegado a la esquina derecha. Debajo del editor van Añadir, Historial y «Empezar en blanco», y más abajo Elementos, propiedades, Selección y grupos, Alinear, etc.
- **Editor fijo**: al hacer scroll el editor (con sus botones) se queda arriba y solo se desplazan los apartados de abajo.
- **Menú del clic derecho**: Copiar, Pegar, Eliminar y **Añadir**. Al pasar o tocar «Añadir» se abre otro menú al lado (como en Windows) con Texto, Logotipo, Imagen, Forma y Cintilla; el elemento nuevo aparece donde hiciste clic.
- **Se quitó la fila «Copiar y pegar»** de abajo (siguen el menú del clic derecho y Ctrl + C / Ctrl + V).
- **Varios gráficos abiertos a la vez**: en «Editando» (pestaña Diseño), tocar otro gráfico lo abre junto a los que ya estaban; se ven todos en el editor y puedes seleccionar y mover elementos de cualquiera (el que tocas pasa a ser el activo, en azul fuerte). Tocar el activo lo cierra.

## Versión 8
- **Quitar la selección**: clic en un espacio vacío del editor (o en el vacío de la lista de Elementos, o tecla Esc) deja todo sin seleccionar. Mayús + clic en vacío no la quita.
- **Elementos en cuadritos**: la lista pasa a cuadritos pequeños en varias columnas (cada uno con su tipo y nombre); los grupos van dentro de un recuadro punteado. Ya no hay que bajar para elegir un elemento.

## Versión 9
- **Orden de los switches**: arrastra un botón sobre otro, o usa «Antes» / «Después» en la lista de gráficos (dentro de «Abrir switches»). El orden se guarda en `/slotOrder` y también se aplica a «Editando».
- **Cintilla en Diseño**: al seleccionar una cintilla en el editor ahora aparecen sus noticias (texto), junto con movimiento, tipografía, colores, separador y etiqueta.
- **Tarjetas como cuadros**: las propiedades se acomodan en cuadros que se reparten el ancho disponible en vez de una columna larga.
- **Bordes completos**: el borde de selección y el cuadro de tamaño ya no se cortan cuando el elemento toca el límite del escenario en el editor.

## Versión 10
- **Corregido**: un elemento más grande que el escenario ya no se pinta encima de los botones y tarjetas ni tapa los clics. El editor recorta el contenido al escenario y deja solo un margen pequeño alrededor para ver completos el borde y el tirador.
- Si un elemento se sale del escenario, el tirador de tamaño se queda en la esquina visible, así siempre se puede reducir.

## Versión 11
- Si un elemento es más grande que el escenario, su borde de selección se recorta exactamente en el límite (ya no sobresale por los lados). El tirador y la etiqueta se quedan dentro de la parte visible.

## Versión 12
- **Corregido el tirador azul**: si un elemento está medio fuera del escenario, el tirador se ve en la esquina visible y ahora el cambio de tamaño parte desde ahí (antes partía de la esquina real, muy abajo, y por eso «subía todo lo bajado»).
- **Reloj** (Diseño → Añadir → Reloj): hora de República Dominicana (America/Santo_Domingo), se actualiza solo. Se elige «Hora y minutos» u «Hora, minutos y segundos», en formato de 12 horas (AM / PM) por defecto; se puede cambiar a 24 horas. Tiene tipografía, colores, fondo, textura y ajuste automático como un texto. Usa el reloj del equipo con la zona horaria de RD, así que el equipo debe tener la hora correcta.
- **Programas** (pestaña nueva): guarda todos los gráficos actuales de una vez (diseños, textos, logos, cintillas, relojes, nombres y orden de los switches) con un nombre. «Abrir» los carga todos; también Actualizar, Renombrar, Duplicar y Eliminar. Datos en `/programs`.
- **Renombrar gráficos**: botón «Renombrar» junto a «Editando» y cuadro editable en cada fila de la lista de switches. Funciona con todos, incluidos los tres integrados (se guardan en `/slotNames`).
- **Orden de los switches**: se quitaron «Antes» / «Después». Ahora se mantiene pulsada una fila y se arrastra hacia arriba o abajo (en el teléfono, desde las rayitas de la izquierda).
- **Imán** (Diseño): al mover o cambiar el tamaño, el elemento se pega a bordes y centros de los demás elementos (de los gráficos abiertos) y del escenario, con una línea guía magenta. Alt lo desactiva al arrastrar; también hay una casilla «Pegar a otros elementos».
- **Gotero**: botón «Gotero» junto a cada color. En Chrome y Edge usa el gotero del navegador (toma el color de cualquier punto de la pantalla); en otros navegadores se toca un elemento del editor y se copia su color. Esc cancela.
- **Cintilla, noticias una por una**: debajo del cuadro grande de texto, cada noticia detectada tiene su propio cuadro editable, con Subir, Bajar y Eliminar, y el botón «Añadir noticia». Al editar una noticia suelta, el cuadro grande pasa a una noticia por línea.

## Versión 13 (Programas con fuentes elegidas y botón Cerrar)
- **«Fuentes»** es ahora el nombre de la barra de arriba (antes «Editando») y se usa «fuente» en lugar de «gráfico» en los textos del panel. Los botones de los switches pasan a «Mostrar switches» / «Ocultar switches» para no confundirse con el nuevo «Cerrar».
- **Guardar programa**: escribes el nombre, pulsas «Guardar programa» y aparece una ventana para marcar **qué fuentes** se guardan (diseños, textos, logos, cintillas, relojes, nombre y orden de cada una). Al pulsar «Guardar», el programa se guarda y esas fuentes **se cierran**: salen de Operación, de PREVIEW y del aire. Las que no marcaste se quedan abiertas como estaban. Ya no se guarda todo de golpe.
- **Abrir**: recarga las fuentes guardadas **sumándolas** a las que ya tienes abiertas (ya no reemplaza todo). Si una fuente con el mismo nombre interno ya está abierta, se reemplaza por lo guardado y el aviso lo dice antes de abrir.
- **Cerrar** (junto a «Renombrar»): cierra todas las fuentes que están guardadas en algún programa y deja solo las que no están guardadas en ningún lado. Antes de cerrar avisa si hay cambios sin guardar o fuentes al aire. Se queda desactivado si no hay ninguna fuente guardada abierta.
- **Actualizar con lo abierto** (en cada programa): vuelve a guardar las fuentes de ese programa que tengas abiertas (las demás del programa se conservan sin tocar).
- También las tres fuentes integradas (Gráfico principal, Cintilla inferior, Nombre / cargo) se pueden cerrar y volver a abrir; se puede quedar sin ninguna fuente abierta y el panel lo indica. Datos nuevos: `/closedSlots` y `/openSources`.
- Los programas guardados con la versión 12 (que guardaban todo) se abren igual: traen todas sus fuentes.

## Versión 13b
- **Eliminar en todas las fuentes**: también las tres del inicio (Gráfico principal, Cintilla inferior, Nombre / cargo) tienen «Eliminar» en la lista de switches. Al eliminarlas salen de Operación y del aire; bajo la lista aparece «Restaurar … en blanco» para traerlas de nuevo.
- **Cada fuente vuelve a su lugar**: al guardar un programa (o eliminar una fuente) y volver a abrirla, ocupa la misma posición que tenía en los switches; ya no se va al final. El orden completo se guarda en `/slotOrder`.
- La pestaña **Diseño** ahora se llama **Editor**.

## Versión 13c
- **Avisos propios**: se quitaron las alertas del navegador (las ventanas de Chrome). Ahora los avisos, las confirmaciones (con botón rojo «Eliminar» cuando borra algo) y los cuadros para escribir nombres (nueva fuente, renombrar fuente o programa) son ventanas del propio panel. Enter acepta y Esc cancela.
- **Versión en los archivos** (`?v=13c`): los archivos del panel y de la salida llevan un número de versión para que el navegador no use copias viejas al subir una versión nueva. Al subir la siguiente, se cambia ese número.

## Versión 13d
- **Cintilla transparente**: en Cintilla (y en Editor al seleccionarla) el «Fondo de la cinta» tiene casilla: sin marcar queda transparente y solo se ven las letras. Lo mismo para el fondo de la etiqueta izquierda.
- **Empezar en blanco**: pide el nombre, crea la fuente vacía (sin plantilla) y la abre en Editor. El botón está en Editor y ahora también en Operación.
- Número de versión de los archivos: `?v=13e`.

## Versión 14 (Títulos, Marcador deportivo y Páginas por escena)
- **Títulos** (Operación → botón «Títulos», junto a «Mostrar switches»): lista de títulos por fuente. Se abre una fila de botones igual a la de los switches; un clic pone ese título (y su subtítulo, si la fuente tiene) en el gráfico. Si la fuente está **al aire**, el título cambia al instante en pantalla; si no, se ve en PREVIEW. Verde = título en PREVIEW, rojo = título al aire. Ya no hay que borrar el título anterior.
  - La **animación del texto** se elige en el mismo panel: desvanecer, subir, bajar, deslizar a la izquierda o a la derecha, desenfoque, zoom, barrido, máquina de escribir o sin animación, con su duración. Solo cambia el texto dentro del gráfico; la caja, los colores y el logotipo no se mueven. Los títulos se guardan dentro de la fuente (se conservan al cambiar de plantilla y al guardar en un Programa).
  - El título va al elemento de texto con rol «titular» (o al primer texto de la fuente) y el subtítulo al de rol «subtítulo».
- **Gráficos deportivos**:
  - Editor → **Texto interactivo**: se añade como cualquier texto y muestra un **0** para ver el tamaño. Tiene «Nombre del equipo» (por ejemplo Águilas), valor, dígitos mínimos y todas las propiedades de tipografía, colores y textura de un texto. Se añaden uno por equipo (texto interactivo 1, 2…).
  - Operación → botón **Marcador**: aparece cada texto interactivo con el nombre del equipo, los botones **-1 / +1 / +2 / +3** y una casilla para escribir el número. Cambia el marcador **en vivo**: si la fuente está al aire, solo cambia ese número (con un pequeño pulso) sin tocar nada más. «Poner todo en 0» lo reinicia. Mostrar y ocultar el marcador sigue siendo el switch.
  - Plantillas → **Deportivos**: 3 plantillas nuevas (barra superior, esquina con información y panel inferior con logotipos). Cada una tiene el botón «Usar en una fuente nueva».
- **Páginas de salida (una por escena de OBS)**:
  - La URL de siempre (`output/index.html`) es la página **General**. En la barra lateral, «Nueva página…» (o la pestaña **Páginas**) pide el nombre y **qué gráficos se lanzarán en ella**. La página nueva tiene su URL (`output/index.html?page=2`) y solo muestra esos gráficos; esos gráficos **dejan de salir en la página general**. Una fuente va en una sola página.
  - Pestaña Páginas: copiar la URL, elegir de nuevo los gráficos, renombrar y eliminar (los gráficos vuelven a la general). También se puede cambiar la página de cada fuente en «Mostrar switches» (selector junto al nombre).
  - En los switches, arriba de cada botón de una fuente que está en otra página aparece un **número** (2 = página 2); las de la general no llevan número.
  - Un monitor «PROGRAMA · OBS» del panel muestra todo lo que está al aire de todas las páginas juntas. Datos nuevos: `/pages` y `/slotPage`.
- Número de versión de los archivos: `?v=14`.

## Versión 14b
- **Títulos → «¿Dónde se muestra el título?»**: eliges el gráfico (fuente), la caja de texto que recibe el título y, aparte, la que recibe el subtítulo (o «Ninguna»). El título se pone solo en esa caja y se adapta a su tamaño; el resto de cajas no cambia. «Automática» mantiene el comportamiento anterior (caja del titular).
