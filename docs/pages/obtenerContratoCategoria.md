# Obtener contratos por categoría

Lista los contratos de la categoría solicitada.

## Solicitud

`GET /api_corporate/public/api/clients/get-contracts-by-category?category={category}`

Envíe el encabezado `api-token` según la [configuración de acceso](api.md#conexión-y-autenticación).

| Parámetro de consulta | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- |
| `category` | Identificador numérico | Sí | Identificador de la categoría que se desea consultar. |
| `limit` | Número | No | Valor enviado al procedimiento de consulta. Predeterminado: `10`. |

## Respuesta

La respuesta se devuelve en formato JSON.

<table style="border-collapse:collapse; width:100%;">
  <tr>
    <td style="background:#333; color:#fff; padding:6px; width:120px;">data</td>
    <td style="border:1px solid #000; padding:6px;">Contiene un arreglo de objetos JSON con las informaciones de los contratos pertenecientes a
la categoría provista </td>
  </tr>
</table>

![Campos de la respuesta](../assets/categoriaporcontrato.png)

<table style="border-collapse:collapse; width:100%;">
  <tr>
    <td style="background: #333; color: #fff; padding: 8px; width: 120px; border: 1px solid #000;">status</td>
    <td style="padding: 8px; border: 1px solid #000;">
      Contiene la información de estado de la respuesta.
    </td>
  </tr>
</table>


### Ejemplo de respuesta

Si el token provisto tiene acceso a la categoría especificada, obtendrá una respuesta parecida a la
siguiente

```json
{
    "data": [
        {
            "row": "1",
            "corp_name": "ORGANIZACION DEMO",
            "category_id": "119",
            "client_category_name": "1",
            "category_status": "1",
            "contract_number": "E5BD0A70",
            "contract_status": "active",
            "contract_start": "2019-02-22 13:54:26.173",
            "contract_end": "2099-01-01 11:50:00.000"
        },
        {
            "row": "2",
            "corp_name": "ORGANIZACION DEMO",
            "category_id": "119",
            "client_category_name": "1",
            "category_status": "1",
            "contract_number": "2205181116",
            "contract_status": "active",
            "contract_start": "2022-07-20 16:07:58.820",
            "contract_end": "2025-07-31 00:00:00.000"
        }

    ],
    "status": {
        "status_code": "2000",
        "status_message": "Success",
        "description": "Respuesta de la petición web es correcta"
    }
}

```

### Errores documentados

Si el token no tiene acceso a la categoría solicitada o la categoría no existe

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
| `3004` | La categoría no pertenece a la organización. |
| `3005` | Falta la categoría o falló la consulta. |

## Ejemplos

Use la URL asignada para su organización.

<div class="api-examples">

<details>
<summary>cURL</summary>

```bash
curl --request GET 'https://monitoreo.forcesos.com/api_corporate/public/api/clients/get-contracts-by-category?category={category}' \
  --header 'api-token: {token}'
```

</details>

<details>
<summary>Java (OkHttp)</summary>

```java
OkHttpClient client = new OkHttpClient();
Request request = new Request.Builder()
    .url("https://monitoreo.forcesos.com/api_corporate/public/api/clients/get-contracts-by-category?category={category}")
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
    Uri = "https://monitoreo.forcesos.com/api_corporate/public/api/clients/get-contracts-by-category?category={category}"
    Method = "Get"
    Headers = @{ "api-token" = "{token}" }
}
Invoke-RestMethod @request | ConvertTo-Json -Depth 10
```

</details>

</div>
