# Revisión técnica de la documentación ForceSOS

## Portal web: actualización aprobada en QA (16 diciembre 2026)

El responsable del proyecto confirmó que los cambios del módulo Importación pasaron QA. Se actualiza la guía del portal y sus referencias de navegación, acceso, formato y seguimiento. Esta confirmación no afirma que se haya desplegado producción.

Fuentes: WebAdmin codex-import-flow, backend 5d57f39 (incluye 7c36dc1/96c14cf/07f3fc2), frontend cb754818 (incluye ad8cbd97), guías SQL versionadas del batch y confirmación de QA del responsable. Las comprobaciones automatizadas previas a publicar la validación de contrato fueron 88 pruebas PHP / 730 aserciones, más regresiones JavaScript de revisión local, advertencias y exportaciones. Esas cifras son evidencia de aplicación; esta actualización documental verifica enlaces, encabezados y coherencia del contenido.

- Flujo y permisos: selección por alcance, opciones activas, tipo por categoría, tres pasos y creación separada del procesamiento.
- Archivos: XLSX/XLS/CSV/TXT, hojas información/data, encabezados y 15/22 campos del portal; no aplicar 23 campos ni umbral 3 % de API al portal.
- Validación: fechas y vehículo ASEGURADORA, advertencias de contactos/chasis, contratos con referencias distintas rechazados en todas sus filas, chasis por vencimiento más lejano, ceros iniciales y aceptación estricta >5 % de filas rechazadas.
- Revisión y creación: filtro/paginación local, archivo de incidencias con motivo, invalidación, confirmaciones y progreso; nueva Reemplazar sustituye pendientes de la categoría.
- Historial: búsqueda/filtro combinados, nombres/orígenes/estados, cancelación pendiente, contador y refresco durante batch/final, disponibilidad/contenido/nombres de descargas y datos normalizados.

Validación documental: 24 archivos Markdown, 97 referencias locales y 26 enlaces a encabezados comprobados sin errores; git diff --check aprobado. Se conservaron las rutas de las páginas y los encabezados enlazados previamente. No se ejecutó una nueva prueba funcional de importación ni se verificó visualmente el renderizado Docsify en esta entrega.

Se conservan las reglas documentadas de otros canales, pendientes de su propia revisión. Las secciones históricas siguientes sobre la API corporativa no verifican las reglas actuales del portal. No se documentan como implementadas la limpieza automática de temporales, la advertencia de reducción de cartera, el reproceso de históricos ni la unificación de canales. Los documentos de usuario no incluyen credenciales, datos de clientes, IDs de prueba ni detalles del entorno local.

## Cotejo con el código de la API

Fuente local de esta revisión: copia archivada `forcesos-api_corporate-e90c3ea7eb29.zip` (revisión `e90c3ea7eb29`). La lectura fue estática. El despliegue y los procedimientos almacenados requieren verificación aparte.

| Fuente del código | Confirmación aplicada a la documentación |
| --- | --- |
| `routes/api.php` y `app/Providers/RouteServiceProvider.php` | Se cotejaron las nueve rutas. Se corrigieron los nombres de las dos consultas por categoría a get-clients-by-category y get-contracts-by-category. El proveedor confirma el prefijo `api`. El prefijo anterior a `api` depende del despliegue. |
| `app/Http/Controllers/ClienteController.php` | Cinco consultas usan `limit=10` si se omite. La consulta general admite `contract`, `reference` y `category`. Las consultas por categoría usan `category`. Sin resultados, la lista general y la consulta por contrato devuelven `2001`. La consulta por referencia devuelve `2000` con el arreglo que recibe del procedimiento. |
| `app/Http/Controllers/ClienteContratoController.php`, `store` y `update` | El alta individual lee `tel_mobile2`, comprueba duplicados de contrato por categoría y exige dirección para asistencia residencial. La actualización requiere `category_id` entero y `contract` de hasta 50 caracteres. Guarda ambas fechas con valores predeterminados si se omiten. |
| `app/ClientsBatch/BatchPayloadReader.php` y `ClientsBatchImport.php` | El lote acepta archivo multipart o contenido TXT textual. Exige 23 campos por fila, con `extraJsonData` al final. Aplica reglas por categoría y puede aceptar filas válidas con hasta 3 % de fallos de validación entre las filas con el número correcto de campos. |
| `app/ClientsBatch/Dto/BatchImportResult.php` | La respuesta pública incluye `valid`, `failed` y `data`. El contador `total_rows` calculado internamente no se serializa en esa respuesta. |

