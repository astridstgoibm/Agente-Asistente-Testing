"use client";

import { ChangeEvent, FormEvent, useMemo, useState } from "react";

type AnalyzeResponse = {
  assistantUrl: string;
  assistantId: string | null;
  contextId: string | null;
  mcpUrlConfigured: boolean;
  credentialsConfigured: boolean;
  notes: string[];
};

type MetricCardProps = {
  label: string;
  value: string;
  tone: "default" | "success" | "warning";
};

type DetailCardProps = {
  title: string;
  value: string;
  helper: string;
};

function getMetricToneClassName(tone: MetricCardProps["tone"]) {
  if (tone === "success") {
    return "metric-card metric-card-success";
  }

  if (tone === "warning") {
    return "metric-card metric-card-warning";
  }

  return "metric-card";
}

function MetricCard({ label, value, tone }: MetricCardProps) {
  return (
    <article className={getMetricToneClassName(tone)}>
      <span className="metric-card-label">{label}</span>
      <strong className="metric-card-value">{value}</strong>
    </article>
  );
}

function DetailCard({ title, value, helper }: DetailCardProps) {
  return (
    <article className="detail-card">
      <span className="detail-card-title">{title}</span>
      <strong className="detail-card-value">{value}</strong>
      <p className="detail-card-helper">{helper}</p>
    </article>
  );
}

