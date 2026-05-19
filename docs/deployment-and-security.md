# Deployment and Security

## Production deployment goal

Expose [`Assistant Testing Web`](assistant-testing-web/README.md) as a hosted web application so end users only need a browser and the assistant URL.

## Recommended production architecture

- Frontend: [`src/app/page.tsx`](assistant-testing-web/src/app/page.tsx)
- Backend API: [`POST()`](assistant-testing-web/src/app/api/analyze/route.ts:44)
- Secrets storage: hosting provider environment variables
- Hosting target: [`vercel.json`](assistant-testing-web/vercel.json)

## Secure credential flow

### Recommended model

End users should submit only the assistant URL.

The backend should own:

- `CONTEXT_STUDIO_MCP_URL`
- `CONTEXT_STUDIO_GATEWAY_TOKEN`
- `CONTEXT_STUDIO_API_KEY`

This keeps MCP credentials out of the browser and avoids exposing secrets in client-side code.

### Do not use this in production

Do not ask end users to paste:

- gateway token
- API key
- backend secrets

Those values must remain server-side and be consumed only from [`POST()`](assistant-testing-web/src/app/api/analyze/route.ts:44).

## Required environment variables

```env
NEXT_PUBLIC_APP_NAME=Assistant Testing Web
CONTEXT_STUDIO_MCP_URL=https://servicesessentials.ibm.com/mcp-gateway/service/gateway/servers/8ccdd203bdee4014b08e82eedb6046e2/mcp
CONTEXT_STUDIO_GATEWAY_TOKEN=your-gateway-token
CONTEXT_STUDIO_API_KEY=your-context-studio-api-key
```

## Deployment checklist

1. Push the project to a Git repository.
2. Import the repository into Vercel.
3. Configure the environment variables listed in [`.env.example`](assistant-testing-web/.env.example).
4. Deploy the application.
5. Verify that [`POST()`](assistant-testing-web/src/app/api/analyze/route.ts:44) can read the server environment.
6. Test assistant URL analysis from the hosted UI.
7. Add the real MCP request to resolve `assistantId -> contextId`.

## Next backend milestone

Enhance [`POST()`](assistant-testing-web/src/app/api/analyze/route.ts:44) to:

- validate assistant URLs
- call the Context Studio MCP backend
- resolve `contextId`
- return structured errors
- support future testing workflows

## Notes

- [`.gitignore`](assistant-testing-web/.gitignore) already excludes local env files.
- [`.env.example`](assistant-testing-web/.env.example) documents required configuration.
- [`README.md`](assistant-testing-web/README.md) documents the MVP and deployment path.