La validación posterior comprobó las nueve rutas, 100 referencias locales, 20 enlaces a encabezados, 16 ejemplos JSON y las tres filas TXT de ejemplo. El análisis sintáctico de PowerShell y git diff --check pasaron.

## Estado de los hallazgos iniciales

Origen de los hallazgos: documentación del commit `dced31e`. **Resuelto** indica que la corrección está respaldada por la revisión de código analizada. Cuando queda por verificar una parte del hallazgo, se indica **Parcial**. La correspondencia con producción se verifica aparte.

| Hallazgo y fuente inicial | Estado | Evidencia y corrección aplicada | Falta confirmar |
| --- | --- | --- | --- |
| REST, WSDL y autenticación en `docs/README.md` | **Parcial** | `routes/api.php` registra las rutas HTTP documentadas. `ClienteController.php::index` y `ClienteContratoController.php::__construct` leen `api-token`. La guía describe estas rutas REST y conserva el requisito de HTTPS indicado en la documentación. | Si existe una interfaz SOAP/WSDL en otro servicio y qué requisitos de transporte, acceso o red aplica el despliegue. |
| Estructura TXT, unicidad y ejemplos en `manejoInfoCargaArchivo.md` | **Parcial** | `app/ClientsBatch/ClientsBatchImport.php::mapRow` confirma 23 campos para la API, con `extraJsonData` al final. `ClientsBatchImport::import` carga reglas por categoría. `ClienteContratoController.php::storeValidate` comprueba contrato duplicado por categoría en el alta individual. Se corrigieron las filas y se documentó el formato de la API. | Unicidad de contrato y referencia en los lotes y entre bases, categorías e integraciones. Reglas efectivas por categoría, caracteres, codificación, campos vacíos, fechas y límites de archivo por canal. Confirmar las 22 posiciones del formato general con los responsables de portal, SFTP y correo. |
| Programación y acceso SFTP en `manejoInformacionSftp.md` | **Pendiente** | La revisión analizada corresponde a la API corporativa. Según la aclaración del equipo de ForceSOS, el proceso de cargas TXT se ejecuta cada cuatro horas. | Qué ocurre con fechas pasadas, actuales o futuras en el nombre del archivo. Orden de ejecución, excepciones y vigencia de ambos puertos documentados. |
| Nomenclatura y pruebas por correo en `procesamientoDatosCorreo.md` | **Parcial** | Se retiró el ejemplo de recuentos incoherentes. Para el canal API, `app/ClientsBatch/ClientsBatchImport.php::import` confirma que un lote puede aceptarse con hasta 3 % de fallos de validación entre filas de 23 campos. | Sintaxis exacta y disponibilidad de `T` por organización y canal. Acciones admitidas y tratamiento de errores parciales en correo, SFTP y portal. |
| Rutas y parámetro de las dos consultas por categoría en `ObtenerClienteCategoria.md` y `obtenerContratoCategoria.md` | **Resuelto** | `routes/api.php` registra `get-clients-by-category` y `get-contracts-by-category`. `ClienteController.php::getClientsByCategory` y `::getContractsByCategory` leen `category` y lo comparan con los identificadores de categoría de la organización. Se corrigieron las rutas y se documentó `?category={category}` con identificador numérico. | — |
| Segundo móvil en `crearCliente.md` | **Resuelto** | `ClienteContratoController.php::store` lee `$request->tel_mobile2`. Se corrigió el campo en los tres ejemplos de alta. | — |
| Ruta, valores admitidos y respuesta de alta en `crearCliente.md` | **Parcial** | `routes/api.php` registra `POST clients`. `ClienteContratoController.php::store` pasa `client_id_type` y `gender` al procedimiento y devuelve los identificadores que este entrega. El controlador permite documentar códigos de aplicación de las ramas que maneja. | Si la URL de producción admite barra final. Mayúsculas y valores aceptados por el procedimiento, tipos JSON de los identificadores y catálogo completo de errores y estados HTTP desplegados. |
| Respuesta, seguimiento y reproceso en `cargaArchivoClientes.md` y `reporteProcesamientolote.md` | **Parcial** | `app/ClientsBatch/Dto/BatchImportResult.php::toResponseArray` confirma `valid`, `failed` y `data`, e incluye `import_id` y `date` cuando están disponibles. `total_rows` queda fuera de esa respuesta. Se actualizó el ejemplo. | Dónde consultar el resultado final por canal, cómo correlacionar los identificadores, qué estados se exponen y cómo solicitar o ejecutar un reproceso. Confirmar formato y zona horaria de `date` y de las horas de vigencia de contratos. |
| Diferencias entre capturas, diccionario TXT y respuestas JSON en `docs/assets/` | **Parcial** | `app/ClientsBatch/ClientsBatchImport.php::import` confirma que las reglas de la API pueden variar por categoría. `ClienteController.php::getCategories`, `::getClientsByCategory` y `::getContractsByCategory` devuelven en `data` el resultado de los procedimientos. | Qué reglas se configuran en el servicio de correo y qué nombres, tipos y significados tienen los campos que devuelven los procedimientos de consulta en producción. |
| Incorporación y soporte en `introduccion.md` y guías de canales | **Pendiente** | Se conservaron los requisitos de acceso respaldados y la orientación para coordinar pruebas. | Modalidades habilitadas por organización, entornos de prueba, procedimiento de alta, horarios, SLA y contactos publicables. |

