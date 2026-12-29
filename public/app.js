(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let lang = localStorage.getItem('ev_lang') === 'en' ? 'en' : 'es';

  // Scroll progress fallback when native scroll-timeline is unsupported
  if (!CSS.supports('animation-timeline', 'scroll()') && !reduced) {
    const bar = document.getElementById('scroll-progress');
    window.addEventListener('scroll', () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    }, { passive: true });
  }

  // Translations dictionary (100% ES & EN)
  const i18n = {
    es: {
      'nav.home': 'Inicio',
      'nav.role': 'Rol actual',
      'nav.projects': 'Proyectos',
      'nav.timeline': 'Trayectoria',
      'nav.certs': 'Certificaciones',
      'nav.about': 'Sobre mí',
      'nav.contact': 'Contacto',
      'nav.cv': 'CV ↓',
      'hero.pill': 'Ingeniero de IA en Konecto · Medellín, CO',
      'hero.role': 'Ingeniero de IA · Fundador & CTO',
      'hero.desc': 'Orquesto agentes de inteligencia artificial y construyo productos de datos y software SaaS de la idea a producción. Estudiante de Ingeniería en Ciencia de Datos (ITM).',
      'hero.ctaProjects': 'Explorar constelación ↓',
      'hero.ctaCv': 'Descargar CV (PDF)',
      'hero.tag1': 'Ingeniero de IA · Konecto',
      'hero.tag2': 'CTO · LearnWay (Vizta)',
      'hero.tag3': 'Fundador · Tevari',
      'const.hint': 'Pasa el cursor sobre un planeta',
      'const.click': 'Clic → ir al proyecto',
      'konecto.badge': 'ROL ACTUAL',
      'konecto.date': 'Nov 2026 – Actualidad',
      'konecto.title': 'Ingeniero de Inteligencia Artificial — Konecto',
      'konecto.desc': 'Diseño, desarrollo y orquestación de agentes de IA en producción. Trabajo en arquitecturas híbridas que combinan enrutamiento determinista, modelos de lenguaje (LLMs), ejecución de herramientas y capas de validación para lograr sistemas conversacionales confiables y auditables.',
      'konecto.c1': 'Orquestación de Agentes',
      'konecto.c5': 'Validación Determinista',
      'konecto.p1': 'Orquestación multi-paso de agentes de IA',
      'konecto.p2': 'Arquitecturas híbridas: router + LLM + verificación',
      'konecto.p3': 'Integración con datos y backends en producción',
      'stat.1': 'Podios en hackathones ITM (1er y 2do puesto)',
      'stat.2': 'Proyectos destacados de IA, SaaS y datos',
      'stat.3': 'Certificaciones (IBM, Google, AWS, Azure)',
      'stat.4': 'Startup de IA fundada en Chile (Tevari)',
      'proj.eyebrow': 'Proyectos destacados',
      'proj.title': 'De la arquitectura a producción',
      'proj.sub': 'Ordenados por impacto y evolución. Haz clic en cualquier tarjeta para abrir su ficha técnica y enlace en vivo.',
      'proj.cta': 'Ver ficha técnica',
      'proj.pending': 'Demo pública en preparación',
      'tl.eyebrow': 'Trayectoria y reconocimientos',
      'tl.title': 'Experiencia y logros clave',
      'tl.sub': 'Roles de ingeniería, empresas fundadas, hackathones y proyectos premiados.',
      'stack.eyebrow': 'Stack tecnológico',
      'stack.title': 'Herramientas con las que construyo',
      'cert.eyebrow': 'Formación continua',
      'cert.title': 'Certificaciones y reconocimientos (40+)',
      'cert.sub': 'Selección de credenciales clave en IA generativa, ciencia de datos y nube. Haz clic en las tarjetas con imagen para ampliar el certificado.',
      'cert.view': 'Clic para ampliar ↗',
      'about.eyebrow': 'Sobre mí',
      'about.title': 'Ingeniería con visión de negocio',
      'about.p1': 'Soy Emanuel Vahos Villa, Ingeniero de IA en Konecto y estudiante de Ingeniería en Ciencia de Datos en el ITM (Medellín, Colombia). Combino el rigor técnico en agentes de inteligencia artificial, datos y arquitectura de software con la experiencia real de fundar productos, hablar con clientes y llevar soluciones a producción.',
      'about.p2': 'Me enfoco en sistemas agénticos confiables, plataformas SaaS escalables y visualizaciones de datos que ayudan a tomar mejores decisiones. Hablo español, inglés y francés.',
      'contact.eyebrow': 'Contacto',
      'contact.title': 'Construyamos algo memorable',
      'contact.sub': '¿Tienes un proyecto de IA, un reto de producto o quieres conectar para 2027? Escríbeme directo o descarga mi hoja de vida actualizada.',
      'contact.copy': 'Copiar emanuelvahosv@gmail.com',
      'contact.copied': '✓ ¡Email copiado!',
      'footer.text': 'Emanuel Vahos Villa · Medellín, Colombia · Ingeniero de IA & Fundador'
    },
    en: {
      'nav.home': 'Home',
      'nav.role': 'Current Role',
      'nav.projects': 'Projects',
      'nav.timeline': 'Journey',
      'nav.certs': 'Certifications',
      'nav.about': 'About',
      'nav.contact': 'Contact',
      'nav.cv': 'Resume ↓',
      'hero.pill': 'AI Engineer at Konecto · Medellín, CO',
      'hero.role': 'AI Engineer · Founder & CTO',
      'hero.desc': 'I orchestrate AI agents and build data products and SaaS software from idea to production. Data Science Engineering student (ITM).',
      'hero.ctaProjects': 'Explore constellation ↓',
      'hero.ctaCv': 'Download Resume (PDF)',
      'hero.tag1': 'AI Engineer · Konecto',
      'hero.tag2': 'CTO · LearnWay (Vizta)',
      'hero.tag3': 'Founder · Tevari',
      'const.hint': 'Hover over a planet',
      'const.click': 'Click → jump to project',
      'konecto.badge': 'CURRENT ROLE',
      'konecto.date': 'Nov 2026 – Present',
      'konecto.title': 'Artificial Intelligence Engineer — Konecto',
      'konecto.desc': 'Designing, building, and orchestrating production AI agents. Focused on hybrid architectures combining deterministic routing, LLMs, tool execution, and validation layers for reliable, auditable conversational systems.',
      'konecto.c1': 'Agent Orchestration',
      'konecto.c5': 'Deterministic Validation',
      'konecto.p1': 'Multi-step AI agent orchestration',
      'konecto.p2': 'Hybrid pipelines: router + LLM + verification',
      'konecto.p3': 'Production backend & structured data integration',
      'stat.1': 'ITM Hackathon Podiums (1st & 2nd place)',
      'stat.2': 'Featured AI, SaaS & data products',
      'stat.3': 'Certifications (IBM, Google, AWS, Azure)',
      'stat.4': 'AI Startup founded in Chile (Tevari)',
      'proj.eyebrow': 'Featured projects',
      'proj.title': 'From architecture to production',
      'proj.sub': 'Ordered by impact and momentum. Click any card to view technical details and live links.',
      'proj.cta': 'View details',
      'proj.pending': 'Public demo coming soon',
      'tl.eyebrow': 'Journey & awards',
      'tl.title': 'Experience & key milestones',
      'tl.sub': 'Engineering roles, founded ventures, hackathons, and recognized projects.',
      'stack.eyebrow': 'Tech stack',
      'stack.title': 'Tools I build with',
      'cert.eyebrow': 'Continuous learning',
      'cert.title': 'Certifications & awards (40+)',
      'cert.sub': 'Selected credentials in Generative AI, Data Science, and Cloud. Click cards with previews to inspect the certificate.',
      'cert.view': 'Click to enlarge ↗',
      'about.eyebrow': 'About me',
      'about.title': 'Engineering with product vision',
      'about.p1': 'I am Emanuel Vahos Villa, AI Engineer at Konecto and Data Science Engineering student at ITM (Medellín, Colombia). I combine technical rigor in AI agents, data, and software architecture with hands-on founder experience shipping products to real clients.',
      'about.p2': 'My focus is reliable agentic systems, scalable SaaS platforms, and data visualizations that drive better decisions. I speak Spanish, English, and French.',
      'contact.eyebrow': 'Contact',
      'contact.title': 'Let’s build something remarkable',
      'contact.sub': 'Have an AI project, product challenge, or want to connect for 2027? Reach out directly or download my updated resume.',
      'contact.copy': 'Copy emanuelvahosv@gmail.com',
      'contact.copied': '✓ Email copied!',
      'footer.text': 'Emanuel Vahos Villa · Medellín, Colombia · AI Engineer & Founder'
    }
  };

  // Projects in exact user-specified order
  const projects = [
    {
      id: 'proj-tevari', order: '01', name: 'Tevari', badgeCls: 'violet', color: '#a64dff',
      link: 'https://tevari.cl',
      stack: ['IA Generativa', 'Asistentes IA', 'Next.js', 'SaaS'],
      es: {
        badge: 'Fundador · Chile',
        short: 'Startup en Chile (5 socios, accionista mayoritario) dedicada a asistentes de IA para el manejo y expansión de redes sociales de centros médicos.',
        details: '<strong>Rol:</strong> Fundador y accionista mayoritario.<br><strong>Enfoque:</strong> Automatización y crecimiento digital para clínicas y centros de salud mediante asistentes de IA.',
        linkLabel: 'Visitar tevari.cl ↗'
      },
      en: {
        badge: 'Founder · Chile',
        short: 'Startup in Chile (5 partners, majority shareholder) building AI assistants for social media management and growth for medical clinics.',
        details: '<strong>Role:</strong> Founder & Majority Shareholder.<br><strong>Focus:</strong> AI-driven digital growth and automation for healthcare clinics.',
        linkLabel: 'Visit tevari.cl ↗'
      },
      svg: `<svg viewBox="0 0 360 170" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="g1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1e1b4b"/><stop offset="100%" stop-color="#090d1f"/></linearGradient></defs><rect width="360" height="170" fill="url(#g1)"/><circle cx="80" cy="85" r="38" fill="#a64dff" fill-opacity="0.22" stroke="#a64dff" stroke-width="1.5"/><text x="80" y="89" text-anchor="middle" fill="#e9d5ff" font-size="13" font-family="monospace">TEVARI IA</text><rect x="148" y="34" width="184" height="28" rx="8" fill="#1e293b" stroke="#a64dff" stroke-opacity="0.4"/><text x="160" y="52" fill="#cbd5e1" font-size="11" font-family="monospace">Centros Médicos · Chile</text><rect x="148" y="72" width="184" height="28" rx="8" fill="#1e293b" stroke="#2ee6c8" stroke-opacity="0.4"/><text x="160" y="90" fill="#2ee6c8" font-size="11" font-family="monospace">Asistente Redes Sociales</text><rect x="148" y="110" width="130" height="26" rx="8" fill="#a64dff" fill-opacity="0.28"/><text x="160" y="127" fill="#fff" font-size="11" font-family="monospace">tevari.cl</text></svg>`
    },
    {
      id: 'proj-vizta', order: '02', name: 'Vizta (LearnWay)', badgeCls: '', color: '#2ee6c8',
      link: 'https://vizta.learnway.co',
      stack: ['Next.js', 'TypeScript', 'SaaS', 'Indicadores'],
      es: {
        badge: 'En producción',
        short: 'SaaS de medición de personal en campo en producción con un cliente real. Cofundador y CTO de LearnWay: desarrollo, arquitectura, ventas y clientes.',
        details: '<strong>Rol:</strong> Cofundador y CTO en LearnWay.<br><strong>Alcance:</strong> Ingeniería full-stack, reportes operativos e indicadores en vivo.',
        linkLabel: 'Visitar vizta.learnway.co ↗'
      },
      en: {
        badge: 'In Production',
        short: 'Field-workforce measurement SaaS running in production with a live client. Co-Founder & CTO at LearnWay: engineering, architecture, sales, and clients.',
        details: '<strong>Role:</strong> Co-Founder & CTO at LearnWay.<br><strong>Scope:</strong> Full-stack engineering, operational reporting, and live KPI dashboards.',
        linkLabel: 'Visit vizta.learnway.co ↗'
      },
      svg: `<svg viewBox="0 0 360 170" xmlns="http://www.w3.org/2000/svg"><rect width="360" height="170" fill="#071521"/><rect x="18" y="20" width="324" height="130" rx="10" fill="#0c2033" stroke="#2ee6c8" stroke-opacity="0.35"/><rect x="34" y="38" width="90" height="44" rx="6" fill="#102a42"/><text x="44" y="57" fill="#2ee6c8" font-size="11" font-family="monospace">CAMPO</text><text x="44" y="73" fill="#94a3b8" font-size="10" font-family="monospace">Informes</text><rect x="136" y="38" width="90" height="44" rx="6" fill="#102a42"/><text x="146" y="57" fill="#38bdf8" font-size="11" font-family="monospace">KPI</text><text x="146" y="73" fill="#94a3b8" font-size="10" font-family="monospace">En vivo</text><rect x="238" y="38" width="88" height="44" rx="6" fill="#102a42"/><text x="248" y="57" fill="#a78bfa" font-size="11" font-family="monospace">SAAS</text><text x="248" y="73" fill="#94a3b8" font-size="10" font-family="monospace">Producción</text><polyline points="36,132 95,112 155,120 215,96 275,104 322,90" fill="none" stroke="#2ee6c8" stroke-width="2.5"/></svg>`
    },
    {
      id: 'proj-kaloop', order: '03', name: 'Kaloop', badgeCls: 'gold', color: '#fbbf24',
      link: '',
      stack: ['React', 'TypeScript', 'Vite', 'Salud'],
      es: {
        badge: '1er puesto Hackathon ITM',
        short: 'Plataforma de salud que nació como despensa inteligente de alimentos (línea de tiempo de vencimientos y recetas) y evoluciona para integrarse con Tevari.',
        details: '<strong>Logro:</strong> Ganador del 1er puesto en el Hackathon ITM.<br><strong>Evolución:</strong> De gestión inteligente de despensa a ecosistema de salud conectado con Tevari.',
        linkLabel: ''
      },
      en: {
        badge: '1st Place ITM Hackathon',
        short: 'Health platform born as a smart pantry app (expiration timeline and recipe suggestions), now evolving to integrate with Tevari.',
        details: '<strong>Award:</strong> 1st Place Winner — ITM Hackathon.<br><strong>Roadmap:</strong> Expanding from smart pantry management into healthcare integrated with Tevari.',
        linkLabel: ''
      },
      svg: `<svg viewBox="0 0 360 170" xmlns="http://www.w3.org/2000/svg"><rect width="360" height="170" fill="#17120a"/><rect x="24" y="26" width="312" height="32" rx="8" fill="#291e0f" stroke="#fbbf24" stroke-opacity="0.6"/><text x="38" y="46" fill="#fbbf24" font-size="11" font-family="monospace">1ER PUESTO · HACKATHON ITM</text><rect x="24" y="68" width="245" height="28" rx="8" fill="#1f2937" stroke="#2ee6c8" stroke-opacity="0.4"/><text x="38" y="86" fill="#e2e8f0" font-size="11" font-family="monospace">Línea de tiempo + Recetas</text><rect x="24" y="106" width="190" height="28" rx="8" fill="#1f2937"/><text x="38" y="124" fill="#94a3b8" font-size="11" font-family="monospace">Evolución → Salud + Tevari</text></svg>`
    },
    {
      id: 'proj-respira', order: '04', name: 'Respira Medellín', badgeCls: '', color: '#34d399',
      link: 'https://ecodata-lab-frontend.vercel.app',
      stack: ['Next.js', 'FastAPI', 'Python', 'Mapa 3D', 'AHP'],
      es: {
        badge: 'Datos + Mapa 3D',
        short: 'Plataforma de arborización urbana para mitigar PM2.5 en Medellín: landing con scroll-telling, mapa 3D interactivo y dashboard con comparador AHP.',
        details: '<strong>Arquitectura:</strong> Monorepo con frontend Next.js + mapa 3D y backend FastAPI sirviendo datasets GeoJSON del pipeline de ciencia de datos.',
        linkLabel: 'Abrir Respira Medellín ↗'
      },
      en: {
        badge: 'Data + 3D Map',
        short: 'Urban reforestation platform for PM2.5 mitigation in Medellín: scroll-telling landing, interactive 3D map, and AHP analytics dashboard.',
        details: '<strong>Architecture:</strong> Monorepo pairing a Next.js + 3D map frontend with a FastAPI GeoJSON data pipeline backend.',
        linkLabel: 'Open Respira Medellín ↗'
      },
      svg: `<svg viewBox="0 0 360 170" xmlns="http://www.w3.org/2000/svg"><rect width="360" height="170" fill="#061a17"/><path d="M20 130 Q90 80 170 110 T340 70 L340 170 L20 170 Z" fill="#10b981" fill-opacity="0.18" stroke="#34d399" stroke-width="1.5"/><circle cx="115" cy="98" r="18" fill="#34d399" fill-opacity="0.25" stroke="#34d399"/><circle cx="225" cy="90" r="24" fill="#2ee6c8" fill-opacity="0.2" stroke="#2ee6c8"/><text x="24" y="34" fill="#6ee7b7" font-size="12" font-family="monospace">PM2.5 · MAPA 3D MEDELLÍN</text><text x="24" y="52" fill="#94a3b8" font-size="11" font-family="monospace">Scroll-telling + Comparador AHP</text></svg>`
    },
    {
      id: 'proj-postop', order: '05', name: 'Agente Postoperatorio', badgeCls: 'violet', color: '#f472b6',
      link: 'https://postoperatorio.learnway.co/llamada',
      stack: ['ElevenLabs', 'FastAPI', 'ChromaDB', 'RAG', 'NVIDIA NIM'],
      es: {
        badge: 'Tech Sphere Challenge 2026',
        short: 'Agente conversacional de voz en español que llama a pacientes post-cirugía, consulta una base clínica con RAG y clasifica cada llamada en verde, amarillo o rojo.',
        details: '<strong>Flujo:</strong> ElevenLabs Conversational AI → FastAPI + ChromaDB (RAG) + NVIDIA NIM → consola médica con semáforo de prioridad.',
        linkLabel: 'Probar agente de voz ↗'
      },
      en: {
        badge: 'Tech Sphere Challenge 2026',
        short: 'Spanish conversational voice AI agent that calls post-surgery patients, queries clinical RAG knowledge, and triages calls into green, yellow, or red.',
        details: '<strong>Pipeline:</strong> ElevenLabs Conversational AI → FastAPI + ChromaDB (RAG) + NVIDIA NIM → clinical triage console.',
        linkLabel: 'Try voice agent ↗'
      },
      svg: `<svg viewBox="0 0 360 170" xmlns="http://www.w3.org/2000/svg"><rect width="360" height="170" fill="#160a1c"/><g stroke="#f472b6" stroke-width="3" stroke-linecap="round"><line x1="50" y1="85" x2="50" y2="85"/><line x1="64" y1="65" x2="64" y2="105"/><line x1="78" y1="48" x2="78" y2="122"/><line x1="92" y1="60" x2="92" y2="110"/><line x1="106" y1="74" x2="106" y2="96"/></g><circle cx="210" cy="60" r="11" fill="#22c55e"/><circle cx="244" cy="60" r="11" fill="#eab308"/><circle cx="278" cy="60" r="11" fill="#ef4444"/><text x="165" y="102" fill="#f9a8d4" font-size="11" font-family="monospace">VOZ + RAG CLÍNICO</text><text x="165" y="120" fill="#94a3b8" font-size="10" font-family="monospace">Triaje automático</text></svg>`
    },
    {
      id: 'proj-sova', order: '06', name: 'SOVA', badgeCls: '', color: '#38bdf8',
      link: 'https://sova.vercel.app',
      stack: ['FastAPI', 'LangGraph', 'Astro', 'PostgreSQL', 'Docker'],
      es: {
        badge: 'IA Agéntica · LangGraph',
        short: 'Sistema de Orientación Vocacional Evolutivo: SaaS multi-tenant con avatares de IA para estudiantes de bachillerato basado en el modelo psicométrico RIASEC + Ikigai.',
        details: '<strong>Arquitectura:</strong> FastAPI + LangGraph (checkpointer en PostgreSQL 16) + Astro + Docker Compose con streaming SSE.',
        linkLabel: 'Ver plataforma SOVA ↗'
      },
      en: {
        badge: 'Agentic AI · LangGraph',
        short: 'Evolutionary Career Guidance System: multi-tenant SaaS with AI avatars for high-school students built on the RIASEC + Ikigai psychometric model.',
        details: '<strong>Architecture:</strong> FastAPI + LangGraph (PostgreSQL 16 checkpointer) + Astro + Docker Compose with SSE streaming.',
        linkLabel: 'View SOVA platform ↗'
      },
      svg: `<svg viewBox="0 0 360 170" xmlns="http://www.w3.org/2000/svg"><rect width="360" height="170" fill="#071226"/><polygon points="110,32 162,62 162,118 110,148 58,118 58,62" fill="#38bdf8" fill-opacity="0.14" stroke="#38bdf8" stroke-width="1.6"/><text x="110" y="94" text-anchor="middle" fill="#bae6fd" font-size="11" font-family="monospace">RIASEC</text><text x="192" y="68" fill="#38bdf8" font-size="12" font-family="monospace">SOVA · LangGraph</text><text x="192" y="88" fill="#94a3b8" font-size="11" font-family="monospace">Avatares IA + Ikigai</text><text x="192" y="108" fill="#94a3b8" font-size="11" font-family="monospace">SaaS Multi-tenant</text></svg>`
    }
  ];

  // Timeline (AWS CloudQuest standalone, NO AMZA, Auditra linked)
  const timelineData = [
    {
      es: { role: 'Ingeniero de IA — Konecto', tag: 'Nov 2026 – Actual', desc: 'Orquestación de agentes de IA en producción, arquitecturas híbridas (enrutamiento determinista + LLMs) e integración de flujos confiables.' },
      en: { role: 'AI Engineer — Konecto', tag: 'Nov 2026 – Present', desc: 'Production AI agent orchestration, hybrid deterministic + LLM architectures, and reliable conversational workflows.' }
    },
    {
      es: { role: 'Cofundador y CTO — LearnWay (Vizta)', tag: 'Empresa propia', desc: 'Liderazgo técnico, arquitectura del SaaS Vizta en producción, desarrollo full-stack, ventas y relación con clientes.' },
      en: { role: 'Co-Founder & CTO — LearnWay (Vizta)', tag: 'Own Company', desc: 'Technical leadership, production architecture of Vizta SaaS, full-stack engineering, sales, and client management.' },
      link: 'https://vizta.learnway.co', linkEs: 'vizta.learnway.co ↗', linkEn: 'vizta.learnway.co ↗'
    },
    {
      es: { role: 'Fundador y accionista mayoritario — Tevari', tag: 'Startup · Chile', desc: 'Equipo de 5 socios construyendo asistentes de IA para el manejo y expansión de redes sociales de centros médicos.' },
      en: { role: 'Founder & Majority Shareholder — Tevari', tag: 'Startup · Chile', desc: '5-partner startup building AI assistants for social media management and growth for medical clinics.' },
      link: 'https://tevari.cl', linkEs: 'tevari.cl ↗', linkEn: 'tevari.cl ↗'
    },
    {
      es: { role: '1er Puesto — Hackathon ITM (Kaloop)', tag: 'Ganador', desc: 'Plataforma de aprovechamiento de alimentos y salud que evoluciona hacia integración con el ecosistema Tevari.' },
      en: { role: '1st Place — ITM Hackathon (Kaloop)', tag: 'Winner', desc: 'Smart pantry & health platform evolving toward integration with the Tevari ecosystem.' }
    },
    {
      es: { role: '2do Puesto — Hackathon de Datos ITM 2026', tag: 'Podio', desc: 'Atlas de Laderas y Brechas de Medellín: análisis territorial y visualización geoespacial cuantificada.' },
      en: { role: '2nd Place — ITM Data Hackathon 2026', tag: 'Podium', desc: 'Medellín Slopes & Gaps Atlas: quantified geospatial analysis and data visualization.' },
      link: 'https://reto-itm.vercel.app', linkEs: 'Ver Atlas ↗', linkEn: 'View Atlas ↗'
    },
    {
      es: { role: 'Podio — AWS CloudQuest ITM', tag: 'Cloud · AWS', desc: 'Reconocimiento en competencia de arquitectura y soluciones en la nube de AWS en el ITM.' },
      en: { role: 'Podium — AWS CloudQuest ITM', tag: 'Cloud · AWS', desc: 'Podium finish in AWS cloud architecture and hands-on solutions competition at ITM.' }
    },
    {
      es: { role: 'Auditra — Agente de Ciberseguridad', tag: 'Reconocimiento en proceso', desc: 'MVP con 15 pruebas reales de seguridad y QA Agent con Playwright para la Semana de la Ingeniería.' },
      en: { role: 'Auditra — Cybersecurity AI Agent', tag: 'Recognition pending', desc: 'MVP running 15 real security checks and a Playwright QA Agent for Engineering Week.' },
      link: 'https://proyecto-ciberseguridad.vercel.app', linkEs: 'Ver Auditra ↗', linkEn: 'View Auditra ↗'
    },
    {
      es: { role: '1er Puesto — Hackathon Talento Tech (2024)', tag: 'Ganador · 2024', desc: 'Primer lugar en reto de desarrollo e innovación tecnológica.' },
      en: { role: '1st Place — Talento Tech Hackathon (2024)', tag: 'Winner · 2024', desc: 'First place in technology innovation and rapid prototyping hackathon.' }
    }
  ];

  // Certifications (using real images from public/img/ + key top certs)
  const certsData = [
    { org: 'GOOGLE', nameEs: 'Google Data Analytics & Advanced Data Analytics', nameEn: 'Google Data Analytics & Advanced Data Analytics', img: 'img/Certificado analisis de datos de google.png' },
    { org: 'IBM', nameEs: 'Especialización en IA Generativa para Científicos de Datos', nameEn: 'Generative AI for Data Scientists Specialization', img: 'img/Especialización en IA generativa para científicos de datos.png' },
    { org: 'IBM', nameEs: 'Especialización en IA Generativa para Desarrolladores de Software', nameEn: 'Generative AI for Software Developers Specialization', img: 'img/Especialización en IA generativa para desarrolladores de software.png' },
    { org: 'IBM', nameEs: 'Especialización en IA Generativa para Gerentes de Proyectos', nameEn: 'Generative AI for Project Managers Specialization', img: 'img/Especialización en IA generativa para gerentes de proyectos.png' },
    { org: 'IBM', nameEs: 'Fundamentos de la IA Generativa & IBM AI Developer', nameEn: 'Generative AI Foundations & IBM AI Developer', img: 'img/Fundamentos de la IA generativa.png' },
    { org: 'AWS · MICROSOFT', nameEs: 'AWS Cloud Practitioner (Cloud Quest) · Azure Fundamentals', nameEn: 'AWS Cloud Practitioner (Cloud Quest) · Azure Fundamentals', img: 'img/hackatoningelean.png' }
  ];

  // Hero letter-by-letter animation
  const heroTitle = document.getElementById('hero-title');
  if (!reduced && heroTitle) {
    const text = heroTitle.textContent;
    heroTitle.textContent = '';
    [...text].forEach((ch, i) => {
      const s = document.createElement('span');
      s.className = 'char';
      s.textContent = ch === ' ' ? '\u00A0' : ch;
      s.style.animationDelay = `${i * 0.035}s`;
      heroTitle.appendChild(s);
    });
  }

  // Cursor glow
  const glow = document.getElementById('cursor-glow');
  if (!reduced && window.matchMedia('(pointer: fine)').matches) {
    window.addEventListener('pointermove', (e) => {
      glow.style.left = e.clientX + 'px';
      glow.style.top = e.clientY + 'px';
    }, { passive: true });
  }

  // Starfield background canvas
  const sf = document.getElementById('starfield');
  const sctx = sf.getContext('2d');
  let stars = [], mx = 0, my = 0;
  function resizeSF() {
    sf.width = window.innerWidth; sf.height = window.innerHeight;
    stars = Array.from({ length: 90 }, () => ({
      x: Math.random() * sf.width, y: Math.random() * sf.height,
      r: Math.random() * 1.4 + 0.3, a: Math.random() * 0.6 + 0.2,
      z: Math.random() * 0.8 + 0.2
    }));
  }
  resizeSF();
  window.addEventListener('resize', resizeSF);
  window.addEventListener('pointermove', (e) => {
    mx = (e.clientX / window.innerWidth - 0.5) * 18;
    my = (e.clientY / window.innerHeight - 0.5) * 18;
  }, { passive: true });
  function drawSF() {
    sctx.clearRect(0, 0, sf.width, sf.height);
    for (const st of stars) {
      sctx.beginPath();
      sctx.fillStyle = `rgba(210, 230, 255, ${st.a})`;
      sctx.arc(st.x + mx * st.z, st.y + my * st.z, st.r, 0, Math.PI * 2);
      sctx.fill();
    }
    if (!reduced) requestAnimationFrame(drawSF);
  }
  drawSF();

  // Modals
  const projModal = document.getElementById('proj-modal');
  projModal.addEventListener('click', (e) => { if (e.target === projModal) projModal.close(); });
  const imgModal = document.getElementById('img-modal');
  imgModal.addEventListener('click', (e) => { if (e.target === imgModal) imgModal.close(); });

  function openProject(p) {
    const loc = p[lang];
    document.getElementById('dlg-badge').textContent = `${p.order} · ${loc.badge}`;
    document.getElementById('dlg-title').textContent = p.name;
    document.getElementById('dlg-desc').textContent = loc.short;
    document.getElementById('dlg-details').innerHTML = loc.details;
    document.getElementById('dlg-stack').innerHTML = p.stack.map(s => `<span class="chip">${s}</span>`).join('');
    document.getElementById('dlg-links').innerHTML = p.link
      ? `<a class="btn btn-primary" href="${p.link}" target="_blank" rel="noopener">${loc.linkLabel}</a>`
      : `<span style="font-family:var(--mono);font-size:12px;color:var(--muted);">${i18n[lang]['proj.pending']}</span>`;
    projModal.showModal();
  }

  function renderProjects() {
    const grid = document.getElementById('projects-grid');
    grid.innerHTML = '';
    projects.forEach((p) => {
      const loc = p[lang];
      const card = document.createElement('article');
      card.className = 'proj-card';
      card.id = p.id;
      card.tabIndex = 0;
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', `${p.name}`);
      card.innerHTML = `
        <div class="proj-visual">
          ${p.svg}
          <span class="proj-order">${p.order}</span>
          <span class="proj-badge ${p.badgeCls}">${loc.badge}</span>
        </div>
        <div class="proj-body">
          <h3 class="proj-title">${p.name}</h3>
          <p class="proj-desc">${loc.short}</p>
          <div class="chips">${p.stack.map(s => `<span class="chip">${s}</span>`).join('')}</div>
          <div class="proj-foot"><span>${i18n[lang]['proj.cta']}</span><span>→</span></div>
        </div>`;
      card.addEventListener('click', () => openProject(p));
      card.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openProject(p); } });
      if (!reduced) {
        card.addEventListener('pointermove', (e) => {
          const r = card.getBoundingClientRect();
          const x = e.clientX - r.left, y = e.clientY - r.top;
          card.style.setProperty('--mx', `${x}px`);
          card.style.setProperty('--my', `${y}px`);
          const rx = ((y / r.height) - 0.5) * -7;
          const ry = ((x / r.width) - 0.5) * 7;
          card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-3px)`;
        });
        card.addEventListener('pointerleave', () => { card.style.transform = ''; });
      }
      grid.appendChild(card);
    });
  }

  function renderTimeline() {
    const wrap = document.getElementById('timeline-items');
    wrap.innerHTML = timelineData.map((it) => {
      const d = it[lang];
      const linkHtml = it.link ? `<a class="tl-link" href="${it.link}" target="_blank" rel="noopener">${lang === 'es' ? it.linkEs : it.linkEn}</a>` : '';
      return `<div class="tl-item"><div class="tl-head"><span class="tl-role">${d.role}</span><span class="tl-tag">${d.tag}</span></div><p class="tl-desc">${d.desc}</p>${linkHtml}</div>`;
    }).join('');
    updateTL();
  }

  function renderCerts() {
    const grid = document.getElementById('certs-grid');
    grid.innerHTML = '';
    certsData.forEach((c) => {
      const title = lang === 'es' ? c.nameEs : c.nameEn;
      const card = document.createElement('article');
      card.className = 'cert-card clickable';
      card.tabIndex = 0;
      card.setAttribute('role', 'button');
      card.innerHTML = `
        <div class="cert-thumb"><img src="${encodeURI(c.img)}" alt="${title}" loading="lazy" /></div>
        <div class="cert-org">${c.org}</div>
        <div class="cert-name">${title}</div>
        <div class="cert-view">${i18n[lang]['cert.view']}</div>`;
      const openImg = () => {
        document.getElementById('img-dlg-title').textContent = title;
        const im = document.getElementById('img-dlg-src');
        im.src = encodeURI(c.img); im.alt = title;
        imgModal.showModal();
      };
      card.addEventListener('click', openImg);
      card.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openImg(); } });
      grid.appendChild(card);
    });
  }

  // Interactive Constellation Canvas
  const cCanvas = document.getElementById('constellation');
  const cctx = cCanvas.getContext('2d');
  const statusEl = document.getElementById('const-status');
  const nodes = projects.map((p, i) => ({
    ...p,
    angle: (i / projects.length) * Math.PI * 2 - 0.6,
    orbitR: i % 2 === 0 ? 0.34 : 0.25,
    speed: (i % 2 === 0 ? 0.0022 : -0.0028),
    r: i < 2 ? 15 : 12,
    x: 0, y: 0
  }));
  const edges = [[0,1],[1,2],[2,3],[3,4],[4,5],[5,0],[0,2],[1,5],[3,5]];
  let hovered = -1, cVisible = true;

  function resizeC() {
    const rect = cCanvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    cCanvas.width = rect.width * dpr; cCanvas.height = rect.height * dpr;
    cctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resizeC();
  window.addEventListener('resize', resizeC);
  new IntersectionObserver((en) => { cVisible = en[0].isIntersecting; }).observe(cCanvas);

  cCanvas.addEventListener('pointermove', (e) => {
    const r = cCanvas.getBoundingClientRect();
    const px = e.clientX - r.left, py = e.clientY - r.top;
    hovered = -1;
    nodes.forEach((n, i) => { if (Math.hypot(px - n.x, py - n.y) <= n.r + 14) hovered = i; });
    statusEl.textContent = hovered >= 0
      ? `${nodes[hovered].order} · ${nodes[hovered].name} (${nodes[hovered][lang].badge})`
      : i18n[lang]['const.hint'];
  });
  cCanvas.addEventListener('pointerleave', () => { hovered = -1; statusEl.textContent = i18n[lang]['const.hint']; });
  cCanvas.addEventListener('click', () => {
    if (hovered >= 0) {
      const el = document.getElementById(nodes[hovered].id);
      if (el) el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
    }
  });

  function drawConstellation() {
    if (cVisible) {
      const w = cCanvas.clientWidth, h = cCanvas.clientHeight;
      const cx = w / 2, cy = h / 2, base = Math.min(w, h);
      cctx.clearRect(0, 0, w, h);

      [0.25, 0.34].forEach((f) => {
        cctx.beginPath();
        cctx.strokeStyle = 'rgba(130, 170, 255, 0.10)';
        cctx.setLineDash([4, 6]);
        cctx.arc(cx, cy, base * f, 0, Math.PI * 2);
        cctx.stroke();
        cctx.setLineDash([]);
      });

      nodes.forEach((n) => {
        if (!reduced && hovered === -1) n.angle += n.speed;
        n.x = cx + Math.cos(n.angle) * base * n.orbitR * 1.18;
        n.y = cy + Math.sin(n.angle) * base * n.orbitR * 0.92;
      });

      edges.forEach(([a, b]) => {
        const hi = hovered === a || hovered === b;
        cctx.beginPath();
        cctx.moveTo(nodes[a].x, nodes[a].y);
        cctx.lineTo(nodes[b].x, nodes[b].y);
        cctx.strokeStyle = hi ? 'rgba(46, 230, 200, 0.72)' : 'rgba(130, 170, 255, 0.22)';
        cctx.lineWidth = hi ? 1.8 : 1;
        cctx.stroke();
      });

      nodes.forEach((n, i) => {
        const isH = hovered === i;
        const rad = isH ? n.r + 4 : n.r;
        const grad = cctx.createRadialGradient(n.x - rad * 0.3, n.y - rad * 0.3, 2, n.x, n.y, rad * 1.4);
        grad.addColorStop(0, '#ffffff');
        grad.addColorStop(0.45, n.color);
        grad.addColorStop(1, 'rgba(5,7,18,0.1)');
        cctx.beginPath();
        cctx.fillStyle = grad;
        cctx.arc(n.x, n.y, rad, 0, Math.PI * 2);
        cctx.fill();

        if (isH) {
          cctx.beginPath();
          cctx.strokeStyle = n.color;
          cctx.lineWidth = 1.5;
          cctx.arc(n.x, n.y, rad + 7, 0, Math.PI * 2);
          cctx.stroke();
        }
        cctx.font = '600 12px system-ui, sans-serif';
        cctx.fillStyle = isH ? '#ffffff' : '#cbd5e1';
        cctx.textAlign = 'center';
        cctx.fillText(n.name.split(' ')[0], n.x, n.y + rad + 16);
      });
    }
    if (!reduced) requestAnimationFrame(drawConstellation);
  }
  drawConstellation();

  // Timeline scroll fill
  const tl = document.getElementById('timeline');
  const tlFill = document.getElementById('tl-fill');
  function updateTL() {
    const r = tl.getBoundingClientRect();
    const vh = window.innerHeight;
    const pct = Math.max(0, Math.min(1, (vh * 0.65 - r.top) / Math.max(r.height, 1)));
    tlFill.style.height = (pct * 100) + '%';
    tl.querySelectorAll('.tl-item').forEach((it) => {
      it.classList.toggle('lit', it.getBoundingClientRect().top < vh * 0.72);
    });
  }
  window.addEventListener('scroll', updateTL, { passive: true });

  // Reveal + Counters
  const revObs = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add('in');
      en.target.querySelectorAll('[data-count]').forEach((el) => {
        if (el.dataset.done) return;
        el.dataset.done = '1';
        const target = +el.dataset.count, suf = el.dataset.suffix || '';
        if (reduced) { el.textContent = target + suf; return; }
        const t0 = performance.now();
        const step = (now) => {
          const p = Math.min((now - t0) / 900, 1);
          el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))) + suf;
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => revObs.observe(el));

  // Active nav link
  const navLinks = [...document.querySelectorAll('.nav-links a')];
  const secObs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
      }
    });
  }, { rootMargin: '-38% 0px -55% 0px' });
  document.querySelectorAll('section[id]').forEach(s => secObs.observe(s));

  // Tech Marquee
  const row1 = ['Python', 'TypeScript', 'Next.js', 'React', 'FastAPI', 'PostgreSQL', 'LangGraph'];
  const row2 = ['AI Agents', 'RAG', 'Docker', 'Vercel', 'SQL', 'Power BI', 'Machine Learning', 'AWS · Azure'];
  const fillM = (id, arr) => {
    document.getElementById(id).innerHTML = arr.concat(arr).map(t => `<div class="tech-pill"><span>✦</span>${t}</div>`).join('');
  };
  fillM('m-row-1', row1);
  fillM('m-row-2', row2);

  // Copy email
  const copyBtn = document.getElementById('copy-email');
  copyBtn.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText('emanuelvahosv@gmail.com'); } catch {}
    copyBtn.textContent = i18n[lang]['contact.copied'];
    setTimeout(() => { copyBtn.textContent = i18n[lang]['contact.copy']; }, 2000);
  });

  // Language switcher
  function applyLang(next) {
    lang = next;
    localStorage.setItem('ev_lang', lang);
    document.documentElement.lang = lang;
    document.title = lang === 'es'
      ? 'Emanuel Vahos — Ingeniero de IA & Fundador'
      : 'Emanuel Vahos — AI Engineer & Founder';
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.dataset.i18n;
      if (i18n[lang][k]) el.textContent = i18n[lang][k];
    });
    const cvHref = lang === 'es' ? 'cv/CV_Emanuel_Vahos_ES.pdf' : 'cv/CV_Emanuel_Vahos_EN.pdf';
    document.getElementById('nav-cv-link').href = cvHref;
    document.getElementById('hero-cv-link').href = cvHref;
    document.querySelectorAll('.lang-btn').forEach((b) => {
      const active = b.dataset.lang === lang;
      b.classList.toggle('active', active);
      b.setAttribute('aria-pressed', String(active));
    });
    renderProjects();
    renderTimeline();
    renderCerts();
  }

  document.querySelectorAll('.lang-btn').forEach((b) => {
    b.addEventListener('click', () => applyLang(b.dataset.lang));
  });

  applyLang(lang);
})();
