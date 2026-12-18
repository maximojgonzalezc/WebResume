import fs from 'node:fs';
import fsp from 'node:fs/promises';
import path from 'node:path';
import PDFDocument from 'pdfkit';

const root = path.resolve(import.meta.dirname, '..');
const outDir = path.join(root, 'public', 'cv');
await fsp.mkdir(outDir, { recursive: true });

const CV_DATA = {
  pt: {
    filename: 'CV-Maximo-Gonzalez-PT.pdf',
    title: 'CV — Máximo González (PT)',
    header: {
      name: 'Máximo González',
      role: 'Fundador da McSeeMo · Desenvolvedor Full-Stack',
      location: 'Cabo Frio, RJ, Brasil',
      contactLine1:
        'WhatsApp: +55 54 99638-2413  ·  E-mail: maximo.j.gonzalez.c@gmail.com  ·  GitHub: github.com/maximojgonzalezc',
      contactLine2:
        'McSeeMo: mcseemo-web.maximo-j-gonzalez-c.workers.dev  ·  Demo Gestão: mcseemo-gestao.onrender.com/demo',
    },
    sections: {
      summary: 'RESUMO',
      experience: 'EXPERIÊNCIA PROFISSIONAL',
      stack: 'STACK TÉCNICO',
      languages: 'IDIOMAS',
      education: 'EDUCAÇÃO',
    },
    summary:
      'Engenheiro de software full-stack com experiência em plataformas financeiras, energia, streaming e ERP, e fundador da McSeeMo, onde crio sistemas sob medida e agentes de IA para comércios venderem e operarem melhor. Produto estrela: McSeeMo Gestão (cardápio online, pedidos multicanal, PDV, KDS, caixa com contagem cega, estoque, finanças, relatórios e atendimento via WhatsApp/IA), com demo pública online e piloto real em preparação em um comércio gastronômico de Búzios, com início previsto para dezembro de 2026.',
    experiences: [
      {
        role: 'Fundador — McSeeMo',
        period: '2026 – atual · Cabo Frio, RJ, Brasil',
        desc: 'Desenvolvimento de sistemas sob medida e agentes de IA para comércios, com McSeeMo Gestão como produto principal. Arquitetura, backend, frontend, QA, deploy e site corporativo trilíngue.',
        tech: 'React, TypeScript, Node.js/Express, PostgreSQL, Agentes de IA, Cloudflare, Netlify, Render',
      },
      {
        role: 'Independent Contractor / Software Engineer — Plataforma de serviços financeiros e capital markets',
        period: '2023 – atual · EUA (remoto)',
        desc: 'Desenvolvimento e otimização de plataforma multiplataforma que integra serviços de terceiros e gerencia unidades de negócio, contatos, clientes, faturamento, contabilidade e rastreabilidade; atuação em backend e frontend, testes unitários, refatoração e manutenção.',
        tech: '.NET 8, C#, Blazor, Razor, Azure Functions, SQL Server',
      },
      {
        role: 'Sr Full Stack Developer / Solution Consultant — Lunavi',
        period: '2021 – 2023 · EUA (remoto)',
        desc: 'Aplicação web para uma companhia de energia elétrica dos EUA com aproximadamente 4 milhões de clientes.',
        tech: 'C#, MVC, Microsserviços, SQL Server, Cosmos DB, React',
      },
      {
        role: 'Ssr Full Stack Developer — Globant',
        period: '2019 – 2021 · Argentina',
        desc: 'Desenvolvimento de aplicação fiscal para parceiros de clientes corporativos.',
        tech: 'C#, MVC, SQL Server, Angular, TypeScript',
      },
      {
        role: 'Junior Full Stack Developer — Southworks',
        period: '2018 – 2019 · Argentina',
        desc: 'Plataforma de streaming de vídeo corporativo de baixa latência.',
        tech: 'Azure Functions, C#, Cosmos DB, Vue.js, TypeScript, SCSS',
      },
      {
        role: 'Analista Técnico — Grupo Calipso',
        period: '2017 – 2018 · Argentina',
        desc: 'ERP: modelagem de fluxos de trabalho (workflows) e suporte técnico a clientes.',
        tech: 'SQL Server, PostgreSQL',
      },
    ],
    stack: [
      ['Backend', 'C# / .NET, ASP.NET Core, EF Core, Azure Functions, Node.js / Express'],
      ['Frontend', 'TypeScript, React, Vue.js, Blazor / Razor, CSS / SCSS'],
      ['Dados', 'PostgreSQL, SQL Server, MongoDB, Cosmos DB'],
      ['Cloud & Deploy', 'Cloudflare, Netlify, Render, Azure Functions'],
      ['IA & Automação', 'Agentes de IA para comércios, fluxos no WhatsApp, guardrails e supervisão (McSeeMo)'],
      ['Engenharia & Qualidade', 'Git, GitHub, BitBucket, Scrum, TDD, Unit Testing'],
    ],
    languages: 'Espanhol (nativo)  ·  Inglês (bilíngue)',
    education: 'Engenharia da Computação — Universidad Nacional de La Matanza (2015 – 2018)',
  },

  es: {
    filename: 'CV-Maximo-Gonzalez-ES.pdf',
    title: 'CV — Máximo González (ES)',
    header: {
      name: 'Máximo González',
      role: 'Fundador de McSeeMo · Desarrollador Full-Stack',
      location: 'Cabo Frio, RJ, Brasil',
      contactLine1:
        'WhatsApp: +55 54 99638-2413  ·  Email: maximo.j.gonzalez.c@gmail.com  ·  GitHub: github.com/maximojgonzalezc',
      contactLine2:
        'McSeeMo: mcseemo-web.maximo-j-gonzalez-c.workers.dev  ·  Demo Gestão: mcseemo-gestao.onrender.com/demo',
    },
    sections: {
      summary: 'RESUMEN',
      experience: 'EXPERIENCIA PROFESIONAL',
      stack: 'STACK TÉCNICO',
      languages: 'IDIOMAS',
      education: 'EDUCACIÓN',
    },
    summary:
      'Desarrollador full-stack con experiencia en plataformas financieras, energía, streaming y ERP, y fundador de McSeeMo, donde creo sistemas a medida y agentes de IA para que los comercios vendan y operen mejor. Producto estrella: McSeeMo Gestão (menú online, pedidos multicanal, PDV, KDS, caja con conteo ciego, stock, finanzas, reportes y atención por WhatsApp/IA), con demo pública online y piloto real en preparación en un comercio gastronómico de Búzios, con arranque previsto en diciembre de 2026.',
    experiences: [
      {
        role: 'Fundador — McSeeMo',
        period: '2026 – actualidad · Cabo Frio, RJ, Brasil',
        desc: 'Sistemas a medida y agentes de IA para comercios, con McSeeMo Gestão como producto estrella. Arquitectura, backend, frontend, QA, despliegue y web corporativa trilingüe.',
        tech: 'React, TypeScript, Node.js/Express, PostgreSQL, Agentes de IA, Cloudflare, Netlify, Render',
      },
      {
        role: 'Independent Contractor / Software Engineer — Plataforma de servicios financieros y capital markets',
        period: '2023 – actualidad · EE. UU. (remoto)',
        desc: 'Desarrollo y optimización de plataforma multiplataforma que integra servicios de terceros y gestiona unidades de negocio, contactos, clientes, facturación, contabilidad y trazabilidad; back y front, unit testing, refactor y mantenimiento.',
        tech: '.NET 8, C#, Blazor, Razor, Azure Functions, SQL Server',
      },
      {
        role: 'Sr Full Stack Developer / Solution Consultant — Lunavi',
        period: '2021 – 2023 · EE. UU. (remoto)',
        desc: 'Aplicación web para una utility de energía de EE. UU. con ~4 millones de clientes.',
        tech: 'C#, MVC, Microservicios, SQL Server, Cosmos DB, React',
      },
      {
        role: 'Ssr Full Stack Developer — Globant',
        period: '2019 – 2021 · Argentina',
        desc: 'Aplicación fiscal para partners de clientes corporativos.',
        tech: 'C#, MVC, SQL Server, Angular, TypeScript',
      },
      {
        role: 'Junior Full Stack Developer — Southworks',
        period: '2018 – 2019 · Argentina',
        desc: 'Plataforma de video streaming empresarial de baja latencia.',
        tech: 'Azure Functions, C#, Cosmos DB, Vue.js, TypeScript, SCSS',
      },
      {
        role: 'Analista Técnico — Grupo Calipso',
        period: '2017 – 2018 · Argentina',
        desc: 'ERP: modelado de workflows y soporte técnico a clientes.',
        tech: 'SQL Server, PostgreSQL',
      },
    ],
    stack: [
      ['Backend', 'C# / .NET, ASP.NET Core, EF Core, Azure Functions, Node.js / Express'],
      ['Frontend', 'TypeScript, React, Vue.js, Blazor / Razor, CSS / SCSS'],
      ['Datos', 'PostgreSQL, SQL Server, MongoDB, Cosmos DB'],
      ['Cloud & Deploy', 'Cloudflare, Netlify, Render, Azure Functions'],
      ['IA & Automatización', 'Agentes de IA para comercios, flujos por WhatsApp, guardrails y supervisión (McSeeMo)'],
      ['Ingeniería & Calidad', 'Git, GitHub, BitBucket, Scrum, TDD, Unit Testing'],
    ],
    languages: 'Español (nativo)  ·  Inglés (bilingüe)',
    education: 'Ingeniería en Computación — Universidad Nacional de La Matanza (2015 – 2018)',
  },

  en: {
    filename: 'CV-Maximo-Gonzalez-EN.pdf',
    title: 'CV — Máximo González (EN)',
    header: {
      name: 'Máximo González',
      role: 'Founder of McSeeMo · Full-Stack Developer',
      location: 'Cabo Frio, RJ, Brazil',
      contactLine1:
        'WhatsApp: +55 54 99638-2413  ·  Email: maximo.j.gonzalez.c@gmail.com  ·  GitHub: github.com/maximojgonzalezc',
      contactLine2:
        'McSeeMo: mcseemo-web.maximo-j-gonzalez-c.workers.dev  ·  Gestão Demo: mcseemo-gestao.onrender.com/demo',
    },
    sections: {
      summary: 'SUMMARY',
      experience: 'WORK EXPERIENCE',
      stack: 'TECH STACK',
      languages: 'LANGUAGES',
      education: 'EDUCATION',
    },
    summary:
      'Full-stack software engineer experienced in financial services, energy, video streaming, and ERP platforms, and founder of McSeeMo, building custom software systems and AI agents for businesses. Flagship product: McSeeMo Gestão (online menu, multi-channel orders, POS, KDS, blind-count cash register, inventory, finance, reports, and WhatsApp/AI support), featuring a public online demo and a real pilot in preparation at a food & beverage business in Búzios, scheduled to launch in December 2026.',
    experiences: [
      {
        role: 'Founder — McSeeMo',
        period: '2026 – present · Cabo Frio, RJ, Brazil',
        desc: 'Custom systems and AI agents for businesses, with McSeeMo Gestão as flagship product. Product architecture, backend, frontend, QA, deployment, and trilingual corporate web.',
        tech: 'React, TypeScript, Node.js/Express, PostgreSQL, AI Agents, Cloudflare, Netlify, Render',
      },
      {
        role: 'Independent Contractor / Software Engineer — Financial Services & Capital Markets Platform',
        period: '2023 – present · US (remote)',
        desc: 'Development and optimization of a cross-platform system integrating third-party services and managing business units, contacts, clients, billing, accounting, and traceability; backend & frontend, unit testing, refactoring, and maintenance.',
        tech: '.NET 8, C#, Blazor, Razor, Azure Functions, SQL Server',
      },
      {
        role: 'Sr Full Stack Developer / Solution Consultant — Lunavi',
        period: '2021 – 2023 · US (remote)',
        desc: 'Web application for a US energy utility serving approximately 4 million customers.',
        tech: 'C#, MVC, Microservices, SQL Server, Cosmos DB, React',
      },
      {
        role: 'Ssr Full Stack Developer — Globant',
        period: '2019 – 2021 · Argentina',
        desc: 'Tax application built for enterprise client partners.',
        tech: 'C#, MVC, SQL Server, Angular, TypeScript',
      },
      {
        role: 'Junior Full Stack Developer — Southworks',
        period: '2018 – 2019 · Argentina',
        desc: 'Low-latency enterprise video streaming platform.',
        tech: 'Azure Functions, C#, Cosmos DB, Vue.js, TypeScript, SCSS',
      },
      {
        role: 'Technical Analyst — Grupo Calipso',
        period: '2017 – 2018 · Argentina',
        desc: 'ERP: client workflow modeling and technical support.',
        tech: 'SQL Server, PostgreSQL',
      },
    ],
    stack: [
      ['Backend', 'C# / .NET, ASP.NET Core, EF Core, Azure Functions, Node.js / Express'],
      ['Frontend', 'TypeScript, React, Vue.js, Blazor / Razor, CSS / SCSS'],
      ['Data', 'PostgreSQL, SQL Server, MongoDB, Cosmos DB'],
      ['Cloud & Deploy', 'Cloudflare, Netlify, Render, Azure Functions'],
      ['AI & Automation', 'AI agents for commerce, WhatsApp flows, guardrails & oversight (McSeeMo)'],
      ['Engineering & Quality', 'Git, GitHub, BitBucket, Scrum, TDD, Unit Testing'],
    ],
    languages: 'Spanish (native)  ·  English (bilingual)',
    education: 'Computer Engineering (Ingeniería en Computación) — Universidad Nacional de La Matanza (2015 – 2018)',
  },
};

