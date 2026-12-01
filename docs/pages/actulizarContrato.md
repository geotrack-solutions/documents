# Actualizar contrato

<a id="actulizar-contrato"></a>

Actualiza en línea el estado y las fechas de inicio y fin de un contrato existente.

## Solicitud

`POST /api_corporate/public/api/clients/update`

Envíe el encabezado `api-token` según la [configuración de acceso](api.md#conexión-y-autenticación).

Envíe los campos como `multipart/form-data`.

![Campos de la solicitud](../assets/actulizarContrato.png)

| Campo | Tipo documentado | Obligatorio | Descripción |
| --- | --- | --- | --- |
| `category_id` | Entero | Sí | Identificador de la categoría del contrato. |
| `contract` | Texto | Sí | Número del contrato existente. Máximo: 50 caracteres. |
| `status` | Entero | | Estado del servicio. `0` indica inactivo y `1` indica activo. |
| `contract_start` | Texto | | Fecha de inicio del servicio. |
| `contract_end` | Texto | | Fecha de fin del servicio. |

La búsqueda del contrato usa la categoría y el número de contrato. Envíe ambas fechas si desea conservar la vigencia actual. Si omite el inicio, la API asigna la fecha actual del servidor. Si omite el fin, asigna una fecha un año después de la fecha actual. Si omite `status`, se conserva el estado existente.

## Respuesta

La respuesta se devuelve en formato JSON.

### Ejemplo de respuesta

Si el contrato a actualizar existe entre las categorías a las cuales tiene acceso y el proceso se ejecuta
exitosamente obtendrá la siguiente respuesta

```json
{
    "contract": 779757,
    "status": {
        "status_code": "2000",
        "status_message": "Success",
        "description": "Respuesta de la petición web es correcta"
    }
}
```

### Errores documentados

Si el contrato indicado no existe dentro de las categorías a las cuales tiene acceso obtendrá la siguiente
respuesta

```json
{
    "msg": "El contrato no existe",
    "errors": {
        "status_code": "3000",
        "status_message": "Bad request",
       "description": "No puede procesarse la petición debido a que esta mal formulada la dirección o es incorrecta"
    }
}
```


Si la fecha de inicio resultante es posterior a la fecha de fin

```json
{
    "msg": "La fecha inicial no puede ser mayor a la fecha final del contrato",
    "error": {
        "status_code": "5001",
        "status_message": "Not Implemented",
        "description": "La solicitud no se implementó"
    }
}
```

Si la categoría no pertenece a la organización, el cuerpo trae `msg` y `category_id`. Si faltan parámetros requeridos o su valor incumple la validación, el cuerpo trae `status` con código `3000` y el detalle en `errors`. Un fallo al guardar o preparar la notificación usa el código `5000`. La notificación se prepara después de guardar el contrato.

## Ejemplos

Use la URL asignada para su organización.

<div class="api-examples">

<details>
<summary>cURL</summary>

```bash
curl --request POST 'https://monitoreo.forcesos.com/api_corporate/public/api/clients/update' \
  --header 'api-token: {token}' \
  --form 'category_id={category_id}' \
  --form 'contract={contract}' \
  --form 'contract_start=2022-02-22 00:00:00.000' \
  --form 'contract_end=2022-09-23 00:00:00.000' \
  --form 'status=1'
```

</details>

<details>
<summary>Java (OkHttp)</summary>

```java
OkHttpClient client = new OkHttpClient();
RequestBody body = new MultipartBody.Builder()
    .setType(MultipartBody.FORM)
    .addFormDataPart("category_id", "{category_id}")
    .addFormDataPart("contract", "{contract}")
    .addFormDataPart("contract_start", "2022-02-22 00:00:00.000")
    .addFormDataPart("contract_end", "2022-09-23 00:00:00.000")
    .addFormDataPart("status", "1")
    .build();
Request request = new Request.Builder()
    .url("https://monitoreo.forcesos.com/api_corporate/public/api/clients/update")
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
    Uri = "https://monitoreo.forcesos.com/api_corporate/public/api/clients/update"
    Method = "Post"
    Headers = @{ "api-token" = "{token}" }
    Form = @{
        category_id = "{category_id}"
        contract = "{contract}"
        contract_start = "2022-02-22 00:00:00.000"
        contract_end = "2022-09-23 00:00:00.000"
        status = "1"
    }
}
Invoke-RestMethod @request | ConvertTo-Json -Depth 10
```

</details>

</div>
