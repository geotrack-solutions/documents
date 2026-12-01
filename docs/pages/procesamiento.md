# Ciclo de procesamiento de un lote

El proceso de cargas TXT se ejecuta cada cuatro horas. La validación se realiza antes de la ejecución del lote. Consulte el reporte final para comprobar que se aplicaron los cambios.

1. **Recepción.** ForceSOS recibe el TXT a través del canal habilitado.
2. **Validación.** El sistema comprueba el archivo. Si lo rechaza, revise los detalles disponibles en el canal y corrija el origen de los datos.
3. **Encolado.** El lote aceptado queda pendiente de ejecución según la programación aplicable. Conserve el identificador cuando el canal lo proporcione.
4. **Ejecución.** ForceSOS aplica la acción correspondiente a la cartera.
5. **Resultado.** Revise el [reporte del lote](reporteProcesamientolote.md) para saber qué acciones se realizaron.

Antes de reenviar un archivo cuyo resultado desconoce, confirme si sigue pendiente o si ya se aplicó. Verifique que un posible reenvío conserve la acción prevista, especialmente si reemplaza una cartera completa.
