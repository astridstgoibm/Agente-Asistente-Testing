type AnalyzeRequest = {
  assistantUrl: string;
};

type AnalyzeResponse = {
  assistantUrl: string;
  assistantId: string | null;
  contextId: string | null;
  mcpUrlConfigured: boolean;
  credentialsConfigured: boolean;
  notes: string[];
};

function extractAssistantId(url: string): string | null {
  const match = url.match(/\/assistants\/([a-zA-Z0-9-]+)/);
  return match?.[1] ?? null;
}

function readEnv(name: string): string {
  if (typeof globalThis === "undefined") {
    return "";
  }

  const globalWithProcess = globalThis as typeof globalThis & {
    process?: {
      env?: Record<string, string | undefined>;
    };
  };

  return globalWithProcess.process?.env?.[name] ?? "";
}

function getServerConfig() {
  const mcpUrl = readEnv("CONTEXT_STUDIO_MCP_URL");
  const gatewayToken = readEnv("CONTEXT_STUDIO_GATEWAY_TOKEN");
  const apiKey = readEnv("CONTEXT_STUDIO_API_KEY");

  return {
    mcpUrlConfigured: Boolean(mcpUrl),
    credentialsConfigured: Boolean(gatewayToken && apiKey)
  };
}

export async function POST(request: Request) {
  const body = (await request.json()) as AnalyzeRequest;
  const assistantId = extractAssistantId(body.assistantUrl);
  const serverConfig = getServerConfig();

  const response: AnalyzeResponse = {
    assistantUrl: body.assistantUrl,
    assistantId,
    contextId: null,
    mcpUrlConfigured: serverConfig.mcpUrlConfigured,
    credentialsConfigured: serverConfig.credentialsConfigured,
    notes: [
      "Se extrajo el assistantId desde la URL.",
      "La app está preparada para usar variables de entorno en hosting.",
      "La resolución automática de contextId debe conectarse al servidor MCP real desde backend."
    ]
  };

  return Response.json(response);
}

// Made with Bob
