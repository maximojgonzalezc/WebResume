import React from 'react';

export function ProjectDiagram({ type, title }) {
  if (type === 'ai-diagram') {
    return (
      <svg viewBox="0 0 640 360" role="img" aria-label={title}>
        <rect width="640" height="360" fill="#0f172a" />
        <rect x="40" y="130" width="150" height="100" rx="12" fill="#1e293b" stroke="#22c55e" strokeWidth="2" />
        <text x="115" y="175" textAnchor="middle" fill="#f8fafc" fontSize="16" fontWeight="700">WhatsApp</text>
        <text x="115" y="198" textAnchor="middle" fill="#94a3b8" fontSize="12">Webhook</text>

        <path d="M190 180 L240 180" stroke="#64748b" strokeWidth="3" />

        <rect x="240" y="110" width="160" height="140" rx="12" fill="#1d4ed8" />
        <text x="320" y="160" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="700">AI Agent</text>
        <text x="320" y="185" textAnchor="middle" fill="#dbeafe" fontSize="12">Catalog + Rules</text>
        <text x="320" y="206" textAnchor="middle" fill="#dbeafe" fontSize="12">Strict Guardrails</text>

        <path d="M400 155 L450 115" stroke="#64748b" strokeWidth="3" />
        <path d="M400 205 L450 245" stroke="#64748b" strokeWidth="3" />

        <rect x="450" y="65" width="150" height="90" rx="12" fill="#1e293b" stroke="#3b82f6" strokeWidth="2" />
        <text x="525" y="108" textAnchor="middle" fill="#f8fafc" fontSize="15" fontWeight="700">McSeeMo Gestão</text>
        <text x="525" y="128" textAnchor="middle" fill="#94a3b8" fontSize="12">Structured Order</text>

        <rect x="450" y="205" width="150" height="90" rx="12" fill="#1e293b" stroke="#f59e0b" strokeWidth="2" />
        <text x="525" y="248" textAnchor="middle" fill="#f8fafc" fontSize="15" fontWeight="700">Human Handoff</text>
        <text x="525" y="268" textAnchor="middle" fill="#94a3b8" fontSize="12">Audit + Escalation</text>
      </svg>
    );
  }

  if (type === 'fintech-diagram') {
    return (
      <svg viewBox="0 0 640 360" role="img" aria-label={title}>
        <rect width="640" height="360" fill="#0f172a" />
        <rect x="48" y="60" width="544" height="58" rx="10" fill="#1e293b" stroke="#3b82f6" strokeWidth="1.5" />
        <text x="320" y="95" textAnchor="middle" fill="#f8fafc" fontSize="17" fontWeight="700">Blazor / Razor Multi-Platform UI</text>

        <rect x="48" y="148" width="256" height="82" rx="10" fill="#1d4ed8" />
        <text x="176" y="184" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="700">.NET 8 Core Services</text>
        <text x="176" y="207" textAnchor="middle" fill="#dbeafe" fontSize="12">Billing · Accounting · Traceability</text>

        <rect x="336" y="148" width="256" height="82" rx="10" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
        <text x="464" y="184" textAnchor="middle" fill="#f8fafc" fontSize="16" fontWeight="700">Azure Functions</text>
        <text x="464" y="207" textAnchor="middle" fill="#94a3b8" fontSize="12">3rd-Party Integrations</text>

        <rect x="48" y="256" width="544" height="52" rx="10" fill="#1e293b" stroke="#64748b" strokeWidth="1.5" />
        <text x="320" y="287" textAnchor="middle" fill="#cbd5e1" fontSize="15" fontWeight="700">SQL Server · Unit Testing &amp; Refactoring</text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 640 360" role="img" aria-label={title}>
      <rect width="640" height="360" fill="#0f172a" />
      <rect x="52" y="64" width="536" height="62" rx="10" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.5" />
      <text x="320" y="100" textAnchor="middle" fill="#f8fafc" fontSize="17" fontWeight="700">React Customer Portal (~4M Users)</text>

      <rect x="52" y="156" width="536" height="68" rx="10" fill="#1d4ed8" />
      <text x="320" y="195" textAnchor="middle" fill="#ffffff" fontSize="17" fontWeight="700">C# · ASP.NET MVC · Microservices</text>

      <rect x="52" y="252" width="256" height="54" rx="10" fill="#1e293b" stroke="#64748b" strokeWidth="1.5" />
      <text x="180" y="284" textAnchor="middle" fill="#cbd5e1" fontSize="15" fontWeight="700">SQL Server</text>

      <rect x="332" y="252" width="256" height="54" rx="10" fill="#1e293b" stroke="#64748b" strokeWidth="1.5" />
      <text x="460" y="284" textAnchor="middle" fill="#cbd5e1" fontSize="15" fontWeight="700">Cosmos DB</text>
    </svg>
  );
}
