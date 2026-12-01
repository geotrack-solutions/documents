# Carga de archivo de clientes

Carga y valida un archivo TXT para la categoría indicada. Los lotes aceptados pasan al [proceso por lotes](procesamiento.md), que se ejecuta cada cuatro horas.

## Acceso

`POST /api_corporate/public/api/clients/batch`

Envíe el encabezado `api-token` según la [configuración de acceso](api.md#conexión-y-autenticación). Confirme el identificador de la categoría habilitada para su organización.

## Prepare y envíe el archivo

<a id="solicitud"></a>

Para enviar un archivo, use `multipart/form-data`. El servicio también admite el contenido TXT directamente en `clients` como campo de texto de formulario o como cadena en un cuerpo `application/json` que incluya `category_id`.

![Campos de la solicitud](../assets/CargaArchivoClientes.png)

La imagen muestra los parámetros del envío multipart.

| Campo | Tipo documentado | Obligatorio | Contenido |
| --- | --- | --- | --- |
| `clients` | Archivo | Sí | Archivo TXT. |
| `category_id` | Entero | Sí | Identificador de la categoría de los clientes del archivo. |

### Formato TXT para la API

Use 23 campos separados por `|` en cada fila, sin encabezado. Las primeras 22 posiciones siguen el orden del [diccionario TXT](formatoArchivo.md). La posición 23 corresponde a `extraJsonData`. Si no envía datos estructurados adicionales, deje esa posición vacía y conserve el separador final. Confirme el esquema de datos adicionales con Geotrack Solutions si lo necesita.

La API omite las líneas en blanco y descarta las filas con un número incorrecto de campos. Las reglas de validación pueden variar según la categoría. Si se dejan vacías las fechas, la API asigna la fecha actual para el inicio y un año después para el fin.

```text
DEMO-001|DEMO001|CED|Ana|Ejemplo|F|ana@example.com|0000000001||||Calle1|2026-01-01|2026-12-31|0||||||||
```

## Verifique la recepción y la validación

<a id="respuesta"></a>

Un lote aceptado devuelve `action: "replace"` e incluye `import_id` para seguimiento. Los campos `valid` y `failed` contienen recuentos en texto. `data` contiene los errores detectados durante la validación de las filas con 23 campos.

### Ejemplo de respuesta

```json
{
  "action": "replace",
  "valid": "Datos válidos 1",
  "failed": "Datos no válidos 0",
  "data": [],
  "msg": "Lote validado correctamente",
  "import_id": 5845,
  "date": "2026-01-15 14:01:35"
}
```

### Errores y resultados parciales

| Resultado | Respuesta |
| --- | --- |
| Falta la categoría | HTTP `400` con `msg`, `options` y `error`. |
| Categoría ajena a la organización | El cuerpo incluye `msg` y `field_data`. |
| Falta el archivo o campo `clients`, o falla la lectura de la carga | HTTP `422` con `msg` y `error`. |
| Archivo vacío o sin filas con 23 campos | `action: false` con `msg` y detalles en `context`. |
| Más del 3 % de las filas con 23 campos falla la validación de campos | `action: false` con los recuentos y el detalle de errores por fila en `data`. |
| Hasta el 3 % de las filas con 23 campos falla la validación de campos | El servicio puede aceptar el lote con las filas válidas e incluir el detalle de las restantes en `data`. |
| Datos adicionales rechazados | El cuerpo indica el error de datos adicionales y la fila en `row`. |

Las filas descartadas por número incorrecto de campos quedan fuera del cálculo porcentual. Si el lote se acepta, compruebe la cantidad de filas válidas contra el archivo enviado, además de revisar `failed` y `data`.

## Consulte el resultado final

El proceso de lotes se ejecuta cada cuatro horas. Conserve `import_id` y consulte el [reporte del lote](reporteProcesamientolote.md) por el medio habilitado para su organización.

## Ejemplos de envío

<a id="ejemplos"></a>

Use la URL asignada para su organización.

<div class="api-examples">

<details>
<summary>cURL</summary>

```bash
curl --request POST 'https://monitoreo.forcesos.com/api_corporate/public/api/clients/batch' \
  --header 'api-token: {token}' \
  --form 'clients=@./clientes.txt' \
  --form 'category_id={category_id}'
```

</details>

<details>
<summary>Java (OkHttp)</summary>

```java
OkHttpClient client = new OkHttpClient();
RequestBody body = new MultipartBody.Builder()
    .setType(MultipartBody.FORM)
    .addFormDataPart("clients", "clientes.txt",
        RequestBody.create(MediaType.parse("application/octet-stream"), new File("clientes.txt")))
    .addFormDataPart("category_id", "{category_id}")
    .build();
Request request = new Request.Builder()
    .url("https://monitoreo.forcesos.com/api_corporate/public/api/clients/batch")
    .post(body)
    .addHeader("api-token", "{token}")
    .build();
try (Response response = client.newCall(request).execute()) {
    System.out.println(response.body().string());
}
```

</details>

<details>
<summary>PowerShell 7</summary>

```powershell
$request = @{
    Uri = "https://monitoreo.forcesos.com/api_corporate/public/api/clients/batch"
    Method = "Post"
    Headers = @{ "api-token" = "{token}" }
    Form = @{
        clients = (Get-Item -LiteralPath "./clientes.txt")
        category_id = "{category_id}"
    }
}
Invoke-RestMethod @request | ConvertTo-Json -Depth 10
```

</details>

</div>
