# Procesamiento de datos vía correo electrónico

## Acceso

Use el buzón remitente autorizado para su organización. El servicio descarta los archivos enviados desde direcciones sin autorización.

## Prepare y envíe el archivo

<a id="formato-de-archivo"></a>

Prepare un [TXT de 22 columnas](formatoArchivo.md#ejemplo-de-registro) y envíelo como adjunto a `data@forcesos.com`. El nombre se basa en la [nomenclatura de transferencia](manejoInformacionSftp.md#nomenclatura-del-nombre-del-archivo). Confirme la variante y la acción aplicables a su organización antes de enviar el archivo.

## Verifique la recepción y la validación

<a id="procesado-del-archivo"></a>

El remitente recibe un correo con el resultado de la validación. Puede incluir el recuento de filas, la acción y el identificador del proceso si el lote se incorpora a la cola.

### Manejo de errores

Si el archivo falla la validación, el remitente recibe los detalles de los errores y de las validaciones por columna.

![Ejemplo de notificación de errores de validación](../assets/procesamientoviacorreoerrores.png)

## Consulte el resultado final

El [proceso de lotes](procesamiento.md) se ejecuta cada cuatro horas. Consulte el [reporte del lote](reporteProcesamientolote.md) por el medio habilitado para su organización. El correo de validación informa si el archivo pasó las comprobaciones y puede indicar que quedó en cola.

## Pruebas

La acción `T` permite validar un archivo por correo sin modificar la base de clientes y devuelve los resultados al remitente. Confirme con Geotrack Solutions la sintaxis del nombre y la disponibilidad para su organización antes de utilizarla.
