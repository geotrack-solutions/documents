# Preguntas frecuentes

## ¿Puedo automatizar la carga de archivos?

Sí. Puede integrar la [carga por API REST](cargaArchivoClientes.md) o por [SFTP](manejoInformacionSftp.md), según el acceso habilitado. El [correo electrónico](procesamientoDatosCorreo.md) también admite envíos desde un buzón autorizado.

## ¿Qué hago con los campos TXT vacíos?

Conserve los separadores de campos vacíos, incluidos los campos finales, para mantener las [22 columnas del formato general](formatoArchivo.md) o las [23 columnas de la carga por API](cargaArchivoClientes.md#formato-txt-para-la-api), según corresponda.

## ¿Cómo sé si se aplicaron los cambios?

Compruebe el [reporte final](reporteProcesamientolote.md). Una confirmación de validación o de encolado corresponde a una etapa anterior del [procesamiento](procesamiento.md).

## ¿Qué consecuencias tiene un reemplazo por SFTP?

La [acción R](manejoInformacionSftp.md#nomenclatura-del-nombre-del-archivo) puede cancelar los clientes activos ausentes del archivo. En SFTP también se aplica cuando el nombre del archivo omite el código de acción.
