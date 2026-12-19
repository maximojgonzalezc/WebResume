export const CONTACT_INFO = {
  name: 'Máximo González',
  brand: 'McSeeMo',
  email: 'maximo.j.gonzalez.c@gmail.com',
  whatsappDisplay: '+55 54 99638-2413',
  whatsappNumber: '5554996382413',
  githubUrl: 'https://github.com/maximojgonzalezc',
  corporateUrl: 'https://mcseemo-web.maximo-j-gonzalez-c.workers.dev/',
  gestaoUrl: 'https://mcseemo-web.maximo-j-gonzalez-c.workers.dev/gestao',
  gestaoDemoUrl: 'https://mcseemo-gestao.onrender.com/demo',
  siteUrl: 'https://maximogonzalez.netlify.app/',
  city: 'Cabo Frio, RJ — Brasil',
};

export const CV_FILES = {
  pt: '/cv/CV-Maximo-Gonzalez-PT.pdf',
  es: '/cv/CV-Maximo-Gonzalez-ES.pdf',
  en: '/cv/CV-Maximo-Gonzalez-EN.pdf',
};

export function getCvUrl(lang = 'pt') {
  return CV_FILES[lang] || CV_FILES.pt;
}

export function buildWhatsAppUrl(lang = 'pt') {
  const messages = {
    pt: 'Olá Máximo, vi seu portfólio (maximogonzalez.netlify.app) e gostaria de conversar sobre um sistema ou projeto.',
    es: 'Hola Máximo, vi tu portfolio (maximogonzalez.netlify.app) y me gustaría conversar sobre un sistema o proyecto.',
    en: 'Hi Máximo, I saw your portfolio (maximogonzalez.netlify.app) and would like to talk about a system or project.',
  };
  const text = messages[lang] || messages.pt;
  return `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export function buildMailtoUrl(lang = 'pt') {
  const templates = {
    pt: {
      subject: 'Contato via portfólio — maximogonzalez.netlify.app',
      body: 'Olá Máximo,\n\nEntrei em contato pelo seu portfólio (https://maximogonzalez.netlify.app/).\n\nAssunto / Projeto:\n',
    },
    es: {
      subject: 'Contacto desde portfolio — maximogonzalez.netlify.app',
      body: 'Hola Máximo,\n\nTe escribo desde tu portfolio (https://maximogonzalez.netlify.app/).\n\nAsunto / Proyecto:\n',
    },
    en: {
      subject: 'Contact via portfolio — maximogonzalez.netlify.app',
      body: 'Hi Máximo,\n\nI am reaching out from your portfolio (https://maximogonzalez.netlify.app/).\n\nTopic / Project:\n',
    },
  };
  const tpl = templates[lang] || templates.pt;
  return `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(tpl.subject)}&body=${encodeURIComponent(tpl.body)}`;
}

// Dimensions are updated after asset optimization in Step 2
export const IMAGE_META = {
  profile: {
    webp: '/images/profile.webp',
    jpg: '/images/profile.jpg',
    width: 640,
    height: 640,
  },
  gestao: {
    menu: { src: '/images/gestao/menu-pt.webp', width: 1280, height: 720 },
    pdv: { src: '/images/gestao/pdv-pt.webp', width: 1280, height: 720 },
    kds: { src: '/images/gestao/kds-pt.webp', width: 1280, height: 720 },
    dashboard: { src: '/images/gestao/dashboard-pt.webp', width: 1280, height: 720 },
    corp: { src: '/images/gestao/mcseemo-corp.webp', width: 1200, height: 630 },
  },
};

export const CONTENT = {
  pt: {
    htmlLang: 'pt-BR',
    meta: {
      title: 'Máximo González — Fundador da McSeeMo · Desenvolvedor Full-Stack em Cabo Frio',
      description:
        'Máximo González, fundador da McSeeMo e desenvolvedor full-stack em Cabo Frio, RJ. Sistemas sob medida, McSeeMo Gestão e agentes de IA para comércios no Brasil e times remotos.',
    },
    nav: {
      skipToContent: 'Ir para o conteúdo principal',
      menuOpenLabel: 'Abrir menu de navegação',
      menuCloseLabel: 'Fechar menu de navegação',
      langGroupLabel: 'Selecionar idioma',
      switchToLight: 'Ativar modo claro',
      switchToDark: 'Ativar modo escuro',
      links: [
        { id: 'gestao', label: 'McSeeMo Gestão' },
        { id: 'mcseemo', label: 'McSeeMo' },
        { id: 'projetos', label: 'Projetos' },
        { id: 'experiencia', label: 'Experiência' },
        { id: 'stack', label: 'Stack' },
        { id: 'contato', label: 'Contato' },
      ],
    },
    hero: {
      eyebrow: 'Cabo Frio, RJ — atendimento para todo o Brasil',
      title: 'Máximo González',
      role: 'Fundador da McSeeMo · Desenvolvedor full-stack',
      pitch:
        'Crio sistemas sob medida e agentes de IA para comércios venderem e operarem melhor.',
      subPitch:
        'Também atuo como engenheiro full-stack sênior em produtos críticos de fintech, energia e plataformas em nuvem.',
      ctaPrimary: 'Ver McSeeMo Gestão',
      ctaWhatsApp: 'Falar no WhatsApp',
      ctaDemo: 'Testar demo online',
      ctaCv: 'Baixar CV',
      languagesLabel: 'Idiomas do site: PT · ES · EN',
      profileAlt: 'Retrato profissional de Máximo González, fundador da McSeeMo e desenvolvedor full-stack',
    },
    proofLabel: 'Resumo',
    proof: [
      {
        title: 'Produto em demo pública',
        detail: 'McSeeMo Gestão disponível online para testar fluxo completo de operação.',
      },
      {
        title: 'Piloto em Búzios',
        detail:
          'Piloto real em preparação em um comércio gastronômico de Búzios, com início previsto para dezembro de 2026.',
      },
      {
        title: 'Experiência desde 2017',
        detail:
          'Sistemas financeiros, energia (~4M clientes), streaming corporativo e ERP em produção.',
      },
      {
        title: 'Full-Stack + Agentes de IA',
        detail: 'Desenvolvimento completo de arquitetura, backend, frontend, QA e automação.',
      },
    ],
    featured: {
      badge: 'Caso principal · Produto próprio',
      heading: 'McSeeMo Gestão',
      subtitle:
        'Sistema operacional para comércios gastronômicos: do cardápio digital à cozinha, caixa e atendimento com IA.',
      pilotNote:
        'Piloto real em preparação em um comércio gastronômico de Búzios, com início previsto para dezembro de 2026.',
      blocks: [
        {
          label: 'Problema',
          text: 'Pedidos espalhados entre WhatsApp, balcão e mesas, caixa sem fechamento controlado, estoque desatualizado e cozinha operando sem fila organizada.',
        },
        {
          label: 'Solução',
          text: 'Cardápio online, pedidos multicanal, PDV, KDS para cozinha, caixa com contagem cega, controle de estoque, finanças, relatórios e atendimento via WhatsApp/IA.',
        },
        {
          label: 'Prova e estado',
          text: 'Demo pública ativa, página de produto publicada e piloto real em preparação em um comércio gastronômico de Búzios, com início previsto para dezembro de 2026.',
        },
        {
          label: 'Meu papel e stack',
          text: 'Produto, arquitetura, desenvolvimento full-stack, QA e deploy. Construído com Node.js/Express, React, TypeScript, PostgreSQL, integrações WhatsApp/IA e hospedagem em Render e Cloudflare.',
        },
      ],
      ctaDemo: 'Testar demo online',
      ctaProduct: 'Ver página do Gestão',
      galleryLabel: 'Capturas reais do McSeeMo Gestão',
      screenshots: [
        {
          id: 'menu',
          label: 'Cardápio online',
          imageKey: 'menu',
          alt: 'Captura real do cardápio digital online do McSeeMo Gestão para clientes',
          caption: 'Cardápio digital online pensado para pedidos rápidos no celular.',
        },
        {
          id: 'pdv',
          label: 'PDV e caixa',
          imageKey: 'pdv',
          alt: 'Captura real do ponto de venda e gestão de caixa do McSeeMo Gestão',
          caption: 'PDV ágil para balcão e mesas com controle operacional de caixa.',
        },
        {
          id: 'kds',
          label: 'Cozinha (KDS)',
          imageKey: 'kds',
          alt: 'Captura real da tela de cozinha KDS do McSeeMo Gestão com fila de pedidos',
          caption: 'Monitor de cozinha (KDS) para ordenar preparo e reduzir erros.',
        },
        {
          id: 'dashboard',
          label: 'Painel gerencial',
          imageKey: 'dashboard',
          alt: 'Captura real do painel gerencial com relatórios financeiros e estoque do McSeeMo Gestão',
          caption: 'Visão gerencial de vendas, finanças e estoque em tempo real.',
        },
      ],
    },
    mcseemo: {
      badge: 'Empresa · Cabo Frio e Região dos Lagos',
      heading: 'McSeeMo: software e IA que resolvem operação real',
      lead: 'Não vendo tecnologia abstrata: desenho e entrego sistemas sob medida, agentes de IA supervisados e presença web pronta para gerar contatos no WhatsApp.',
      pillars: [
        {
          title: 'Sistemas sob medida',
          text: 'Plataformas web para operação comercial, controle de pedidos, estoque, financeiro e integrações com APIs externas.',
        },
        {
          title: 'Agentes de IA com guardrails',
          text: 'Atendimento e triagem automatizada via WhatsApp com regras claras de escopo, validação de dados e repasse imediato para humano quando necessário.',
        },
        {
          title: 'Web corporativa trilíngue',
          text: 'Posicionamento comercial, tour interativo de produto e captação direta pelo WhatsApp em português, espanhol e inglês.',
        },
      ],
      ctaSite: 'Visitar site da McSeeMo',
      ctaWhatsApp: 'Conversar sobre um projeto',
    },
    projects: {
      badge: 'Portfólio selecionado',
      heading: 'Projetos e casos reais',
      subtitle:
        'Seleção enxuta com contexto de negócio, arquitetura e escopo real — sem projetos de tutorial.',
      detailsBtn: 'Ver detalhes',
      liveLinkLabel: 'Acessar',
      modalCloseLabel: 'Fechar detalhes do projeto',
      modalLabels: {
        status: 'Estado',
        problem: 'Contexto e problema',
        solution: 'Arquitetura e entrega',
        guardrails: 'Limites e supervisão',
        stack: 'Stack',
        visit: 'Abrir link',
      },
      items: [
        {
          id: 'mcseemo-corp',
          title: 'McSeeMo — Site Corporativo Trilíngue',
          benefit:
            'Canal comercial da empresa em PT/ES/EN com tour do Gestão e captação direta no WhatsApp.',
          tags: ['Web Corporativa', 'PT · ES · EN', 'Cloudflare'],
          status: 'Em produção',
          imageKey: 'corp',
          alt: 'Captura do site corporativo da McSeeMo',
          liveUrl: CONTACT_INFO.corporateUrl,
          problem:
            'Comércios locais precisavam entender rapidamente o que a McSeeMo entrega sem jargão técnico, em português, espanhol ou inglês.',
          solution:
            'Site corporativo trilíngue com identidade própria, página dedicada para o McSeeMo Gestão, tour visual em etapas e botão direto para WhatsApp.',
          stack: ['React', 'TypeScript', 'Cloudflare Workers', 'SEO'],
        },
        {
          id: 'ai-agents',
          title: 'Agentes de IA e Automação para Comércios',
          benefit:
            'Triagem de pedidos, dúvidas de cardápio e encaminhamento operacional via WhatsApp com supervisão humana.',
          tags: ['Agentes de IA', 'WhatsApp', 'Guardrails'],
          status: 'Integrado ao Gestão',
          visualType: 'ai-diagram',
          problem:
            'Atendentes perdem vendas no WhatsApp respondendo perguntas repetitivas em horários de pico ou digitando pedidos manualmente.',
          solution:
            'Fluxo automatizado conectado ao catálogo e às regras do comércio para responder horários, itens e direcionar pedidos estruturados.',
          guardrails:
            'O que faz: responde dúvidas com base nos dados reais do comércio e coleta dados de pedido. O que não faz: não inventa preços nem aprova exceções financeiras. Supervisão: logs auditáveis e transferência imediata para um atendente humano.',
          stack: ['LLMs', 'Node.js', 'Webhooks WhatsApp', 'Validação estrita'],
        },
        {
          id: 'fintech-us',
          title: 'Plataforma Fintech & Capital Markets (EUA)',
          benefit:
            'Engenharia full-stack contínua em sistema multiplataforma de faturamento, contabilidade e rastreabilidade.',
          tags: ['.NET 8 / Blazor', 'Azure Functions', 'SQL Server'],
          status: '2023 – atual · Remoto EUA',
          visualType: 'fintech-diagram',
          problem:
            'Operações financeiras com múltiplas unidades de negócio exigem integração confiável com serviços de terceiros e rastreabilidade contábil precisa.',
          solution:
            'Desenvolvimento e otimização de backend e frontend, refatoração de fluxos críticos, testes unitários e manutenção evolutiva (cliente confidencial).',
          stack: ['.NET 8', 'C#', 'Blazor', 'Razor', 'Azure Functions', 'SQL Server', 'Unit Testing'],
        },
        {
          id: 'energy-utility',
          title: 'Plataforma Web para Utility de Energia (~4M clientes)',
          benefit:
            'Consultoria e desenvolvimento full-stack em sistema de atendimento em larga escala nos EUA.',
          tags: ['C# / Microsserviços', 'React', 'Cosmos DB'],
          status: '2021 – 2023 · Lunavi',
          visualType: 'energy-diagram',
          problem:
            'Atender milhões de usuários finais em serviços essenciais demanda microsserviços estáveis e interface responsiva.',
          solution:
            'Implementação de funcionalidades em arquitetura distribuída com C#, MVC, microsserviços, bancos relacionais/NoSQL e frontend React.',
          stack: ['C#', 'ASP.NET MVC', 'Microsserviços', 'SQL Server', 'Cosmos DB', 'React'],
        },
      ],
    },
    experience: {
      badge: 'Trajetória verificável',
      heading: 'Experiência profissional',
      subtitle: 'Histórico contínuo desde 2017 entre produtos próprios e times internacionais.',
      educationTitle: 'Formação acadêmica',
      educationItem: {
        institution: 'Universidad Nacional de La Matanza (UNLaM)',
        program: 'Engenharia da Computação (Ingeniería en Computación)',
        period: '2015 – 2018',
      },
      items: [
        {
          period: '2026 – atual',
          role: 'Fundador',
          company: 'McSeeMo',
          location: 'Cabo Frio, RJ · Brasil',
          summary:
            'Desenvolvimento de sistemas sob medida e agentes de IA para comércios, com McSeeMo Gestão como produto principal.',
          stack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Agentes de IA', 'Cloudflare', 'Render'],
        },
        {
          period: '2023 – atual',
          role: 'Independent Contractor / Software Engineer',
          company: 'Plataforma de serviços financeiros e capital markets (cliente confidencial)',
          location: 'EUA · Remoto',
          summary:
            'Desenvolvimento e otimização de plataforma multiplataforma que integra serviços de terceiros e gerencia unidades de negócio, contatos, clientes, faturamento, contabilidade e rastreabilidade; atuação em backend e frontend, testes unitários, refatoração e manutenção.',
          stack: ['.NET 8', 'C#', 'Blazor', 'Razor', 'Azure Functions', 'SQL Server'],
        },
        {
          period: '2021 – 2023',
          role: 'Sr Full Stack Developer / Solution Consultant',
          company: 'Lunavi',
          location: 'EUA · Remoto',
          summary:
            'Desenvolvimento de aplicação web para uma companhia de energia elétrica dos EUA com aproximadamente 4 milhões de clientes.',
          stack: ['C#', 'MVC', 'Microsserviços', 'SQL Server', 'Cosmos DB', 'React'],
        },
        {
          period: '2019 – 2021',
          role: 'Ssr Full Stack Developer',
          company: 'Globant',
          location: 'Remoto / Argentina',
          summary: 'Desenvolvimento de aplicação fiscal para parceiros de clientes corporativos.',
          stack: ['C#', 'MVC', 'SQL Server', 'Angular', 'TypeScript'],
        },
        {
          period: '2018 – 2019',
          role: 'Junior Full Stack Developer',
          company: 'Southworks',
          location: 'Argentina',
          summary:
            'Plataforma de streaming de vídeo corporativo de baixa latência para cliente canadense.',
          stack: ['Azure Functions', 'C#', 'Cosmos DB', 'Vue.js', 'TypeScript', 'SCSS'],
        },
        {
          period: '2017 – 2018',
          role: 'Analista Técnico',
          company: 'Grupo Calipso',
          location: 'Argentina',
          summary:
            'ERP líder na Argentina: modelagem de fluxos de trabalho (workflows) e suporte técnico a clientes.',
          stack: ['SQL Server', 'PostgreSQL', 'Workflows ERP'],
        },
      ],
    },
    stack: {
      badge: 'Capacidades técnicas',
      heading: 'Stack técnico agrupado',
      subtitle: 'Tecnologias usadas em produção hoje — sem barras de porcentagem arbitrárias.',
      categories: [
        {
          name: 'Backend',
          items: ['C# / .NET', 'ASP.NET Core', 'EF Core', 'Azure Functions', 'Node.js / Express'],
        },
        {
          name: 'Frontend',
          items: ['TypeScript', 'React', 'Vue.js', 'Blazor / Razor', 'CSS / SCSS'],
        },
        {
          name: 'Dados',
          items: ['PostgreSQL', 'SQL Server', 'MongoDB', 'Cosmos DB'],
        },
        {
          name: 'Cloud & Deploy',
          items: ['Cloudflare', 'Netlify', 'Render', 'Azure Functions'],
        },
        {
          name: 'IA & Automação',
          items: [
            'Agentes de IA para comércios',
            'Fluxos no WhatsApp',
            'Guardrails e supervisão (McSeeMo)',
          ],
        },
        {
          name: 'Engenharia & Qualidade',
          items: ['Git', 'GitHub', 'BitBucket', 'Scrum', 'TDD', 'Unit Testing'],
        },
      ],
    },
    aboutMe: {
      badge: 'Sobre mim',
      heading: 'Engenharia confiável e proximidade comercial',
      paragraphs: [
        'Sou argentino radicado em Cabo Frio, RJ, construindo a McSeeMo para ajudar comércios locais e de todo o Brasil a operarem com software próprio e prático.',
        'Em paralelo, sigo atuando de forma remota como engenheiro full-stack em sistemas financeiros internacionais — combinando rigor de engenharia com entregas rápidas orientadas a negócio.',
      ],
      languagesTitle: 'Idiomas verificados',
      languages: [
        { name: 'Espanhol', level: 'Nativo' },
        { name: 'Inglês', level: 'Bilíngue' },
      ],
    },
    contact: {
      badge: 'Contato direto',
      heading: 'Vamos conversar sobre o seu sistema ou equipe',
      subtitle:
        'Para comércios em Cabo Frio, Búzios e todo o Brasil ou projetos remotos: respondo mais rápido pelo WhatsApp.',
      whatsappCardTitle: 'WhatsApp principal',
      whatsappAction: 'Chamar no WhatsApp',
      emailCardTitle: 'E-mail profissional',
      githubCardTitle: 'Código e repositórios',
      cvCardTitle: 'Currículo em PDF',
      cvAction: 'Baixar CV',
      locationTitle: 'Localização e disponibilidade',
      locationText:
        'Cabo Frio, RJ — atendimento presencial na Região dos Lagos e remoto para todo o Brasil, LATAM e EUA.',
      formTitle: 'Enviar mensagem pelo formulário',
      labels: {
        name: 'Nome',
        email: 'E-mail',
        message: 'Mensagem',
        honeypot: 'Não preencha este campo',
      },
      placeholders: {
        name: 'Seu nome',
        email: 'voce@empresa.com',
        message: 'Conte rapidamente o que você precisa (McSeeMo Gestão, sistema sob medida ou vaga/projeto).',
      },
      submitIdle: 'Enviar mensagem',
      submitLoading: 'Enviando...',
      errors: {
        name: 'Informe seu nome (mínimo 2 caracteres).',
        email: 'Informe um e-mail válido.',
        message: 'Escreva uma mensagem com pelo menos 10 caracteres.',
        tooFast: 'Aguarde um instante antes de enviar novamente.',
        network:
          'Não foi possível enviar o formulário agora. Por favor, escreva diretamente pelo WhatsApp ou e-mail.',
      },
      successTitle: 'Mensagem enviada com sucesso',
      successBody:
        'Obrigado pelo contato! Recebi sua mensagem e responderei em breve. Se preferir resposta imediata, fale comigo no WhatsApp.',
      sendAnother: 'Enviar outra mensagem',
    },
    footer: {
      rights: 'Todos os direitos reservados.',
      builtIn: 'Cabo Frio, RJ · Brasil',
      links: [
        { label: 'WhatsApp', hrefType: 'whatsapp' },
        { label: 'E-mail', hrefType: 'email' },
        { label: 'GitHub', href: CONTACT_INFO.githubUrl },
        { label: 'McSeeMo', href: CONTACT_INFO.corporateUrl },
        { label: 'McSeeMo Gestão', href: CONTACT_INFO.gestaoUrl },
      ],
    },
  },

  es: {
    htmlLang: 'es',
    meta: {
      title: 'Máximo González — Fundador de McSeeMo · Desarrollador Full-Stack en Cabo Frio',
      description:
        'Máximo González, fundador de McSeeMo y desarrollador full-stack en Cabo Frio, Brasil. Sistemas a medida, McSeeMo Gestão y agentes de IA para comercios y equipos remotos.',
    },
    nav: {
      skipToContent: 'Ir al contenido principal',
      menuOpenLabel: 'Abrir menú de navegación',
      menuCloseLabel: 'Cerrar menú de navegación',
      langGroupLabel: 'Seleccionar idioma',
      switchToLight: 'Activar modo claro',
      switchToDark: 'Activar modo oscuro',
      links: [
        { id: 'gestao', label: 'McSeeMo Gestão' },
        { id: 'mcseemo', label: 'McSeeMo' },
        { id: 'projetos', label: 'Proyectos' },
        { id: 'experiencia', label: 'Experiencia' },
        { id: 'stack', label: 'Stack' },
        { id: 'contato', label: 'Contacto' },
      ],
    },
    hero: {
      eyebrow: 'Cabo Frio, Brasil — trabajo remoto para LATAM y atención en Brasil',
      title: 'Máximo González',
      role: 'Fundador de McSeeMo · Desarrollador full-stack',
      pitch:
        'Creo sistemas a medida y agentes de IA para que los comercios vendan y operen mejor.',
      subPitch:
        'Además trabajo como ingeniero full-stack senior en plataformas críticas de servicios financieros, energía y nube.',
      ctaPrimary: 'Ver McSeeMo Gestão',
      ctaWhatsApp: 'Hablar por WhatsApp',
      ctaDemo: 'Probar demo pública',
      ctaCv: 'Descargar CV',
      languagesLabel: 'Idiomas del sitio: PT · ES · EN',
      profileAlt: 'Retrato profesional de Máximo González, fundador de McSeeMo y desarrollador full-stack',
    },
    proofLabel: 'Resumen',
    proof: [
      {
        title: 'Producto con demo pública',
        detail: 'McSeeMo Gestão disponible online para recorrer el flujo operativo completo.',
      },
      {
        title: 'Piloto en Búzios',
        detail:
          'Piloto real en preparación en un comercio gastronómico de Búzios, con arranque previsto en diciembre de 2026.',
      },
      {
        title: 'Experiencia desde 2017',
        detail:
          'Sistemas financieros, energía (~4M clientes), streaming corporativo y ERP en producción.',
      },
      {
        title: 'Full-Stack + Agentes de IA',
        detail: 'Entrega integral de arquitectura, backend, frontend, QA y automatización.',
      },
    ],
    featured: {
      badge: 'Caso principal · Producto propio',
      heading: 'McSeeMo Gestão',
      subtitle:
        'Sistema operativo para comercios gastronómicos: del menú online a cocina, caja y atención con IA.',
      pilotNote:
        'Piloto real en preparación en un comercio gastronómico de Búzios, con arranque previsto en diciembre de 2026.',
      blocks: [
        {
          label: 'Problema',
          text: 'Pedidos dispersos entre WhatsApp, mostrador y mesas, caja sin cierre controlado, stock desactualizado y cocina trabajando sin orden claro.',
        },
        {
          label: 'Solución',
          text: 'Menú online, pedidos multicanal, PDV, KDS para cocina, caja con conteo ciego, stock, finanzas, reportes y atención por WhatsApp/IA.',
        },
        {
          label: 'Prueba y estado',
          text: 'Demo pública activa, web de producto publicada y piloto real en preparación en un comercio gastronómico de Búzios, con arranque previsto en diciembre de 2026.',
        },
        {
          label: 'Mi rol y stack',
          text: 'Producto, arquitectura, desarrollo full-stack, QA y despliegue. Construido con Node.js/Express, React, TypeScript, PostgreSQL, integraciones WhatsApp/IA y despliegue en Render y Cloudflare.',
        },
      ],
      ctaDemo: 'Probar demo online',
      ctaProduct: 'Ver página de Gestão',
      galleryLabel: 'Capturas reales de McSeeMo Gestão',
      screenshots: [
        {
          id: 'menu',
          label: 'Menú online',
          imageKey: 'menu',
          alt: 'Captura real del menú digital online de McSeeMo Gestão',
          caption: 'Menú digital online optimizado para pedidos rápidos desde el celular.',
        },
        {
          id: 'pdv',
          label: 'PDV y caja',
          imageKey: 'pdv',
          alt: 'Captura real del punto de venta y caja de McSeeMo Gestão',
          caption: 'Punto de venta ágil para mostrador y mesas con control de caja.',
        },
        {
          id: 'kds',
          label: 'Cocina (KDS)',
          imageKey: 'kds',
          alt: 'Captura real del monitor de cocina KDS de McSeeMo Gestão',
          caption: 'Pantalla de cocina (KDS) para ordenar la preparación y reducir errores.',
        },
        {
          id: 'dashboard',
          label: 'Panel de gestión',
          imageKey: 'dashboard',
          alt: 'Captura real del tablero gerencial con ventas y stock de McSeeMo Gestão',
          caption: 'Vista gerencial de ventas, finanzas y stock en tiempo real.',
        },
      ],
    },
    mcseemo: {
      badge: 'Empresa · Cabo Frio y LATAM',
      heading: 'McSeeMo: software e IA para operación real',
      lead: 'No vendo humo técnico: diseño y pongo en producción sistemas a medida, agentes de IA supervisados y sitios comerciales enfocados en conversión por WhatsApp.',
      pillars: [
        {
          title: 'Sistemas a medida',
          text: 'Plataformas web para operación comercial, gestión de pedidos, stock, facturación e integraciones con APIs externas.',
        },
        {
          title: 'Agentes de IA con guardrails',
          text: 'Atención y toma guiada por WhatsApp con reglas estrictas de alcance, validación de datos y derivación humana inmediata.',
        },
        {
          title: 'Web corporativa trilingüe',
          text: 'Posicionamiento claro, tour interactivo del producto y captación directa por WhatsApp en portugués, español e inglés.',
        },
      ],
      ctaSite: 'Visitar web de McSeeMo',
      ctaWhatsApp: 'Hablar sobre un proyecto',
    },
    projects: {
      badge: 'Portfolio seleccionado',
      heading: 'Proyectos y casos reales',
      subtitle:
        'Casos concretos con contexto de negocio, arquitectura y alcance verificable — sin proyectos de tutorial.',
      detailsBtn: 'Ver detalles',
      liveLinkLabel: 'Abrir',
      modalCloseLabel: 'Cerrar detalles del proyecto',
      modalLabels: {
        status: 'Estado',
        problem: 'Contexto y problema',
        solution: 'Arquitectura y entrega',
        guardrails: 'Límites y supervisión',
        stack: 'Stack',
        visit: 'Abrir enlace',
      },
      items: [
        {
          id: 'mcseemo-corp',
          title: 'McSeeMo — Web Corporativa Trilingüe',
          benefit:
            'Canal comercial de McSeeMo en PT/ES/EN con tour de Gestão y captación directa por WhatsApp.',
          tags: ['Web Corporativa', 'PT · ES · EN', 'Cloudflare'],
          status: 'En producción',
          imageKey: 'corp',
          alt: 'Captura de la web corporativa de McSeeMo',
          liveUrl: CONTACT_INFO.corporateUrl,
          problem:
            'Los comercios necesitaban entender en segundos qué resuelve McSeeMo sin tecnicismos, en portugués, español o inglés.',
          solution:
            'Sitio corporativo trilingüe con identidad propia, página de producto de Gestão, tour por pasos y contacto directo a WhatsApp.',
          stack: ['React', 'TypeScript', 'Cloudflare Workers', 'SEO'],
        },
        {
          id: 'ai-agents',
          title: 'Agentes de IA y Automatización para Comercios',
          benefit:
            'Atención inicial, consultas de catálogo y derivación operativa por WhatsApp con supervisión humana.',
          tags: ['Agentes de IA', 'WhatsApp', 'Guardrails'],
          status: 'Integrado en Gestão',
          visualType: 'ai-diagram',
          problem:
            'Los locales pierden ventas en WhatsApp al responder consultas repetitivas en horas pico o cargar pedidos manualmente.',
          solution:
            'Flujo automatizado conectado al catálogo y reglas del comercio para responder dudas frecuentes y estructurar pedidos.',
          guardrails:
            'Qué hace: responde con datos reales del catálogo y recopila información del pedido. Qué no hace: no inventa precios ni aprueba excepciones financieras. Supervisión: registro auditable y pase inmediato a un operador humano.',
          stack: ['LLMs', 'Node.js', 'Webhooks WhatsApp', 'Validación estricta'],
        },
        {
          id: 'fintech-us',
          title: 'Plataforma Fintech & Capital Markets (EE. UU.)',
          benefit:
            'Ingeniería full-stack continua en plataforma multiplataforma de facturación, contabilidad y trazabilidad.',
          tags: ['.NET 8 / Blazor', 'Azure Functions', 'SQL Server'],
          status: '2023 – actualidad · Remoto EE. UU.',
          visualType: 'fintech-diagram',
          problem:
            'Operaciones financieras con múltiples unidades de negocio requieren integración confiable con terceros y trazabilidad contable.',
          solution:
            'Desarrollo y optimización back y front, unit testing, refactorización y mantenimiento continuo (cliente confidencial).',
          stack: ['.NET 8', 'C#', 'Blazor', 'Razor', 'Azure Functions', 'SQL Server', 'Unit Testing'],
        },
        {
          id: 'energy-utility',
          title: 'Plataforma Web para Utility de Energía (~4M clientes)',
          benefit:
            'Consultoría y desarrollo full-stack para operación de servicios públicos a gran escala en EE. UU.',
          tags: ['C# / Microservicios', 'React', 'Cosmos DB'],
          status: '2021 – 2023 · Lunavi',
          visualType: 'energy-diagram',
          problem:
            'Dar servicio web a millones de usuarios requiere microservicios estables y una interfaz clara.',
          solution:
            'Implementación full-stack en arquitectura distribuida con C#, MVC, microservicios, SQL Server, Cosmos DB y React.',
          stack: ['C#', 'ASP.NET MVC', 'Microservicios', 'SQL Server', 'Cosmos DB', 'React'],
        },
      ],
    },
    experience: {
      badge: 'Trayectoria verificable',
      heading: 'Experiencia profesional',
      subtitle: 'Recorrido continuo desde 2017 entre producto propio y equipos internacionales.',
      educationTitle: 'Educación',
      educationItem: {
        institution: 'Universidad Nacional de La Matanza (UNLaM)',
        program: 'Ingeniería en Computación',
        period: '2015 – 2018',
      },
      items: [
        {
          period: '2026 – actualidad',
          role: 'Fundador',
          company: 'McSeeMo',
          location: 'Cabo Frio, Brasil',
          summary:
            'Sistemas a medida y agentes de IA para comercios, con McSeeMo Gestão como producto estrella.',
          stack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Agentes de IA', 'Cloudflare', 'Render'],
        },
        {
          period: '2023 – actualidad',
          role: 'Independent Contractor / Software Engineer',
          company: 'Plataforma de servicios financieros y capital markets (cliente confidencial)',
          location: 'EE. UU. · Remoto',
          summary:
            'Desarrollo y optimización de plataforma multiplataforma que integra servicios de terceros y gestiona unidades de negocio, contactos, clientes, facturación, contabilidad y trazabilidad; back y front, unit testing, refactor y mantenimiento.',
          stack: ['.NET 8', 'C#', 'Blazor', 'Razor', 'Azure Functions', 'SQL Server'],
        },
        {
          period: '2021 – 2023',
          role: 'Sr Full Stack Developer / Solution Consultant',
          company: 'Lunavi',
          location: 'EE. UU. · Remoto',
          summary:
            'Aplicación web para una utility de energía de EE. UU. con ~4 millones de clientes.',
          stack: ['C#', 'MVC', 'Microservicios', 'SQL Server', 'Cosmos DB', 'React'],
        },
        {
          period: '2019 – 2021',
          role: 'Ssr Full Stack Developer',
          company: 'Globant',
          location: 'Argentina / Remoto',
          summary: 'Aplicación fiscal para partners de clientes corporativos.',
          stack: ['C#', 'MVC', 'SQL Server', 'Angular', 'TypeScript'],
        },
        {
          period: '2018 – 2019',
          role: 'Junior Full Stack Developer',
          company: 'Southworks',
          location: 'Argentina',
          summary:
            'Video streaming empresarial de baja latencia para cliente canadiense.',
          stack: ['Azure Functions', 'C#', 'Cosmos DB', 'Vue.js', 'TypeScript', 'SCSS'],
        },
        {
          period: '2017 – 2018',
          role: 'Analista Técnico',
          company: 'Grupo Calipso',
          location: 'Argentina',
          summary:
            'ERP líder en Argentina: modelado de workflows y soporte a clientes.',
          stack: ['SQL Server', 'PostgreSQL', 'Workflows ERP'],
        },
      ],
    },
    stack: {
      badge: 'Capacidades técnicas',
      heading: 'Stack técnico agrupado',
      subtitle: 'Tecnologías que uso en producción — sin barras de porcentaje.',
      categories: [
        {
          name: 'Backend',
          items: ['C# / .NET', 'ASP.NET Core', 'EF Core', 'Azure Functions', 'Node.js / Express'],
        },
        {
          name: 'Frontend',
          items: ['TypeScript', 'React', 'Vue.js', 'Blazor / Razor', 'CSS / SCSS'],
        },
        {
          name: 'Datos',
          items: ['PostgreSQL', 'SQL Server', 'MongoDB', 'Cosmos DB'],
        },
        {
          name: 'Cloud & Deploy',
          items: ['Cloudflare', 'Netlify', 'Render', 'Azure Functions'],
        },
        {
          name: 'IA & Automatización',
          items: [
            'Agentes de IA para comercios',
            'Flujos por WhatsApp',
            'Guardrails y supervisión (McSeeMo)',
          ],
        },
        {
          name: 'Ingeniería & Calidad',
          items: ['Git', 'GitHub', 'BitBucket', 'Scrum', 'TDD', 'Unit Testing'],
        },
      ],
    },
    aboutMe: {
      badge: 'Sobre mí',
      heading: 'Ingeniería sólida y foco comercial',
      paragraphs: [
        'Soy argentino viviendo en Cabo Frio, Brasil, donde construyo McSeeMo para ayudar a comercios locales y de la región a operar con software propio y práctico.',
        'En paralelo, sigo trabajando en forma remota como ingeniero full-stack para sistemas financieros de EE. UU., combinando estándar técnico internacional con cercanía directa para cada cliente.',
      ],
      languagesTitle: 'Idiomas confirmados',
      languages: [
        { name: 'Español', level: 'Nativo' },
        { name: 'Inglés', level: 'Bilingüe' },
      ],
    },
    contact: {
      badge: 'Contacto directo',
      heading: 'Hablemos sobre tu sistema o equipo',
      subtitle:
        'Para comercios en Cabo Frio, Búzios y Brasil o proyectos remotos en LATAM/EE. UU.: respondo más rápido por WhatsApp.',
      whatsappCardTitle: 'WhatsApp principal',
      whatsappAction: 'Escribir por WhatsApp',
      emailCardTitle: 'Email laboral',
      githubCardTitle: 'Código y repositorios',
      cvCardTitle: 'Currículum en PDF',
      cvAction: 'Descargar CV',
      locationTitle: 'Ubicación y disponibilidad',
      locationText:
        'Cabo Frio, RJ, Brasil — atención presencial en Região dos Lagos y remoto para Brasil, LATAM y EE. UU.',
      formTitle: 'Enviar mensaje por formulario',
      labels: {
        name: 'Nombre',
        email: 'Email',
        message: 'Mensaje',
        honeypot: 'No completar este campo',
      },
      placeholders: {
        name: 'Tu nombre',
        email: 'tu@empresa.com',
        message: 'Contame brevemente qué necesitás (McSeeMo Gestão, sistema a medida o proyecto remoto).',
      },
      submitIdle: 'Enviar mensaje',
      submitLoading: 'Enviando...',
      errors: {
        name: 'Ingresá tu nombre (mínimo 2 caracteres).',
        email: 'Ingresá un email válido.',
        message: 'Escribí un mensaje de al menos 10 caracteres.',
        tooFast: 'Esperá un segundo antes de volver a enviar.',
        network:
          'No pudimos enviar el formulario ahora. Escribime directo por WhatsApp o email.',
      },
      successTitle: 'Mensaje enviado con éxito',
      successBody:
        '¡Gracias por escribir! Recibí tu consulta y te respondo pronto. Si necesitás respuesta rápida, hablame por WhatsApp.',
      sendAnother: 'Enviar otro mensaje',
    },
    footer: {
      rights: 'Todos los derechos reservados.',
      builtIn: 'Cabo Frio, RJ · Brasil',
      links: [
        { label: 'WhatsApp', hrefType: 'whatsapp' },
        { label: 'Email', hrefType: 'email' },
        { label: 'GitHub', href: CONTACT_INFO.githubUrl },
        { label: 'McSeeMo', href: CONTACT_INFO.corporateUrl },
        { label: 'McSeeMo Gestão', href: CONTACT_INFO.gestaoUrl },
      ],
    },
  },

  en: {
    htmlLang: 'en',
    meta: {
      title: 'Máximo González — Founder of McSeeMo · Full-Stack Developer in Cabo Frio',
      description:
        'Máximo González, founder of McSeeMo and full-stack software engineer based in Cabo Frio, Brazil. Custom business systems, McSeeMo Gestão, and AI agents for commerce and remote teams.',
    },
    nav: {
      skipToContent: 'Skip to main content',
      menuOpenLabel: 'Open navigation menu',
      menuCloseLabel: 'Close navigation menu',
      langGroupLabel: 'Select language',
      switchToLight: 'Switch to light mode',
      switchToDark: 'Switch to dark mode',
      links: [
        { id: 'gestao', label: 'McSeeMo Gestão' },
        { id: 'mcseemo', label: 'McSeeMo' },
        { id: 'projetos', label: 'Projects' },
        { id: 'experiencia', label: 'Experience' },
        { id: 'stack', label: 'Stack' },
        { id: 'contato', label: 'Contact' },
      ],
    },
    hero: {
      eyebrow: 'Cabo Frio, Brazil — serving Brazil & remote US/LATAM teams',
      title: 'Máximo González',
      role: 'Founder of McSeeMo · Full-Stack Developer',
      pitch:
        'I build custom software systems and AI agents that help businesses sell and operate better.',
      subPitch:
        'Also working as a Senior Full-Stack Engineer on mission-critical US fintech, energy, and cloud platforms.',
      ctaPrimary: 'View McSeeMo Gestão',
      ctaWhatsApp: 'Chat on WhatsApp',
      ctaDemo: 'Try public demo',
      ctaCv: 'Download CV',
      languagesLabel: 'Site languages: PT · ES · EN',
      profileAlt: 'Professional portrait of Máximo González, founder of McSeeMo and full-stack developer',
    },
    proofLabel: 'Summary',
    proof: [
      {
        title: 'Live public product demo',
        detail: 'McSeeMo Gestão available online to explore the end-to-end operational flow.',
      },
      {
        title: 'Búzios pilot',
        detail:
          'Real pilot in preparation at a food & beverage business in Búzios, scheduled to launch in December 2026.',
      },
      {
        title: 'Experience since 2017',
        detail:
          'Financial platforms, energy utility (~4M customers), enterprise streaming, and ERP systems.',
      },
      {
        title: 'Full-Stack + AI Agents',
        detail: 'End-to-end delivery across architecture, backend, frontend, QA, and automation.',
      },
    ],
    featured: {
      badge: 'Flagship case · Own product',
      heading: 'McSeeMo Gestão',
      subtitle:
        'Operational platform for food & beverage businesses: from online menu to kitchen display, POS, cash control, and AI support.',
      pilotNote:
        'Real pilot in preparation at a food & beverage business in Búzios, scheduled to launch in December 2026.',
      blocks: [
        {
          label: 'Problem',
          text: 'Orders scattered across WhatsApp, counter, and tables; unverified cash drawer closings; stale inventory; and uncoordinated kitchen queues.',
        },
        {
          label: 'Solution',
          text: 'Online menu, multi-channel orders, POS, Kitchen Display System (KDS), blind-count cash register, stock, finance, reports, and WhatsApp/AI support.',
        },
        {
          label: 'Proof & status',
          text: 'Public demo online, product page live, and a real pilot in preparation at a food & beverage business in Búzios, scheduled to launch in December 2026.',
        },
        {
          label: 'My role & stack',
          text: 'Product, architecture, full-stack development, QA, and deployment. Built with Node.js/Express, React, TypeScript, PostgreSQL, WhatsApp/AI workflows, hosted on Render and Cloudflare.',
        },
      ],
      ctaDemo: 'Try public demo',
      ctaProduct: 'View Gestão page',
      galleryLabel: 'Real screenshots of McSeeMo Gestão',
      screenshots: [
        {
          id: 'menu',
          label: 'Online menu',
          imageKey: 'menu',
          alt: 'Real screenshot of McSeeMo Gestão online digital menu',
          caption: 'Mobile-first online digital menu built for fast customer ordering.',
        },
        {
          id: 'pdv',
          label: 'POS & cash',
          imageKey: 'pdv',
          alt: 'Real screenshot of McSeeMo Gestão POS and cash register view',
          caption: 'Fast POS for counter and table service with controlled cash workflows.',
        },
        {
          id: 'kds',
          label: 'Kitchen (KDS)',
          imageKey: 'kds',
          alt: 'Real screenshot of McSeeMo Gestão Kitchen Display System',
          caption: 'Kitchen Display System (KDS) to track prep queues and cut order errors.',
        },
        {
          id: 'dashboard',
          label: 'Dashboard',
          imageKey: 'dashboard',
          alt: 'Real screenshot of McSeeMo Gestão management dashboard',
          caption: 'Management overview of sales, cash flow, and inventory in real time.',
        },
      ],
    },
    mcseemo: {
      badge: 'Company · Cabo Frio & Brazil',
      heading: 'McSeeMo: practical software & AI for real operations',
      lead: 'No hype: I design and ship custom operational systems, supervised AI agents, and trilingual web experiences built to convert leads via WhatsApp.',
      pillars: [
        {
          title: 'Custom systems',
          text: 'Web platforms for commercial operations, order pipelines, inventory, billing, and third-party API integrations.',
        },
        {
          title: 'AI agents with guardrails',
          text: 'Guided WhatsApp customer support and intake with strict scope rules, data validation, and instant human handoff.',
        },
        {
          title: 'Trilingual corporate web',
          text: 'Clear positioning, interactive product tour, and direct WhatsApp lead capture in Portuguese, Spanish, and English.',
        },
      ],
      ctaSite: 'Visit McSeeMo website',
      ctaWhatsApp: 'Discuss a project',
    },
    projects: {
      badge: 'Selected portfolio',
      heading: 'Projects & production work',
      subtitle:
        'Focused case studies with business context, architecture, and real scope — no tutorial filler.',
      detailsBtn: 'View details',
      liveLinkLabel: 'Open',
      modalCloseLabel: 'Close project details',
      modalLabels: {
        status: 'Status',
        problem: 'Context & problem',
        solution: 'Architecture & delivery',
        guardrails: 'Boundaries & supervision',
        stack: 'Stack',
        visit: 'Open link',
      },
      items: [
        {
          id: 'mcseemo-corp',
          title: 'McSeeMo — Trilingual Corporate Website',
          benefit:
            'Company commercial site in PT/ES/EN featuring the Gestão tour and direct WhatsApp conversion.',
          tags: ['Corporate Web', 'PT · ES · EN', 'Cloudflare'],
          status: 'In production',
          imageKey: 'corp',
          alt: 'Screenshot of McSeeMo corporate website',
          liveUrl: CONTACT_INFO.corporateUrl,
          problem:
            'Local businesses needed to grasp McSeeMo’s value in seconds without technical jargon, across Portuguese, Spanish, and English.',
          solution:
            'Trilingual corporate site with a dedicated Gestão product page, step-by-step product tour, and direct WhatsApp entry points.',
          stack: ['React', 'TypeScript', 'Cloudflare Workers', 'SEO'],
        },
        {
          id: 'ai-agents',
          title: 'AI Agents & Automation for Commerce',
          benefit:
            'WhatsApp intake, catalog Q&A, and operational routing backed by strict guardrails and human oversight.',
          tags: ['AI Agents', 'WhatsApp', 'Guardrails'],
          status: 'Integrated with Gestão',
          visualType: 'ai-diagram',
          problem:
            'Small businesses miss WhatsApp orders during peak hours answering repetitive questions or manually re-typing orders.',
          solution:
            'Automated workflow grounded in the merchant’s real catalog and rules to answer FAQs and structure incoming orders.',
          guardrails:
            'What it does: answers from verified catalog data and collects structured order inputs. What it does not do: never invents pricing or approves financial exceptions. Oversight: auditable logs and immediate handoff to human staff.',
          stack: ['LLMs', 'Node.js', 'WhatsApp Webhooks', 'Strict Validation'],
        },
        {
          id: 'fintech-us',
          title: 'Fintech & Capital Markets Platform (US)',
          benefit:
            'Ongoing full-stack engineering across a multi-platform billing, accounting, and traceability system.',
          tags: ['.NET 8 / Blazor', 'Azure Functions', 'SQL Server'],
          status: '2023 – present · Remote US',
          visualType: 'fintech-diagram',
          problem:
            'Financial operations across multiple business units require reliable third-party integrations and strict accounting traceability.',
          solution:
            'Full-stack development and optimization, refactoring, unit testing, and continuous maintenance (confidential client).',
          stack: ['.NET 8', 'C#', 'Blazor', 'Razor', 'Azure Functions', 'SQL Server', 'Unit Testing'],
        },
        {
          id: 'energy-utility',
          title: 'Web App for US Energy Utility (~4M customers)',
          benefit:
            'Full-stack consulting and feature delivery on a high-scale customer platform.',
          tags: ['C# / Microservices', 'React', 'Cosmos DB'],
          status: '2021 – 2023 · Lunavi',
          visualType: 'energy-diagram',
          problem:
            'Serving millions of utility customers demands resilient distributed services and a clear web experience.',
          solution:
            'Delivered features across C#, ASP.NET MVC microservices, SQL Server, Cosmos DB, and React.',
          stack: ['C#', 'ASP.NET MVC', 'Microservices', 'SQL Server', 'Cosmos DB', 'React'],
        },
      ],
    },
    experience: {
      badge: 'Verified background',
      heading: 'Work experience',
      subtitle: 'Continuous track record since 2017 across own products and international engineering teams.',
      educationTitle: 'Education',
      educationItem: {
        institution: 'Universidad Nacional de La Matanza (UNLaM)',
        program: 'Computer Engineering (Ingeniería en Computación)',
        period: '2015 – 2018',
      },
      items: [
        {
          period: '2026 – present',
          role: 'Founder',
          company: 'McSeeMo',
          location: 'Cabo Frio, Brazil',
          summary:
            'Custom software systems and AI agents for businesses, with McSeeMo Gestão as flagship product.',
          stack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'AI Agents', 'Cloudflare', 'Render'],
        },
        {
          period: '2023 – present',
          role: 'Independent Contractor / Software Engineer',
          company: 'Financial Services & Capital Markets Platform (confidential client)',
          location: 'US · Remote',
          summary:
            'Development and optimization of a cross-platform system integrating third-party services and managing business units, contacts, clients, billing, accounting, and traceability; back & front, unit testing, refactoring, and maintenance.',
          stack: ['.NET 8', 'C#', 'Blazor', 'Razor', 'Azure Functions', 'SQL Server'],
        },
        {
          period: '2021 – 2023',
          role: 'Sr Full Stack Developer / Solution Consultant',
          company: 'Lunavi',
          location: 'US · Remote',
          summary: 'Web application for a US energy utility serving ~4 million customers.',
          stack: ['C#', 'MVC', 'Microservices', 'SQL Server', 'Cosmos DB', 'React'],
        },
        {
          period: '2019 – 2021',
          role: 'Ssr Full Stack Developer',
          company: 'Globant',
          location: 'Argentina / Remote',
          summary: 'Tax application built for enterprise client partners.',
          stack: ['C#', 'MVC', 'SQL Server', 'Angular', 'TypeScript'],
        },
        {
          period: '2018 – 2019',
          role: 'Junior Full Stack Developer',
          company: 'Southworks',
          location: 'Argentina',
          summary: 'Low-latency enterprise video streaming platform for a Canadian client.',
          stack: ['Azure Functions', 'C#', 'Cosmos DB', 'Vue.js', 'TypeScript', 'SCSS'],
        },
        {
          period: '2017 – 2018',
          role: 'Technical Analyst',
          company: 'Grupo Calipso',
          location: 'Argentina',
          summary: 'Leading ERP in Argentina: workflow modeling and customer support.',
          stack: ['SQL Server', 'PostgreSQL', 'ERP Workflows'],
        },
      ],
    },
    stack: {
      badge: 'Technical capabilities',
      heading: 'Grouped tech stack',
      subtitle: 'Technologies used in production today — without arbitrary percentage bars.',
      categories: [
        {
          name: 'Backend',
          items: ['C# / .NET', 'ASP.NET Core', 'EF Core', 'Azure Functions', 'Node.js / Express'],
        },
        {
          name: 'Frontend',
          items: ['TypeScript', 'React', 'Vue.js', 'Blazor / Razor', 'CSS / SCSS'],
        },
        {
          name: 'Data',
          items: ['PostgreSQL', 'SQL Server', 'MongoDB', 'Cosmos DB'],
        },
        {
          name: 'Cloud & Deploy',
          items: ['Cloudflare', 'Netlify', 'Render', 'Azure Functions'],
        },
        {
          name: 'AI & Automation',
          items: [
            'AI agents for commerce',
            'WhatsApp automation flows',
            'Guardrails & oversight (McSeeMo)',
          ],
        },
        {
          name: 'Engineering & Quality',
          items: ['Git', 'GitHub', 'BitBucket', 'Scrum', 'TDD', 'Unit Testing'],
        },
      ],
    },
    aboutMe: {
      badge: 'About me',
      heading: 'Reliable engineering meets commercial focus',
      paragraphs: [
        'I am an Argentine software engineer living in Cabo Frio, Brazil, building McSeeMo to help local and regional businesses run on practical, dependable software.',
        'Alongside McSeeMo, I continue working remotely as a full-stack engineer on US financial systems — combining international engineering standards with hands-on product delivery.',
      ],
      languagesTitle: 'Verified languages',
      languages: [
        { name: 'Spanish', level: 'Native' },
        { name: 'English', level: 'Bilingual' },
      ],
    },
    contact: {
      badge: 'Direct contact',
      heading: 'Let’s talk about your system or team',
      subtitle:
        'For businesses in Cabo Frio, Búzios, and across Brazil, or remote engineering work: WhatsApp is the fastest channel.',
      whatsappCardTitle: 'Primary WhatsApp',
      whatsappAction: 'Message on WhatsApp',
      emailCardTitle: 'Work email',
      githubCardTitle: 'Code & repositories',
      cvCardTitle: 'Resume / CV (PDF)',
      cvAction: 'Download CV',
      locationTitle: 'Location & availability',
      locationText:
        'Cabo Frio, RJ, Brazil — available locally in Região dos Lagos and remotely for Brazil, LATAM, and the US.',
      formTitle: 'Send a message via form',
      labels: {
        name: 'Name',
        email: 'Email',
        message: 'Message',
        honeypot: 'Leave this field empty',
      },
      placeholders: {
        name: 'Your name',
        email: 'you@company.com',
        message: 'Briefly describe what you need (McSeeMo Gestão, custom software, or engineering role).',
      },
      submitIdle: 'Send message',
      submitLoading: 'Sending...',
      errors: {
        name: 'Please enter your name (at least 2 characters).',
        email: 'Please enter a valid email address.',
        message: 'Please write a message of at least 10 characters.',
        tooFast: 'Please wait a moment before submitting again.',
        network:
          'Unable to send the form right now. Please reach out directly via WhatsApp or email.',
      },
      successTitle: 'Message sent successfully',
      successBody:
        'Thank you for reaching out! I received your message and will reply shortly. For immediate response, message me on WhatsApp.',
      sendAnother: 'Send another message',
    },
    footer: {
      rights: 'All rights reserved.',
      builtIn: 'Cabo Frio, RJ · Brazil',
      links: [
        { label: 'WhatsApp', hrefType: 'whatsapp' },
        { label: 'Email', hrefType: 'email' },
        { label: 'GitHub', href: CONTACT_INFO.githubUrl },
        { label: 'McSeeMo', href: CONTACT_INFO.corporateUrl },
        { label: 'McSeeMo Gestão', href: CONTACT_INFO.gestaoUrl },
      ],
    },
  },
};
