# Obtener cliente por contrato

<a id="obtener-cliente-por-contracto"></a>

Consulta el cliente asociado al contrato indicado.

## Solicitud

`GET /api_corporate/public/api/clients/contract?contract={contract}`

Envíe el encabezado `api-token` según la [configuración de acceso](api.md#conexión-y-autenticación).

| Parámetro de consulta | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- |
| `contract` | Texto | Sí | Número de contrato |
| `limit` | Número | No | Valor enviado al procedimiento de consulta. Predeterminado: `10`. |

## Respuesta

La respuesta se devuelve en formato JSON.


<table style="border-collapse:collapse; width:100%;">
  <tr>
    <td style="background:#333; color:#fff; padding:6px; width:120px;">data</td>
    <td style="border:1px solid #000; padding:6px;">Contiene un arreglo de objetos JSON con las informaciones del cliente</td>
  </tr>
  <tr>
    <td style="background:#333; color:#fff; padding:6px;">status</td>
    <td style="border:1px solid #000; padding:6px;">Contiene la información de estado de la respuesta.</td>
  </tr>
</table>

### Ejemplo de respuesta

Si el contrato existe entre las categorías a las que puede acceder el token obtendrá la siguiente
respuesta

```json
{
    "data": [
        {
            "row": "1",
            "category_id": "119",
            "contract": "E5BD0A70",
            "client_id": "00000000001",
            "client_id_type": "PAS",
            "names": "Ana Ejemplo",
            "gender": "f",
            "email": "ana@example.com",
            "tel_mobile1": "0000000001",
            "tel_mobile2": "0000000001",
            "tel_home": "0000000001",
            "tel_office": "",
            "birthdate": "1988-01-09 14:08:54.000",
            "contract_start": "2019-02-22 13:54:26.173",
            "contract_end": "2099-01-01 11:50:00.000",
            "contract_status": "active"
        }
    ],
    "status": {
        "status_code": "2000",
        "status_message": "Success",
        "description": "Respuesta de la petición web es correcta"
    }
}
```

Si la consulta no encuentra el contrato, devuelve `data: []` con el código de aplicación `2001`.

### Códigos de aplicación

| Código | Condición |
| --- | --- |
| `3004` | Falta el contrato. |
| `3005` | Falló la consulta. |

## Ejemplos

Use la URL asignada para su organización.

<div class="api-examples">

<details>
<summary>cURL</summary>

```bash
curl --request GET 'https://monitoreo.forcesos.com/api_corporate/public/api/clients/contract?contract={contract}' \
  --header 'api-token: {token}'
```

</details>

<details>
<summary>Java (OkHttp)</summary>

```java
OkHttpClient client = new OkHttpClient();
Request request = new Request.Builder()
    .url("https://monitoreo.forcesos.com/api_corporate/public/api/clients/contract?contract={contract}")
    .get()
    .addHeader("api-token", "{token}")
    .build();
try (Response response = client.newCall(request).execute()) {
    System.out.println(response.body().string());
}
```

</details>

<details>
<summary>PowerShell</summary>

```powershell
$request = @{
    Uri = "https://monitoreo.forcesos.com/api_corporate/public/api/clients/contract?contract={contract}"
    Method = "Get"
    Headers = @{ "api-token" = "{token}" }
}
Invoke-RestMethod @request | ConvertTo-Json -Depth 10
```

</details>

</div>