**Verificación transversal pendiente.** Confirmar que la revisión `e90c3ea7eb29` corresponde al entorno que consumen las organizaciones y validar el prefijo público anterior a `/api`.

## Mejoras para la próxima versión

**Estado:** planificación. La versión de publicación se decidirá al cerrar el alcance.

La prioridad es que un cliente corporativo pueda completar su primera carga TXT y comprobar qué cambios se aplicaron. La [guía de inicio de Callbell](https://docs.callbell.eu/api/getting_started/) sirve como referencia editorial por su recorrido desde los requisitos hasta la verificación del resultado final.

### Inicio rápido de cargas TXT

- Ofrecer un recorrido con datos sintéticos que cubra acceso, preparación del archivo, envío, validación y consulta del reporte final.
- Incluir dos plantillas descargables, una de 22 columnas para el formato general y otra de 23 para la API. Verificar el número de campos, los separadores finales y las fechas de ejemplo.
- Mostrar qué evidencia recibe el cliente en cada paso y qué identificador debe conservar cuando el canal lo proporciona. Explicar que el proceso de lotes se ejecuta cada cuatro horas y que el reporte final confirma las acciones aplicadas.
- Enlazar el recorrido desde la portada y las cuatro guías de carga. Cada guía seguirá siendo el punto de consulta para los requisitos y ejemplos de su canal.

### Guía de diagnóstico

- Organizarla por lo que observa el cliente: archivo rechazado, lote aceptado con filas inválidas, lote pendiente o resultado final inesperado.
- Para cada caso, indicar qué revisar, qué evidencia guardar y qué confirmar antes de reenviar. Señalar el impacto de reenviar una carga de reemplazo.
- Documentar cómo se accede al reporte final por canal y qué opciones de reproceso están disponibles cuando se confirmen con los responsables de operación.

**Criterio de aceptación.** Una persona que integra ForceSOS por primera vez puede elegir la plantilla adecuada, preparar un archivo válido, enviarlo por su canal habilitado e identificar por separado la aceptación del lote y el resultado final. La prueba debe usar datos sintéticos y un entorno acordado.

## Commits propuestos

1. `docs: restructure integration overview`
2. `docs: consolidate batch file specifications`
3. `docs: standardize API reference`

## Validación local

- Se revisaron 24 archivos Markdown, 97 referencias locales con coincidencia de mayúsculas y 17 enlaces a encabezados. Los archivos y las imágenes anteriores siguen en sus rutas.
- Se verificaron 17 bloques JSON y dos filas TXT sintéticas de 22 columnas con fechas válidas. Se compararon los 22 tamaños de campo con la tabla anterior.
- Los nueve ejemplos PowerShell pasaron el análisis sintáctico. Se revisaron los nueve ejemplos cURL y los nueve fragmentos Java de forma estática.
- Se revisaron las capturas técnicas. Las diferencias con las tablas y ejemplos se anotaron arriba.
- `git diff --check` pasó. La previsualización del navegador integrado agotó el tiempo de conexión con el servidor local. La alternativa en Windows terminó porque la herramienta no pudo determinar la URL. Quedaron pendientes el renderizado de Docsify y las comprobaciones visuales en escritorio y móvil.
