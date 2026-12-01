# Seguridad

## Requisitos documentados

- La API requiere HTTPS y la credencial `api-token` asignada a la organización.
- SFTP requiere las credenciales y el puerto habilitados para la organización.
- El servicio de correo solo procesa archivos de remitentes autorizados.

## Recomendaciones

- Guarde las credenciales en el gestor de secretos de su organización. Evite incluirlas en código, registros, capturas y solicitudes de soporte.
- Verifique el servidor SFTP y su clave de host con la información de acceso provista para la integración.
- Limite el acceso a los archivos y reportes a las personas que los necesitan. Acuerde condiciones de transmisión y conservación con los responsables de seguridad y privacidad de su organización.
- Use datos sintéticos en ejemplos y pruebas. Para tramitar una incidencia, comparta el identificador del lote y los detalles de error necesarios mediante el medio acordado.
