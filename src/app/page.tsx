"use client";

import { FormEvent, useState } from "react";

type AnalyzeResponse = {
  assistantUrl: string;
  assistantId: string | null;
  contextId: string | null;
  mcpUrlConfigured: boolean;
  credentialsConfigured: boolean;
  notes: string[];
};

const inputStyle = {
  width: "100%",
  padding: "0.75rem",
  marginTop: "0.5rem",
  border: "1px solid #c6c6c6",
  borderRadius: "0.5rem"
};

const cardStyle = {
  background: "#ffffff",
  borderRadius: "1rem",
  padding: "1.5rem",
  boxShadow: "0 8px 24px rgba(0, 0, 0, 0.08)"
};

export default function HomePage() {
  const [assistantUrl, setAssistantUrl] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [result, setResult] = useState<AnalyzeResponse | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsLoading(true);
    setErrorMessage("");
    setResult(null);

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          assistantUrl
        })
      });

      if (!response.ok) {
        throw new Error("No se pudo analizar el asistente.");
      }

      const data = (await response.json()) as AnalyzeResponse;
      setResult(data);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Ocurrió un error inesperado.";
      setErrorMessage(message);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main
      style={{
        padding: "2rem",
        fontFamily: "Arial, sans-serif",
        maxWidth: "960px",
        margin: "0 auto"
      }}
    >
      <h1>Assistant Testing Web</h1>
      <p>
        MVP desplegable para analizar asistentes de Context Studio desde una URL
        y preparar su conexión segura con MCP desde backend.
      </p>

      <section style={{ ...cardStyle, marginTop: "2rem" }}>
        <form
          onSubmit={handleSubmit}
          style={{ display: "grid", gap: "1rem", maxWidth: "720px" }}
        >
          <div>
            <label htmlFor="assistantUrl">URL del asistente</label>
            <br />
            <input
              id="assistantUrl"
              name="assistantUrl"
              type="url"
              required
              value={assistantUrl}
              onChange={(event) => setAssistantUrl(event.target.value)}
              placeholder="https://servicesessentials.ibm.com/curatorai/apps/ui/explore-prompts-assistants/assistants/..."
              style={inputStyle}
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            style={{
              padding: "0.9rem 1.2rem",
              background: isLoading ? "#8d8d8d" : "#0f62fe",
              color: "#fff",
              border: "none",
              borderRadius: "0.5rem",
              cursor: isLoading ? "not-allowed" : "pointer"
            }}
          >
            {isLoading ? "Analizando..." : "Analizar asistente"}
          </button>
        </form>
      </section>

      {errorMessage ? (
        <section
          style={{
            ...cardStyle,
            marginTop: "1.5rem",
            borderLeft: "4px solid #da1e28"
          }}
        >
          <h2 style={{ marginTop: 0 }}>Error</h2>
          <p style={{ marginBottom: 0 }}>{errorMessage}</p>
        </section>
      ) : null}

      {result ? (
        <section
          style={{
            ...cardStyle,
            marginTop: "1.5rem",
            borderLeft: "4px solid #24a148"
          }}
        >
          <h2 style={{ marginTop: 0 }}>Resultado del análisis</h2>
          <p>
            <strong>Assistant URL:</strong> {result.assistantUrl}
          </p>
          <p>
            <strong>Assistant ID:</strong> {result.assistantId ?? "No detectado"}
          </p>
          <p>
            <strong>Context ID:</strong> {result.contextId ?? "Pendiente de resolver"}
          </p>
          <p>
            <strong>MCP URL configurado:</strong>{" "}
            {result.mcpUrlConfigured ? "Sí" : "No"}
          </p>
          <p>
            <strong>Credenciales configuradas en backend:</strong>{" "}
            {result.credentialsConfigured ? "Sí" : "No"}
          </p>

          <div>
            <strong>Notas:</strong>
            <ul>
              {result.notes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}
    </main>
  );
}

// Made with Bob
