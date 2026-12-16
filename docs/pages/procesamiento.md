# Ciclo de procesamiento de un lote

El proceso de cargas TXT se ejecuta cada cuatro horas según la programación del servicio. Las cargas del [portal web](manejoInfoCargaArchivo.md) también quedan pendientes del batch; consulte su contador de próxima ejecución. Una validación previa no sustituye la revisión del resultado final.

1. **Recepción.** ForceSOS recibe el archivo a través del canal habilitado. Los formatos admitidos dependen del canal.
2. **Validación.** El sistema comprueba el archivo. Si lo rechaza, revise los detalles disponibles en el canal y corrija el origen de los datos.
3. **Encolado.** El lote aceptado queda pendiente de ejecución según la programación aplicable. Conserve el identificador cuando el canal lo proporcione.
4. **Ejecución.** ForceSOS aplica la acción correspondiente a la cartera.
5. **Resultado.** Revise el [reporte del lote](reporteProcesamientolote.md) para saber qué acciones se realizaron.

Antes de reenviar un archivo cuyo resultado desconoce, confirme si sigue pendiente o si ya se aplicó. Verifique que un posible reenvío conserve la acción prevista, especialmente si reemplaza una cartera completa.

## Seguimiento desde el portal web

Después de crear una importación, consulte **Historial**. Distingue Pendiente, En proceso, Finalizado, Finalizada con errores, Fallida/Error y Cancelado. Mientras se detecta ejecución del batch, la tabla se actualiza automáticamente y una vez al terminar.

Las descargas de datos y diagnósticos dependen de lo que conserve el trabajo. Un fallo puede dejar cambios aplicados parcialmente: revise el detalle antes de reenviar. Consulte [Historial y resultado final](manejoInfoCargaArchivo.md#historial-y-resultado-final).
