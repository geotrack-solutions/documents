# API REST ForceSOS v2.0

## Conexión y autenticación

Use la URL suministrada por Geotrack Solutions. La API requiere una conexión HTTPS y el encabezado `api-token` con la credencial asignada a la organización. Sustituya los valores entre llaves en los ejemplos por los de su integración.

## Convenciones

Las consultas GET documentadas se envían sin cuerpo. Cuando la operación requiere un filtro, envíelo en la URL y codifique el valor como parámetro de consulta. Los ejemplos POST usan formularios multipart. La carga por lotes también admite el contenido TXT como cadena. Las respuestas documentadas usan JSON. Compruebe `status`, `error`, `errors` o `action` según la operación. El código de aplicación del cuerpo es independiente del estado HTTP. Consulte cada operación para interpretar el resultado.

## Operaciones en línea

- [Obtener clientes](obtenerCliente.md)
- [Obtener cliente por contrato](obtenerClienteContrato.md)
- [Obtener cliente por cédula, pasaporte o RUC](obtenerClienteCedulaPasaporteRUC.md)
- [Obtener categorías](ObtenerCategorias.md)
- [Obtener clientes por categoría](ObtenerClienteCategoria.md)
- [Obtener contratos por categoría](obtenerContratoCategoria.md)
- [Crear cliente](crearCliente.md)
- [Actualizar contrato](actulizarContrato.md)

## Operaciones por lotes

La [carga TXT por API](cargaArchivoClientes.md) valida y recibe el lote para el [proceso por lotes](procesamiento.md), que se ejecuta cada cuatro horas.
