# Carga de clientes por portal web

El módulo **Importación** de ForceSOS Web permite revisar un archivo antes de crear el trabajo que procesará el batch. Puede usar **XLSX, XLS, CSV separado por coma o TXT separado por barra vertical (`|`)**.

> Esta guía corresponde al portal web. La [API de carga](cargaArchivoClientes.md), [SFTP](manejoInformacionSftp.md) y el [correo electrónico](procesamientoDatosCorreo.md) tienen sus propios formatos y reglas. La aceptación del archivo y la finalización del batch son etapas distintas.

## Acceso y selección del destino

Abra el módulo Importación con su usuario autorizado. El acceso determina qué opciones aparecen:

| Perfil | Selección disponible |
| --- | --- |
| Usuario con acceso a varias franquicias | Debe elegir una franquicia antes de consultar sus corporativos y categorías. |
| Administrador de franquicia o responsable limitado a una franquicia | La franquicia queda determinada por sus permisos; no aparece un selector editable. |
| Usuario corporativo | Solo puede consultar y cargar las categorías autorizadas de su corporativo. No selecciona franquicia. |

Los selectores editables comienzan sin selección. Primero se cargan las franquicias y, al elegir una, sus corporativos y categorías activos. Si aparece **Cargando franquicias…**, espere a que termine; use el reintento si falla la consulta.

La categoría determina automáticamente el tipo mostrado: **INSTITUCION** o **ASEGURADORA**. Si no tiene un tipo admitido configurado, no puede continuar: solicite revisar la categoría. Los permisos también se comprueban al crear y descargar una importación.

## Paso 1: Configurar

Seleccione el destino y la acción que necesita:

| Acción | Efecto al procesar el batch |
| --- | --- |
| Adicionar | Agrega o actualiza los registros incluidos en el archivo. |
| Reemplazar | Actualiza la cartera de la categoría y desactiva los contratos activos ausentes del archivo. Revise que esté enviando la cartera completa. |
| Cancelar | Desactiva los contratos incluidos en el archivo. |

**Cancelar como acción del archivo** es diferente de **cancelar un trabajo pendiente** desde Historial: esta última opción impide ejecutar el trabajo y no aplica sus cambios a la cartera.

Para INSTITUCION puede utilizar la fecha de vigencia general disponible en la pantalla. Para ASEGURADORA debe informar inicio y fin por contrato en el archivo; no se asignan automáticamente ni se sustituyen por una fecha general.

Cuando crea una nueva importación **Reemplazar**, se cancelan los trabajos anteriores que todavía estén **Pendientes** para esa misma categoría, cualquiera que sea su acción u origen. Esta sustitución se confirma junto con la creación del nuevo trabajo; si la creación falla, los pendientes anteriores se conservan. No cancela trabajos en proceso ni de otras categorías.

## Paso 2: Cargar archivo

Arrastre el archivo al área de carga o pulse el botón para buscarlo en su computadora. El indicador distingue la lectura y preparación local del archivo de su posterior validación.

### Formatos y encabezados

| Formato | Requisitos |
| --- | --- |
| XLSX o XLS | Si hay más de una hoja, la hoja de datos debe llamarse exactamente `data`. Con una sola hoja se lee esa hoja. Use preferentemente los encabezados de la plantilla del tipo seleccionado; sin encabezados, conserve el orden de columnas. |
| CSV | Separador coma. Acepta archivos con los encabezados de la plantilla o sin encabezados. Sin encabezados, conserve el orden de columnas. |
| TXT | Separador `|`, sin encabezados. Conserve los separadores de las columnas vacías. |

Descargue la plantilla desde **¿Necesita una plantilla?** después de seleccionar la categoría. XLSX y XLS incluyen una hoja **información**, con la explicación de cada campo, y una hoja **data**, con los encabezados y sin registros de ejemplo para importar. CSV incluye encabezados; TXT usa el orden de campos del tipo seleccionado.

