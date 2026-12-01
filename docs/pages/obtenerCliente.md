# Obtener clientes

Consulta los clientes de la organización asociada a la credencial. Puede filtrar por contrato, referencia o categoría.

## Solicitud

`GET /api_corporate/public/api/clients`

Envíe el encabezado `api-token` según la [configuración de acceso](api.md#conexión-y-autenticación).

| Parámetro de consulta | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- |
| `contract` | Texto | No | Número de contrato. |
| `reference` | Texto | No | Referencia del cliente. |
| `category` | Identificador | No | Categoría del cliente. |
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
```json
 { "data" : [ {
            "row": "10",
            "category_id": "119",
            "contract": "AB-123-56",
            "client_id": "E-0123-00123",
            "client_id_type": "CED",
            "names": "Ana Ejemplo",
            "gender": "f",
            "email": "ana@example.com",
            "tel_mobile1": "0000000001",
            "tel_mobile2": "0000000001",
            "tel_home": "",
            "tel_office": "",
            "birthdate": "1978-04-16 12:22:42.000",
            "contract_start": "2018-06-04 18:59:49.000",
            "contract_end": "2019-06-04 18:59:49.000",
            "contract_status": "inactive"
        }
    ],
    "status": {
        "status_code": "2000",
        "status_message": "Success",
        "description": "Respuesta de la petición web es correcta"
    }
}
```

Si la consulta no devuelve filas, `data` es un arreglo vacío y el código de aplicación es `2001`.

### Códigos de aplicación

| Código | Condición |
| --- | --- |
| `3005` | Falló la consulta. |

## Ejemplos

Use la URL asignada para su organización.

<div class="api-examples">

<details>
<summary>cURL</summary>

```bash
curl --request GET 'https://monitoreo.forcesos.com/api_corporate/public/api/clients' \
  --header 'api-token: {token}'
```

</details>

<details>
<summary>Java (OkHttp)</summary>

```java
OkHttpClient client = new OkHttpClient();
Request request = new Request.Builder()
    .url("https://monitoreo.forcesos.com/api_corporate/public/api/clients")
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
    Uri = "https://monitoreo.forcesos.com/api_corporate/public/api/clients"
    Method = "Get"
    Headers = @{ "api-token" = "{token}" }
}
Invoke-RestMethod @request | ConvertTo-Json -Depth 10
```

</details>

</div>
