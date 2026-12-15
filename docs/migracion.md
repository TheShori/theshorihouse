# Migración de TheShori House

Revisión de la web de Google Sites: 11 de diciembre de 2026. Se han inventariado sus 11 entradas principales y creado 6 páginas adicionales para las hojas de Colectivos.

| Sección anterior | Destino nuevo | Fuente conservada |
| --- | --- | --- |
| Inicio | `#/inicio` | Redes, imagen de marca, contacto y apoyo |
| Calendario | `#/calendario` | GitHub calendario-mcoc |
| Tier list | `#/tier-list` | GitHub tierlistmcocnuevo |
| Colectivos | `#/colectivos` | 6 hojas de Google Sheets |
| Prestigio | `#/prestigio` | GitHub prestigiomcoc |
| Prestigio calculadora | `#/prestigio-calculadora` | CSV publicado de la calculadora original |
| Catálogo misiones | `#/catalogo-misiones` | Catálogo de WhatsApp |
| Farmear runas | `#/farmear-runas` | Hoja RUNAS CYBER |
| Farmear Doomscrip | `#/farmear-doomscrip` | Hoja Guía de Farmeo de Doomscrip y Planificador de Gastos |
| Gesta mapa 8 | `#/gesta-mapa-8` | Hoja GESTA MAPA 8 |
| Sobre TheShori | `#/sobre-theshori` | Presentación y enlaces de contacto |

## Validación efectuada

- 15 pruebas automatizadas: contenido y enlaces, importación, URLs, permisos, concurrencia, cálculo, CSV y cifrado.
- Navegador: portada e imágenes, búsqueda, edición en vista previa, deshacer, creación de página y bloque, menú móvil y carga de 206 campeones desde la hoja original.
- Vista móvil inicial y calculadora: sin desbordamiento horizontal en un viewport de 373 px útiles (390 px con la barra de desplazamiento de la previsualización).
- La operación de guardar del editor se verifica con una API simulada. La prueba real con un token del administrador queda pendiente de su primera conexión; no se ha creado ni guardado una credencial en su nombre.

## Límites deliberados

- El editor es un sistema de bloques estructurados; no es una copia completa del editor libre de Google Sites.
- Los cambios se guardan en GitHub y tardan lo que dure el despliegue de Pages en aparecer a los visitantes.
- Las hojas y herramientas existentes siguen dependiendo de sus servicios originales. No se han duplicado sus bases de datos.
- Los documentos de Google Sheets pueden conservar su desplazamiento interno en móviles; cada panel ofrece un enlace para abrir la herramienta completa.
- El dominio configurado en GitHub Pages es `www.theshorihouse.com`. Los 11 enlaces del menú anterior tienen redirecciones HTML en este repositorio. La configuración DNS se gestiona por separado en Cloudflare.
- La configuración de publicación no añade nuevos usuarios, colaboradores ni permisos a otros repositorios.
