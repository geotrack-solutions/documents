# Preguntas frecuentes

## ¿Puedo automatizar la carga de archivos?

Sí. Puede integrar la [carga por API REST](cargaArchivoClientes.md) o por [SFTP](manejoInformacionSftp.md), según el acceso habilitado. El [correo electrónico](procesamientoDatosCorreo.md) también admite envíos desde un buzón autorizado.

## ¿Qué hago con los campos TXT vacíos?

Conserve los separadores de campos vacíos, incluidos los campos finales, para mantener las [22 columnas del formato general](formatoArchivo.md) o las [23 columnas de la carga por API](cargaArchivoClientes.md#formato-txt-para-la-api), según corresponda.

## ¿Cómo sé si se aplicaron los cambios?

Compruebe el [reporte final](reporteProcesamientolote.md). Una confirmación de validación o de encolado corresponde a una etapa anterior del [procesamiento](procesamiento.md).

## ¿Qué consecuencias tiene un reemplazo por SFTP?

La [acción R](manejoInformacionSftp.md#nomenclatura-del-nombre-del-archivo) puede cancelar los clientes activos ausentes del archivo. En SFTP también se aplica cuando el nombre del archivo omite el código de acción.

## ¿Qué archivo puedo usar en el portal web?

XLSX, XLS, CSV separado por coma y TXT separado por `|`. Descargue la plantilla después de elegir la categoría. INSTITUCION utiliza 15 columnas; ASEGURADORA 22. Con varias hojas Excel debe existir una hoja llamada exactamente `data`. Consulte [formatos y encabezados](manejoInfoCargaArchivo.md#formatos-y-encabezados).

## ¿Una advertencia impide importar la fila?

En el portal, un correo o teléfono inválido se omite individualmente y un chasis de formato dudoso se conserva. Los errores mayores rechazan la fila completa. El reconocimiento adicional de más del 5 % cuenta únicamente filas rechazadas. Consulte [Revisar y crear](manejoInfoCargaArchivo.md#paso-3-revisar-y-crear).

## ¿Qué pasa si un contrato aparece para clientes distintos?

En el portal se rechazan todas las filas involucradas de INSTITUCION y ASEGURADORA. Corrija las referencias; no se escoge un cliente por orden de fila. Consulte [contratos y chasis repetidos](manejoInfoCargaArchivo.md#contratos-y-chasis-repetidos).

## ¿Validar el archivo ya actualiza la cartera?

No. Primero revise y cree la importación; después espere su ejecución y resultado en Historial. Si se corta la conexión al crear, compruebe Historial antes de reenviar. Consulte [la creación del trabajo](manejoInfoCargaArchivo.md#crear-la-importación).