export default function HomePage() {
  const [assistantUrl, setAssistantUrl] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [result, setResult] = useState<AnalyzeResponse | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsLoading(true);
    setErrorMessage("");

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

  const assistantSummary = useMemo(() => {
    if (!result) {
      return {
        assistantName: "IBM Curator Assistant",
        assistantId: "Pendiente de análisis",
        contextId: "Pendiente de resolver",
        model: "granite-3-8b-instruct",
        environment: "Producción",
        mcpStatus: "Sin validar"
      };
    }

    return {
      assistantName: "IBM Curator Assistant",
      assistantId: result.assistantId ?? "No detectado",
      contextId: result.contextId ?? "Pendiente de resolver",
      model: "granite-3-8b-instruct",
      environment: "Producción",
      mcpStatus:
        result.mcpUrlConfigured && result.credentialsConfigured
          ? "Configurado"
          : "Configuración incompleta"
    };
  }, [result]);

  const sidebarItems = [
    "Resumen general",
    "Modelo",
    "Contexto",
    "Estado MCP",
    "Notas del análisis"
  ];

  return (
    <main className="dashboard-shell">
      <aside className="dashboard-sidebar">
        <div className="sidebar-brand">
          <div className="sidebar-brand-badge">AT</div>
          <div>
            <p className="sidebar-brand-title">Assistant Testing</p>
            <p className="sidebar-brand-subtitle">Professional Dashboard</p>
          </div>
        </div>

        <nav className="sidebar-nav">
          {sidebarItems.map((item) => (
            <button key={item} className="sidebar-nav-item" type="button">
              {item}
            </button>
          ))}
        </nav>

        <section className="sidebar-status">
          <p className="sidebar-section-label">Estado actual</p>
          <div className="status-pill">
            {result ? "Análisis disponible" : "Esperando análisis"}
          </div>
          <p className="sidebar-status-text">
            Usa una URL de asistente para poblar el resumen y validar la
            configuración MCP del backend.
          </p>
        </section>
      </aside>

      <section className="dashboard-content">
        <header className="dashboard-hero">
          <div>
            <p className="hero-eyebrow">Context Studio Assistant Intelligence</p>
            <h1 className="hero-title">Panel de control del asistente</h1>
            <p className="hero-description">
              Visualiza el resumen del asistente, el modelo estimado, el contexto
              y el estado de integración con MCP desde una experiencia tipo
              dashboard.
            </p>
          </div>

          <div className="hero-actions">
            <span className="hero-badge">Deploy-ready</span>
            <span className="hero-badge hero-badge-muted">Next.js + MCP</span>
          </div>
        </header>

        <section className="dashboard-grid">
          <article className="dashboard-panel dashboard-panel-form">
            <div className="panel-header">
              <div>
                <p className="panel-eyebrow">Ingreso</p>
                <h2 className="panel-title">Analizar asistente</h2>
              </div>
            </div>

            <form className="assistant-form" onSubmit={handleSubmit}>
              <label className="field-label" htmlFor="assistantUrl">
                URL del asistente
              </label>
              <input
                id="assistantUrl"
                name="assistantUrl"
                className="field-input"
                type="url"
                required
                value={assistantUrl}
                onChange={(event: ChangeEvent<HTMLInputElement>) =>
                  setAssistantUrl(event.target.value)
                }
                placeholder="https://servicesessentials.ibm.com/curatorai/apps/ui/explore-prompts-assistants/assistants/..."
              />

              <button className="primary-button" disabled={isLoading} type="submit">
                {isLoading ? "Analizando..." : "Analizar asistente"}
              </button>
            </form>

            {errorMessage ? (
              <div className="feedback-card feedback-card-error">
                <strong>Error de análisis</strong>
                <p>{errorMessage}</p>
              </div>
            ) : null}
          </article>

          <article className="dashboard-panel">
            <div className="panel-header">
              <div>
                <p className="panel-eyebrow">KPIs</p>
                <h2 className="panel-title">Resumen ejecutivo</h2>
              </div>
            </div>

            <div className="metrics-grid">
              <MetricCard
                label="Modelo"
                value={assistantSummary.model}
                tone="default"
              />
              <MetricCard
                label="Contexto"
                value={assistantSummary.contextId}
                tone="warning"
              />
              <MetricCard
                label="Estado MCP"
                value={assistantSummary.mcpStatus}
                tone={
                  assistantSummary.mcpStatus === "Configurado"
                    ? "success"
                    : "warning"
                }
              />
            </div>
          </article>

          <article className="dashboard-panel dashboard-panel-wide">
            <div className="panel-header">
              <div>
                <p className="panel-eyebrow">Assistant overview</p>
                <h2 className="panel-title">Resumen del asistente</h2>
              </div>
            </div>

            <div className="details-grid">
              <DetailCard
                title="Nombre"
                value={assistantSummary.assistantName}
                helper="Nombre visible del asistente en la interfaz."
              />
              <DetailCard
                title="Assistant ID"
                value={assistantSummary.assistantId}
                helper="Extraído desde la URL cuando el análisis se ejecuta."
              />
              <DetailCard
                title="Modelo"
                value={assistantSummary.model}
                helper="Dato simulado mientras se conecta el backend real."
              />
              <DetailCard
                title="Context ID"
                value={assistantSummary.contextId}
                helper="Pendiente de resolverse desde MCP."
              />
              <DetailCard
                title="Entorno"
                value={assistantSummary.environment}
                helper="Estado visual de trabajo actual del dashboard."
              />
              <DetailCard
                title="MCP"
                value={assistantSummary.mcpStatus}
                helper="Valida URL y credenciales configuradas en backend."
              />
            </div>
          </article>

          <article className="dashboard-panel">
            <div className="panel-header">
              <div>
                <p className="panel-eyebrow">Health</p>
                <h2 className="panel-title">Estado MCP</h2>
              </div>
            </div>

            <div className="status-list">
              <div className="status-row">
                <span>Servidor MCP</span>
                <strong>
                  {result?.mcpUrlConfigured ? "Configurado" : "No configurado"}
                </strong>
              </div>
              <div className="status-row">
                <span>Credenciales backend</span>
                <strong>
                  {result?.credentialsConfigured ? "Configuradas" : "Pendientes"}
                </strong>
              </div>
              <div className="status-row">
                <span>Resolución de contexto</span>
                <strong>{result?.contextId ? "Disponible" : "Pendiente"}</strong>
              </div>
            </div>
          </article>

          <article className="dashboard-panel">
            <div className="panel-header">
              <div>
                <p className="panel-eyebrow">Insights</p>
                <h2 className="panel-title">Notas del análisis</h2>
              </div>
            </div>

            <ul className="notes-list">
              {(result?.notes ?? [
                "El modelo todavía es un valor visual simulado.",
                "La integración MCP real resolverá el contextId y metadata avanzada.",
                "La interfaz ya está preparada para crecer hacia un dashboard de testing."
              ]).map((note) => (
                <li key={note} className="notes-item">
                  {note}
                </li>
              ))}
            </ul>
          </article>
        </section>
      </section>
    </main>
  );
}

// Made with Bob