Las plantillas de INSTITUCION contienen las primeras **15 columnas**. Las de ASEGURADORA contienen **22**: las mismas 15 más los siete campos del vehículo. En INSTITUCION los campos `otro1` a `otro7` no tienen uso.

### Columnas del portal

Para CSV o TXT sin encabezados, use este orden. Conserve las posiciones aunque deje un valor vacío. En Excel siga la plantilla; los encabezados permiten identificar los campos.

| Posición | Encabezado de plantilla | Contenido |
| --- | --- | --- |
| 1 | `contractNumber` | Número de contrato o póliza. Obligatorio, hasta 50 caracteres. |
| 2 | `referenceId` | Referencia del cliente. Obligatoria, hasta 50 caracteres. |
| 3 | `referenceType` | Tipo de identificación, según el código aplicable; por ejemplo, PAS. |
| 4 | `name` | Nombre. Obligatorio, hasta 100 caracteres. |
| 5 | `lastName` | Apellido, hasta 100 caracteres. |
| 6 | `gender` | Género, por ejemplo F o M. |
| 7 | `email` | Un solo correo bien formado, o vacío. Hasta 50 caracteres. |
| 8 | `mobilePhoneNumber1` | Un teléfono móvil, o vacío. |
| 9 | `mobilePhoneNumber2` | Un segundo teléfono móvil, o vacío. |
| 10 | `homeOfficeNumber` | Teléfono residencial, o vacío. |
| 11 | `officeNumber` | Teléfono de oficina, o vacío. |
| 12 | `address` | Dirección, hasta 200 caracteres. |
| 13 | `startDate` | Inicio de contrato. Obligatorio para ASEGURADORA. |
| 14 | `endDate` | Fin de contrato. Obligatorio para ASEGURADORA. |
| 15 | `vip` | 1 para sí, 0 para no. |
| 16 | `brand` | Marca del vehículo. Obligatoria para ASEGURADORA. |
| 17 | `model` | Modelo del vehículo. Obligatorio para ASEGURADORA. |
| 18 | `year` | Año del vehículo. Opcional. |
| 19 | `motorNumber` | Número de motor. Opcional. |
| 20 | `chassisNumber` | Chasis o VIN. Obligatorio para ASEGURADORA. |
| 21 | `plate` | Placa. Opcional. |
| 22 | `color` | Color. Opcional. |

Los siete campos de vehículo admiten hasta 50 caracteres cada uno. No agregue la columna `extraJsonData` de la API al archivo del portal.

**Contrato y referencia son identificadores de texto.** Conserve sus ceros iniciales. En XLS/XLSX el portal conserva los ceros visibles de una celda numérica con formato como `000000`; aun así, usar Texto evita que Excel cambie los identificadores antes de cargar. Las descargas escriben estos valores como texto y no agregan asteriscos. No es posible reconstruir con certeza ceros que ya se perdieron en el archivo o en datos históricos.

### Aseguradoras

Para ASEGURADORA son obligatorios **marca, modelo, chasis, inicio y fin de contrato**, además de los campos comunes obligatorios. Placa, año, motor y color son opcionales.

Use fechas reales, preferentemente `AAAA-MM-DD` o `DD/MM/AAAA`. El inicio debe ser **estrictamente menor** que el fin: fechas iguales, invertidas, vacías o imposibles se rechazan. No se completan automáticamente. En Excel también se interpretan las celdas de fecha compatibles; utilice la plantilla para evitar ambigüedades.

La revisión del chasis distingue:

- **Error mayor:** vacío, valores de relleno como `SIN CHASIS`, `N/A`, `PENDIENTE`, ceros repetidos u otro contenido claramente basura. Se rechaza la fila.
- **Advertencia:** formato no estándar, longitud distinta de 17, letras I/O/Q, guiones o seriales solo numéricos o alfabéticos. Se conserva el dato si la fila cumple las demás reglas; verifíquelo contra el documento del vehículo. No se exige VIN de 17 caracteres a todos los vehículos ni se certifica su existencia.

### Contratos y chasis repetidos

