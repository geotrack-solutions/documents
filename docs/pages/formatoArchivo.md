# Formato de archivo TXT

> **Portal web:** use la [guía de Importación](manejoInfoCargaArchivo.md#columnas-del-portal) y sus plantillas por tipo. El portal acepta XLSX, XLS, CSV y TXT; INSTITUCION utiliza 15 columnas y ASEGURADORA 22. Sus reglas de errores, contactos y confirmación se describen en esa guía. La tabla general siguiente no sustituye esas reglas.

Incluya un registro por línea y 22 columnas en el orden indicado. Use la barra vertical (`|`) como separador y consérvela aunque el campo esté vacío, incluidos los campos finales. Omita el encabezado. El asterisco identifica los campos obligatorios.

> Para el endpoint de carga por API, use estas 22 posiciones y añada la posición 23 descrita en el [formato TXT para la API](cargaArchivoClientes.md#formato-txt-para-la-api). Los ejemplos de esta página muestran el formato general de 22 columnas.

## Diccionario de datos

| Columna | Dato | Descripción | Tamaño máximo |
|-----|------|-------------|---------------|
| 1 | Contrato\* | Contrato del cliente. **Solo letras, números y guion**. No puede repetirse en la misma base de clientes. | 50 |
| 2 | Referencia\* | Id del cliente. **Solo letras y números. Único por cada cliente** | 50 |
| 3 | Tipo | Tipo de id que se está usando. Opciones: **CED, PAS, RNC, RUC** | 3 |
| 4 | Nombre\* | Nombre del cliente. **Solo letras** | 100 |
| 5 | Apellido\* | Apellido del cliente. **Solo letras** | 100 |
| 6 | Género | Sexo del cliente. Opciones: **F, M** | 1 |
| 7 | Email | Email del cliente, **solo se permite un correo**. No debe repetirse entre clientes de una misma base | 50 |
| 8 | Teléfono móvil 1\* | Teléfono celular del cliente. Solo se permite un número por campo. **Solo se permiten caracteres numéricos**. | 15 |
| 9 | Teléfono móvil 2 | Teléfono celular secundario del cliente. Solo se permite un número por campo. **Solo se permiten caracteres numéricos** | 15 |
| 10 | Teléfono residencial | Teléfono residencial del cliente. Solo se permite un número por campo. **Solo se permiten caracteres numéricos** | 15 |
| 11 | Teléfono de oficina | Teléfono de la oficina del cliente. Solo se permite un número por campo. **Solo se permiten caracteres numéricos** | 15 |
| 12 | Dirección | Dirección del cliente. **Solo letras y números** | 200 |
| 13 | Inicio de contrato | Fecha de inicio del contrato. **Formato YYYY-MM-DD** | 10 |
| 14 | Fin de contrato | Fecha de fin de contrato. **Formato YYYY-MM-DD** | 10 |
| 15 | VIP | Indica si el cliente tendrá tratamiento vip. Valores **0,1** | 1 |
| 16 | Extra 1 | Información extra. **Solo letras y números** | 50 |
| 17 | Extra 2 | Información extra. **Solo letras y números** | 50 |
| 18 | Extra 3 | Información extra. **Solo letras y números** | 50 |
| 19 | Extra 4 | Información extra. **Solo letras y números** | 50 |
| 20 | Extra 5 | Información extra. **Solo letras y números** | 50 |
| 21 | Extra 6 | Información extra. **Solo letras y números** | 50 |
| 22 | Extra 7 | Información extra. **Solo letras y números** | 50 |

## Validaciones y efectos

La referencia identifica al cliente. Si un cliente tiene varios contratos, confirme con Geotrack Solutions cómo informar la referencia para esa integración.

El primer teléfono móvil se usa para iniciar sesión en ForceSOS o en la aplicación de marca blanca. Si falla la validación por teléfono, el cliente puede usar el formulario con el contrato y la cédula informados. En la primera activación se envía un correo de bienvenida a la dirección indicada en el campo Email.

## Operaciones y nombres de archivo

Consulte la acción y la nomenclatura en el canal que utilizará. Revise [API REST](cargaArchivoClientes.md), [portal web](manejoInfoCargaArchivo.md), [SFTP](manejoInformacionSftp.md) o [correo electrónico](procesamientoDatosCorreo.md).

## Aseguradoras

Para aseguradoras de vehículos, use los campos Extra 1 a Extra 7 en este orden.

| Campo | Dato |
| --- | --- |
| Extra 1 | Marca |
| Extra 2 | Modelo |
| Extra 3 | Año |
| Extra 4 | Número de motor |
| Extra 5 | Número de chasis |
| Extra 6 | Placa |
| Extra 7 | Color |

El año solo admite números. Déjelo vacío si desconoce el dato. Cada campo Extra admite hasta 50 caracteres. El contrato de tipo aseguradora permite solicitar asistencia para el vehículo informado.

## Ejemplo de registro

```text
DEMO-001|DEMO001|CED|Ana|Ejemplo|F|ana@example.com|0000000001||||Calle1|2026-01-01|2026-12-31|0|||||||
```

## Ejemplo de registro para aseguradoras

```text
DEMO-001|DEMO001|CED|Ana|Ejemplo|F|ana@example.com|0000000001||||Calle1|2026-01-01|2026-12-31|0|MarcaDemo|ModeloDemo|2020|MOTOR001|CHASIS001|DEMO001|Azul
```
