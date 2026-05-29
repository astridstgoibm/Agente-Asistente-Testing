# Assistant Testing Web

Aplicación web en Next.js para analizar asistentes de Context Studio a partir de su URL y conectarlos de forma segura con un backend preparado para MCP.

## Objetivo

Permitir que cualquier persona use una URL de asistente desde un navegador, sin depender de Bob ni de una instalación local del proyecto.

## Estado actual

Este MVP ya incluye:

- Interfaz web base en [`src/app/page.tsx`](assistant-testing-web/src/app/page.tsx)
- Endpoint backend en [`src/app/api/analyze/route.ts`](assistant-testing-web/src/app/api/analyze/route.ts)
- Configuración de despliegue para [`vercel.json`](assistant-testing-web/vercel.json)
- Variables de entorno de ejemplo en [`.env.example`](assistant-testing-web/.env.example)
- Exclusión de secretos y artefactos locales en [`.gitignore`](assistant-testing-web/.gitignore)

## Flujo actual

1. El usuario pega la URL del asistente.
2. El backend extrae el `assistantId`.
3. La app valida si el servidor MCP y las credenciales están configurados vía variables de entorno.
4. La resolución automática de `contextId` queda preparada para la siguiente integración real con MCP.

## Variables de entorno

Definir estas variables en el entorno de despliegue:

```env
NEXT_PUBLIC_APP_NAME=Assistant Testing Web
CONTEXT_STUDIO_MCP_URL=https://servicesessentials.ibm.com/mcp-gateway/service/gateway/servers/8ccdd203bdee4014b08e82eedb6046e2/mcp
CONTEXT_STUDIO_GATEWAY_TOKEN=your-gateway-token
CONTEXT_STUDIO_API_KEY=your-context-studio-api-key
```

## Seguridad recomendada

- No exponer `CONTEXT_STUDIO_GATEWAY_TOKEN` en el frontend.
- No exponer `CONTEXT_STUDIO_API_KEY` en el frontend.
- Mantener todas las llamadas MCP dentro de [`POST()`](assistant-testing-web/src/app/api/analyze/route.ts:37).
- Configurar secretos solo en el proveedor de hosting.
- No subir archivos [`.env`](assistant-testing-web/.env.example) reales al repositorio.

## Despliegue sugerido en Vercel

1. Subir la carpeta del proyecto a un repositorio Git.
2. Importar el repositorio en Vercel.
3. Configurar las variables de entorno del proyecto.
4. Ejecutar el despliegue.
5. Validar que el endpoint [`POST()`](assistant-testing-web/src/app/api/analyze/route.ts:37) responda correctamente.

## Siguiente fase recomendada

- Conectar el backend al servidor MCP real.
- Resolver automáticamente `assistantId -> contextId`.
- Enviar resultados al frontend con una UI más completa.
- Agregar manejo de errores, loading y validaciones.
- Preparar autenticación empresarial si el acceso a IBM lo requiere.

## Estructura

- [`package.json`](assistant-testing-web/package.json)
- [`tsconfig.json`](assistant-testing-web/tsconfig.json)
- [`src/app/layout.tsx`](assistant-testing-web/src/app/layout.tsx)
- [`src/app/page.tsx`](assistant-testing-web/src/app/page.tsx)
- [`src/app/api/analyze/route.ts`](assistant-testing-web/src/app/api/analyze/route.ts)
- [`.env.example`](assistant-testing-web/.env.example)
- [`vercel.json`](assistant-testing-web/vercel.json)
- [`.gitignore`](assistant-testing-web/.gitignore)