const COLORS = {
  navy: '#0f172a',
  blue: '#1d4ed8',
  slate: '#334155',
  muted: '#475569',
  border: '#cbd5e1',
};

function drawSectionHeader(doc, title) {
  if (doc.y > 720) {
    doc.addPage();
  }
  doc.moveDown(0.5);
  doc.font('Helvetica-Bold').fontSize(10.5).fillColor(COLORS.blue).text(title);
  const y = doc.y + 2;
  doc
    .moveTo(doc.page.margins.left, y)
    .lineTo(doc.page.width - doc.page.margins.right, y)
    .lineWidth(0.8)
    .strokeColor(COLORS.border)
    .stroke();
  doc.y = y + 6;
}

async function generatePdf(data) {
  const filePath = path.join(outDir, data.filename);
  const doc = new PDFDocument({
    size: 'A4',
    margins: { top: 38, bottom: 38, left: 42, right: 42 },
    info: {
      Title: data.title,
      Author: 'Máximo González',
    },
  });

  const stream = fs.createWriteStream(filePath);
  doc.pipe(stream);

  // Header
  doc.font('Helvetica-Bold').fontSize(20).fillColor(COLORS.navy).text(data.header.name);
  doc.font('Helvetica-Bold').fontSize(11).fillColor(COLORS.blue).text(data.header.role);
  doc.moveDown(0.15);
  doc.font('Helvetica').fontSize(9.5).fillColor(COLORS.slate).text(data.header.location);
  doc.font('Helvetica').fontSize(8.8).fillColor(COLORS.muted).text(data.header.contactLine1);
  doc.font('Helvetica').fontSize(8.8).fillColor(COLORS.muted).text(data.header.contactLine2);

  // Summary
  drawSectionHeader(doc, data.sections.summary);
  doc.font('Helvetica').fontSize(9.4).fillColor(COLORS.navy).text(data.summary, { lineGap: 1.5 });

  // Experience
  drawSectionHeader(doc, data.sections.experience);
  for (const exp of data.experiences) {
    if (doc.y > 700) {
      doc.addPage();
    }
    doc.font('Helvetica-Bold').fontSize(9.8).fillColor(COLORS.navy).text(exp.role);
    doc.font('Helvetica-Bold').fontSize(8.6).fillColor(COLORS.blue).text(exp.period);
    doc.font('Helvetica').fontSize(9.1).fillColor(COLORS.slate).text(exp.desc, { lineGap: 1.2 });
    doc.font('Helvetica-Oblique').fontSize(8.5).fillColor(COLORS.muted).text(exp.tech);
    doc.moveDown(0.45);
  }

  // Stack
  drawSectionHeader(doc, data.sections.stack);
  for (const [group, items] of data.stack) {
    doc
      .font('Helvetica-Bold')
      .fontSize(9.1)
      .fillColor(COLORS.navy)
      .text(`${group}: `, { continued: true })
      .font('Helvetica')
      .fillColor(COLORS.slate)
      .text(items);
    doc.moveDown(0.15);
  }

  // Languages
  drawSectionHeader(doc, data.sections.languages);
  doc.font('Helvetica').fontSize(9.3).fillColor(COLORS.navy).text(data.languages);

  // Education
  drawSectionHeader(doc, data.sections.education);
  doc.font('Helvetica').fontSize(9.3).fillColor(COLORS.navy).text(data.education);

  doc.end();

  await new Promise((resolve, reject) => {
    stream.on('finish', resolve);
    stream.on('error', reject);
  });
}

for (const lang of ['pt', 'es', 'en']) {
  await generatePdf(CV_DATA[lang]);
  console.log(`Generated ${CV_DATA[lang].filename}`);
}