**Mismo contrato para clientes distintos:** si un contrato aparece con referencias de cliente diferentes en el archivo, se rechazan **todas las filas involucradas**, tanto en INSTITUCION como en ASEGURADORA. El motivo se muestra como error mayor en CONTRATO. No se elige un cliente por orden de fila o por fecha; corrija la asignación en el archivo original. La comparación utiliza la limpieza habitual de identificadores y conserva los ceros significativos. Una fila que tenga otro error no resuelve esa ambigüedad.

**Mismo contrato y mismo cliente:** se aplica la deduplicación del módulo; revise el contador de duplicados, que es distinto del de filas rechazadas.

**Chasis repetido entre contratos diferentes de ASEGURADORA:** entre filas que cumplen las demás reglas se conserva la que tenga la fecha de fin más lejana, independientemente de su posición. Las otras se rechazan con el motivo. Si distintos contratos empatan en la fecha de fin más lejana, deben corregirse para identificar el contrato válido. Esta comprobación de duplicidad de chasis se limita al archivo cargado.

## Paso 3: Revisar y crear

Pulse **Validar y revisar**. La vista previa muestra los datos y separa los recuentos de válidos, rechazados, duplicados y filas con advertencias. **Hasta este momento no se ha creado una importación.**

Debajo de Vista previa encontrará las incidencias: nivel, registro, columna, valor original cuando está disponible, motivo, formato esperado y acción sobre el dato o la fila. El número de registro corresponde a los registros de datos no vacíos, después de excluir los encabezados.

| Nivel | Qué se importa |
| --- | --- |
| Error mayor | La fila completa se excluye. |
| Advertencia de correo o teléfono | Se omite únicamente el contacto inválido; la fila puede importarse con sus otros datos. |
| Advertencia de formato de chasis | Se conserva el chasis y la fila puede importarse si cumple las demás reglas. |

El correo debe contener una sola dirección correctamente formada. Los teléfonos deben contener un número por campo y cumplir la longitud local o la longitud con prefijo que tenga configurada la franquicia para móvil o fijo. No se aceptan longitudes intermedias ni varios números en una celda. El mensaje indica el formato esperado para ese destino; no aplique una longitud universal a todas las franquicias.

### Porcentaje rechazado y confirmaciones

El porcentaje se calcula con las **filas rechazadas**, no con el número de motivos ni con las advertencias:

- Si supera el **5 %**, debe reconocer explícitamente que esas filas quedarán fuera antes de crear la importación.
- Exactamente 5 % no activa ese reconocimiento adicional.
- Si no queda ningún registro válido, no se puede crear el trabajo. Un archivo vacío, corrupto o rechazado por un error de archivo tampoco crea una importación.

La confirmación del efecto de la operación junto a **Crear importación** es independiente de la aceptación de filas rechazadas.

### Filtrar y descargar incidencias

**Filtrar por motivo** y la paginación trabajan sobre el resultado de la revisión, sin volver a subir ni validar el archivo y sin reconstruir la vista previa. Cambiar el archivo o las opciones invalida la revisión. Una revisión vencida requiere validar nuevamente.

**Descargar incidencias** genera un Excel con los registros afectados, los datos originales conservados y una columna **Problemas encontrados** que explica los motivos y las acciones. Incluye errores mayores y advertencias de la revisión, independientemente del filtro o página visible. Un registro puede tener varias incidencias.

El nombre es el del archivo cargado más `-errors.xlsx`: por ejemplo, `CARTERA.xlsx` produce `CARTERA-errors.xlsx`. Corrija los datos y vuelva a cargar el archivo. La columna explicativa no se interpreta como un campo de negocio al volver a cargar el Excel de corrección.

### Crear la importación

Revise el destino, el tipo automático, la acción, el archivo y los recuentos del resumen. Complete las confirmaciones requeridas y pulse **Crear importación** una vez.

