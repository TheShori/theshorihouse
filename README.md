# TheShori's House

Rediseño de la web de TheShori MCOC, preparado para GitHub Pages. Incluye la web pública, un editor visual, imágenes originales y 17 páginas con las secciones de la web anterior. El archivo `CNAME` de GitHub Pages contiene `www.theshorihouse.com`.

## Usar el editor

Abre `admin/` desde el enlace Administración al pie de la web.

- **Probar el editor sin publicar**: crea un borrador local; la web pública no cambia.
- **Secciones**: edita textos e imágenes; añade, duplica, oculta, elimina o arrastra bloques.
- **Páginas**: crea páginas nuevas y añádelas al menú.
- **Menús**: crea enlaces y submenús, cambia sus destinos y reordénalos.
- **Ajustes**: cambia el color, el logotipo, el aviso y los enlaces generales.
- **Vista previa**: comprueba el resultado, incluida una vista móvil de 390 px, o abre la previsualización completa.
- **Deshacer / Rehacer**: revierte los cambios de esta sesión. El borrador se recupera después de recargar.
- **Exportar / Importar copia**: guarda o recupera el contenido en JSON. Las copias no contienen claves.
- **Publicar cambios**: revisa las páginas modificadas y guarda en GitHub. Pages actualiza la web cuando termina su despliegue.

### Conexión del administrador

La publicación necesita un **fine-grained personal access token** de GitHub limitado al repositorio `TheShori/theshorihouse`, con `Contents: Read and write` y una caducidad. No necesita permisos sobre otros repositorios, administración ni workflows. El editor verifica el acceso y la revisión actual antes de escribir.

Por defecto el token solo se mantiene en memoria hasta cerrar o recargar. Opcionalmente, el usuario puede marcar **Guardar la conexión cifrada en este dispositivo** y elegir una contraseña de 12 caracteres o más. Se utiliza AES-GCM de 256 bits y una clave derivada con PBKDF2-SHA256, 310.000 iteraciones, sal aleatoria de 16 bytes e IV de 12 bytes. La contraseña y la clave derivada no se guardan. La conexión cifrada pertenece al navegador y dispositivo donde se creó; no es una cuenta de acceso global.

En siguientes visitas basta con desbloquear esa conexión con la contraseña del editor. Si el token caduca o se revoca, habrá que conectar uno nuevo. Si se olvida la contraseña, se puede usar otra clave de GitHub. La copia cifrada se puede eliminar desde **Conexión → Olvidar conexión**. El modo de prueba no permite publicar sin autenticación.

No compartas el token en el chat ni lo añadas al repositorio. La API de GitHub es quien aplica los permisos: ocultar botones no constituye la protección de escritura.

## Publicación en GitHub Pages

1. En **Settings → Pages**, selecciona **Deploy from a branch**.
2. Elige **main** y **/(root)**, y pulsa Save.
3. GitHub mostrará la dirección de la web cuando termine el despliegue.

La versión no usa compilación obligatoria ni dependencias JavaScript externas. `.nojekyll` permite servir los archivos directamente. GitHub Free requiere que el repositorio sea público para activar Pages. Cambiar su visibilidad debe autorizarlo el propietario. Si se conserva privado, puede revisarse con un servidor local o un alojamiento privado independiente.

Conserva `CNAME` y las 11 carpetas del menú anterior al publicar. Cada una contiene un `index.html` que redirige a la sección correspondiente. Por ejemplo, `/tier-list/` abre `/#/tier-list`. La lista completa está en `scripts/legacy-routes.mjs`.

## Qué se ha conservado

- Calendario: integración con `https://theshori.github.io/calendario-mcoc/`.
- Tier list: integración con `https://theshori.github.io/tierlistmcocnuevo/`.
- Prestigio: integración con `https://theshori.github.io/prestigiomcoc/`.
- Calculadora TOP 30 con fichas de 6★ y 7★. Cada curva de Kabam contiene 21 puntos a nivel máximo de rango. Las singularidades intermedias se interpolan linealmente entre puntos contiguos. En 7★ se estima la ascensión como en mcoc.gg y en 6★ se mantiene el prestigio base. La media incluye hasta 30 campeones. Los nombres locales se mantienen por identificador al regenerar los datos con `python3 scripts/update-prestige.py`. Ejecutar `npm test` y revisar las diferencias de `data/prestige/` antes de publicar.
- Colectivos: seis hojas originales de Google Sheets, con páginas dedicadas.
- Runas, Doomscrip y Gesta Mapa 8: sus hojas originales, integradas con opción de pantalla completa.
- Catálogo y contacto: enlaces originales a WhatsApp.
- Redes y canales: YouTube ES/EN, Discord, WhatsApp, Twitch, TikTok, Instagram y Facebook.
- Imágenes: descargadas de la web del propietario y guardadas en el repositorio.

Las herramientas existentes y las hojas mantienen sus propias fuentes y procesos de actualización. El editor de esta web organiza los paneles que las muestran; no sustituye los editores internos de la tier list, el calendario o las hojas. Si un servicio externo impide integrarse, se puede abrir mediante el botón de pantalla completa.

## Desarrollo y comprobaciones

Requiere Node.js 22 o superior; no es necesario instalar paquetes.

```sh
npm test
npm run build
npm run dev
```

`build` copia los archivos publicables en `dist/`; `dev` inicia el servidor local de desarrollo en el puerto indicado por `PORT` o 3000.

- `data/site.json`: contenido, menús y páginas.
- `app.js`, `styles.css`, `icons.js`: web pública.
- `core.js`: validación de contenido, URLs y publicación mediante GitHub.
- `calculator.js`: calculadora, selección y equipo local.
- `admin/`: editor visual y conexión cifrada opcional.
- `tests/`: seguridad de URLs e importación, permisos, conflictos de escritura, cifras de prestigio y cifrado.
- `docs/migracion.md`: fuentes y límites de la migración.

La página carga el JSON del mismo origen sin caché persistente ni service worker. Se usa una SHA para evitar sobrescribir cambios concurrentes; ante un conflicto, exporta el borrador y carga la versión más reciente antes de volver a publicar. Todas las publicaciones quedan en el historial Git de `data/site.json`.

La tipografía se sirve desde Google Fonts con alternativas de sistema. Los vídeos no cargan YouTube hasta pulsar Reproducir. No se han añadido analíticas ni rastreadores propios.

## Herramientas dentro de la web

Tier list, calendario y prestigio se abren como documentos completos en `tool.html?page=…`, bajo la cabecera y los menús de TheShori House. No utilizan iframe ni un alto fijo: el desplazamiento vertical pertenece a la página. Los diálogos y las tablas anchas conservan su comportamiento habitual.

`native-tool.js` carga la versión publicada de cada aplicación desde una lista fija de tres direcciones propias. Mantiene sus scripts y recursos relativos mediante `base`, por lo que siguen usando los datos de Firebase, el calendario actualizado y sus permisos originales. No copia los datos ni cambia los proyectos originales. Las demás secciones editables se conservan antes y después de la herramienta, con estilos aislados mediante Shadow DOM.

Los enlaces anteriores `#/tier-list`, `#/calendario` y `#/prestigio` siguen funcionando. La vista móvil y los borradores del editor también utilizan esta presentación. Si la fuente no responde se ofrece reintentar, sin sustituir sus datos por una copia antigua.
