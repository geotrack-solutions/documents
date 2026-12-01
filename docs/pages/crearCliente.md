# Crear cliente

Crea un cliente en una categoría a la que tiene acceso la credencial. La activación individual se ejecuta en línea.

## Solicitud

`POST /api_corporate/public/api/clients`

Envíe el encabezado `api-token` según la [configuración de acceso](api.md#conexión-y-autenticación).

Envíe los campos como `multipart/form-data`.

![Campos de la solicitud](../assets/crearCliente.png)

| Campo | Tipo documentado | Obligatorio | Descripción |
| --- | --- | --- | --- |
| `category_id` | Entero | Sí | Categoría del cliente. |
| `contract` | Texto | Sí | Número de contrato. |
| `client_id` | Texto | Sí | Cédula, pasaporte o RUC. |
| `client_id_type` | Texto | | Tipo de identificación. La ficha enumera `CED`, `PAS` y `RUC`. |
| `name` | Texto | Sí | Nombres del cliente. |
| `sname` | Texto | | Apellidos del cliente. |
| `gender` | Texto | | Género del cliente. La ficha enumera `M` y `F`. |
| `email` | Texto | | Correo del cliente. |
| `tel_mobile1` | Texto | Sí | Teléfono móvil principal. |
| `tel_mobile2` | | | Teléfono móvil secundario. |
| `address` | Texto | Según categoría | Dirección. Se exige para la categoría de asistencia residencial. |
| `tel_res` | | | Teléfono residencial. |
| `tel_office` | | | Teléfono de oficina. |
| `birthdate` | | | Fecha de nacimiento. |
| `contract_start` | | | Fecha de inicio del contrato. |
| `contract_end` | | | Fecha de fin del contrato. |

Las celdas vacías corresponden a propiedades que la ficha de parámetros deja sin especificar. El código lee `tel_mobile2` para el móvil secundario.

El servidor comprueba si el contrato ya existe en la categoría indicada. Cuando se omite la fecha de inicio, usa la fecha y hora actuales del servidor. Si se omite la fecha de fin, usa `2099-12-31 23:59:59`. La fecha de inicio debe ser igual o anterior a la de fin.

## Respuesta

La respuesta se devuelve en formato JSON.


<table style="border-collapse:collapse; width:100%;">
  <tr>
    <td style="background:#333; color:#fff; padding:6px; width:120px;">client</td>
    <td style="border:1px solid #000; padding:6px;">Identificador del nuevo cliente</td>
  </tr>

  <tr>
    <td style="background:#333; color:#fff; padding:6px;">contract</td>
    <td style="border:1px solid #000; padding:6px;">Identificador del nuevo contrato</td>
  </tr>

  <tr>
    <td style="background:#333; color:#fff; padding:6px;">status</td>
    <td style="border:1px solid #000; padding:6px;">Contiene la información de estado de la respuesta.</td>
  </tr>
</table>

### Ejemplo de respuesta

Si el token provisto tiene acceso a la categoría especificada, obtendrá una respuesta parecida a la
siguiente

```json
{
    "client": "724983",
    "contract": "845513",
    "status": {
        "status_code": "2000",
        "status_message": "Success",
        "description": "Respuesta de la petición web es correcta"
    }
}
```

### Errores documentados

Si el número de contrato ya existe en la categoría, la respuesta incluye el contrato indicado.

```json
{
    "msg": "Ya existe un cliente con éste número de contrato",
    "parameter": "00000000001",
    "error": {
        "status_code": "5001",
        "status_message": "Not Implemented",
        "description": "La solicitud no se implementó"
    }
}
```

Si al intentar crear un nuevo cliente indicando una categoría inexistente o a la cual no tiene acceso
obtendrá la siguiente respuesta.

```json
{
    "msg": "Esta categoría no pertenece al corporativo",
    "error": {
        "status_code": "3004",
        "status_message": "Not Found",
        "description": "El recurso solicitado no existe"
    }
}
```

### Códigos de aplicación

| Código | Condición |
| --- | --- |
| `3004` | Falta la categoría o la categoría no pertenece a la organización. |
| `5001` | El contrato ya existe, falta la dirección requerida o las fechas están invertidas. |
| `3000` | Falló la creación o su notificación. |

## Ejemplos

Use la URL asignada para su organización.

<div class="api-examples">

<details>
<summary>cURL</summary>

```bash
curl --request POST 'https://monitoreo.forcesos.com/api_corporate/public/api/clients' \
  --header 'api-token: {token}' \
  --form 'category_id=100' \
  --form 'contract=00000000001' \
  --form 'client_id=00000000001' \
  --form 'client_id_type=ced' \
  --form 'name=Ana' \
  --form 'sname=Ejemplo' \
  --form 'gender=m' \
  --form 'email=ana@example.com' \
  --form 'tel_mobile1=0000000001' \
  --form 'tel_mobile2=0000000001' \
  --form 'tel_res=0000000001' \
  --form 'tel_office=0000000001' \
  --form 'birthdate=1983-02-01' \
  --form 'contract_start=2022-02-22' \
  --form 'contract_end=2022-02-23'
```

</details>

<details>
<summary>Java (OkHttp)</summary>

```java
OkHttpClient client = new OkHttpClient();
RequestBody body = new MultipartBody.Builder()
    .setType(MultipartBody.FORM)
    .addFormDataPart("category_id", "100")
    .addFormDataPart("contract", "00000000001")
    .addFormDataPart("client_id", "00000000001")
    .addFormDataPart("client_id_type", "ced")
    .addFormDataPart("name", "Ana")
    .addFormDataPart("sname", "Ejemplo")
    .addFormDataPart("gender", "m")
    .addFormDataPart("email", "ana@example.com")
    .addFormDataPart("tel_mobile1", "0000000001")
    .addFormDataPart("tel_mobile2", "0000000001")
    .addFormDataPart("tel_res", "0000000001")
    .addFormDataPart("tel_office", "0000000001")
    .addFormDataPart("birthdate", "1983-02-01")
    .addFormDataPart("contract_start", "2022-02-22")
    .addFormDataPart("contract_end", "2022-02-23")
    .build();
Request request = new Request.Builder()
    .url("https://monitoreo.forcesos.com/api_corporate/public/api/clients")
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
    Uri = "https://monitoreo.forcesos.com/api_corporate/public/api/clients"
    Method = "Post"
    Headers = @{ "api-token" = "{token}" }
    Form = @{
        category_id = "100"
        contract = "00000000001"
        client_id = "00000000001"
        client_id_type = "ced"
        name = "Ana"
        sname = "Ejemplo"
        gender = "m"
        email = "ana@example.com"
        tel_mobile1 = "0000000001"
        tel_mobile2 = "0000000001"
        tel_res = "0000000001"
        tel_office = "0000000001"
        birthdate = "1983-02-01"
        contract_start = "2022-02-22"
        contract_end = "2022-02-23"
    }
}
Invoke-RestMethod @request | ConvertTo-Json -Depth 10
```

</details>

</div>