El indicador muestra las fases de envío, validación, inserción por lotes y finalización. Durante la creación se bloquean envíos duplicados desde esa pantalla. La creación vuelve a comprobar los datos y permisos: una vista previa válida no equivale a una creación confirmada.

Espere el mensaje de éxito. Si hay un corte de red y no conoce el resultado, revise Historial antes de reenviar, especialmente en modo Reemplazar. El trabajo creado queda **Pendiente** hasta que el batch lo procese.

## Historial y resultado final

Historial muestra los trabajos dentro de su alcance, con los más recientes primero. El filtro de corporativo/categoría y **Buscar** se combinan: el texto busca entre los resultados filtrados. Para un usuario corporativo se muestra el nombre de la categoría, evitando repetir el corporativo.

La columna **Origen** distingue Web, Email, SFTP y API. Una importación nueva creada desde el portal se registra como Web; los históricos conservan el origen que tenían guardado.

| Estado | Significado y acción |
| --- | --- |
| Pendiente | El trabajo está creado y espera al batch. Puede cancelarlo desde la fila. |
| En proceso | El batch está aplicando el trabajo. La opción de cancelar ya no está disponible. |
| Finalizado | El procesamiento terminó sin errores registrados en el resultado. |
| Finalizada con errores | El procesamiento terminó con incidencias. Revise el detalle y los registros afectados. |
| Fallida / Error | El trabajo no terminó correctamente. Revise el mensaje antes de reenviar: puede haber cambios aplicados parcialmente. |
| Cancelado | El trabajo no se ejecutará. No equivale a deshacer cambios ya procesados. |

Los estados se muestran en el idioma seleccionado. Una cancelación exitosa actualiza la fila y el historial.

El contador muestra la próxima ejecución según la programación disponible del batch. Llegar a cero no confirma que ya esté ejecutándose. Mientras se detecta el batch en ejecución, Historial se actualiza cada 20 segundos y una vez al terminar, conservando filtros, orden, página y desplazamiento. Si está oculto, la actualización final se realiza al volver. Una programación no disponible no equivale a finalización ni bloquea la carga.

### Descargas desde Historial

- **Descargar datos:** disponible cuando el trabajo conserva sus datos de importación. Descarga los registros disponibles, que pueden estar normalizados por el batch; no garantiza una copia del archivo original ni de la cartera final. El nombre sigue `[corporativo]-[categoria]-[fecha].xlsx`, con la fecha de la importación en UTC (`AAAA-MM-DD`). Los metadatos internos incluidos al final no forman parte de la plantilla de carga.
- **Descargar errores:** aparece cuando el trabajo tiene un resultado final y existen incidencias guardadas. No aparece mientras está pendiente o en proceso, aunque existan diagnósticos provisionales. El Excel incluye explicación y detalle técnico; puede repetir una fila si tuvo varios errores. Usa el nombre del archivo de origen más `-errors.xlsx`.
- Si un histórico no conserva diagnósticos, se informa la ausencia. Un contador antiguo de errores no permite reconstruirlos. La descarga de datos puede seguir disponible de forma independiente.
- Si se eliminaron los datos durante la descarga, la aplicación informa que ya no están disponibles. Los diagnósticos duraderos pueden conservar referencias y motivos sin todas las columnas originales.

El [reporte del lote](reporteProcesamientolote.md) complementa este seguimiento. Si necesita soporte, indique el identificador de importación, archivo, categoría, fecha y mensaje. Revise los cambios ya aplicados antes de reimportar registros que fallaron.

## Ejemplo de registro

Use la plantilla de INSTITUCION descargada desde el portal. La [tabla de columnas](#columnas-del-portal) especifica las primeras 15 posiciones; los siete campos de vehículo no tienen uso para este tipo.

## Ejemplo de registro para aseguradoras

Use la plantilla de ASEGURADORA descargada desde el portal y complete las 22 posiciones. En CSV/TXT sin encabezados, las posiciones 16–22 son marca, modelo, año, motor, chasis, placa y color, en ese orden. Consulte [Aseguradoras](#aseguradoras) antes de validar.
