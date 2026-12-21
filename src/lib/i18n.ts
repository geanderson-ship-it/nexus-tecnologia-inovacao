export type Locale =
  | 'pt-BR'
  | 'en-US'
  | 'es-ES'
  | 'de-DE'
  | 'fr-FR'
  | 'ja-JP'
  | 'zh-CN'
  | 'ar-AE';

export interface LanguageOption {
  code: Locale;
  short: string;
  name: string;
  sub: string;
  flag: string;
}

export const LANGUAGES: LanguageOption[] = [
  { code: 'pt-BR', short: 'PT', name: 'Português', sub: 'Brasil', flag: 'br' },
  { code: 'en-US', short: 'EN', name: 'English', sub: 'United States', flag: 'us' },
  { code: 'es-ES', short: 'ES', name: 'Español', sub: 'España', flag: 'es' },
  { code: 'de-DE', short: 'DE', name: 'Deutsch', sub: 'Deutschland', flag: 'de' },
  { code: 'fr-FR', short: 'FR', name: 'Français', sub: 'France', flag: 'fr' },
  { code: 'ja-JP', short: 'JA', name: '日本語', sub: '日本', flag: 'jp' },
  { code: 'zh-CN', short: 'CN', name: '简体中文', sub: '中国', flag: 'cn' },
  { code: 'ar-AE', short: 'AR', name: 'العربية', sub: 'دبي', flag: 'ae' },
];

export interface SiteDictionary {
  brandSub: string;
  nav: {
    vitrine: string;
    vendasBadge: string;
    diferenciais: string;
    sobre: string;
    contato: string;
    ctaHeader: string;
    changeLang: string;
  };
  hero: {
    pill: string;
    titleLine1: string;
    titleLine2: string;
    descPre: string;
    descMid: string;
    descPost: string;
    btnExplore: string;
    btnTalk: string;
  };
  vitrine: {
    badge: string;
    title: string;
    subtitlePre: string;
    subtitlePost: string;
    cards: {
      concierge: {
        badge: string;
        title: string;
        meta: string;
        desc: string;
        bullets: [string, string, string];
        cta: string;
      };
      empresas: {
        badge: string;
        title: string;
        meta: string;
        desc: string;
        bullets: [string, string, string];
        cta: string;
      };
      pactum: {
        badge: string;
        title: string;
        meta: string;
        desc: string;
        bullets: [string, string, string];
        cta: string;
      };
      academia: {
        badge: string;
        title: string;
        meta: string;
        desc: string;
        bullets: [string, string, string];
        cta: string;
      };
    };
  };
  diferenciais: {
    eyebrow: string;
    title: string;
    items: [
      { title: string; desc: string; foot: string },
      { title: string; desc: string; foot: string },
      { title: string; desc: string; foot: string }
    ];
  };
  sobre: {
    photoBadge: string;
    role: string;
    descPre: string;
    descMid: string;
    descPost: string;
    tagLocation: string;
    tagActive: string;
  };
  footer: {
    descPre: string;
    channelsTitle: string;
    whatsappSuffix: string;
    ecosystemTitle: string;
    portalLink: string;
    officialDomainLabel: string;
    legalNote: string;
    rights: string;
    status: string;
  };
}

export const dictionaries: Record<Locale, SiteDictionary> = {
  'pt-BR': {
    brandSub: 'Tecnologia & Inovação',
    nav: {
      vitrine: 'Vitrine de Soluções',
      vendasBadge: 'Vendas',
      diferenciais: 'Diferenciais Soberanos',
      sobre: 'Sobre & Governança',
      contato: 'Contato',
      ctaHeader: 'Atendimento Executivo VIP',
      changeLang: 'Alterar idioma',
    },
    hero: {
      pill: 'Vitrine Tecnológica Oficial • Nexus Holding Group',
      titleLine1: 'Inteligência Soberana, Tecnologia &',
      titleLine2: 'Soluções Prontas para o seu Negócio',
      descPre: 'A ',
      descMid: ' é o canal comercial e operacional exclusivo da ',
      descPost: '. Aqui você contrata, implementa e capacita sua empresa com a vanguarda mundial em inteligência artificial e automação executiva.',
      btnExplore: 'Explorar Vitrine de Soluções',
      btnTalk: 'Falar com a Diretoria',
    },
    vitrine: {
      badge: 'Catálogo de Soluções Soberanas',
      title: 'Vitrine Oficial de Soluções Comerciais',
      subtitlePre: 'Tecnologias proprietárias da ',
      subtitlePost: ' comercializadas, implantadas e faturadas com agilidade operacional e segurança jurídica.',
      cards: {
        concierge: {
          badge: 'Hospitalidade 5★ & Cidades',
          title: 'Nexus AI Concierge & Yara',
          meta: 'Embaixadora Virtual Multilíngue • 50+ Idiomas • Integração PMS',
          desc: 'Ecossistema soberano de hospitalidade inteligente para resorts, hotéis de luxo, secretarias de turismo e eventos globais. Atendimento 24/7 por voz e tela interativa, unificado diretamente ao sistema de gestão hoteleira (PMS).',
          bullets: [
            'Integração nativa com sistemas PMS, housekeeping e serviços internos.',
            'Comunicação instantânea e fluente em mais de 50 idiomas com sotaque nativo.',
            'Aumento mensurável de vendas diretas, passeios e consumo de serviços do resort.',
          ],
          cta: 'Contratar / Explicar em Detalhes',
        },
        empresas: {
          badge: 'Indústria 4.0 & Manufatura',
          title: 'Nexus Empresas (PPCP & Suprimentos)',
          meta: 'Planejamento de Produção • Compras Preditivas • Chão de Fábrica',
          desc: 'Suíte inteligente para indústrias e distribuidoras. Controle preditivo de materiais, balanceamento automático de ordens de produção, redução de paradas de máquina e inteligência de cotações com fornecedores.',
          bullets: [
            'PPCP inteligente: eliminação de gargalos e sincronização precisa de recursos.',
            'Módulo de Suprimentos: cálculo de estoque de segurança e compras antecipadas.',
            'Implantação estruturada com retorno de investimento comprovado no caixa.',
          ],
          cta: 'Solicitar Apresentação Industrial',
        },
        pactum: {
          badge: 'Legaltech, Due Diligence & M&A',
          title: 'Nexus Pactum',
          meta: 'Auditoria Contratual • Análise de Riscos • Compliance Avançado',
          desc: 'Plataforma neural para escritórios jurídicos de prestígio, fundos de investimento e diretorias de compliance. Varre e audita contratos complexos em segundos, apontando vulnerabilidades, multas desproporcionais e riscos ocultos.',
          bullets: [
            'Due Diligence ultrarrápida para transações imobiliárias e societárias de alto valor.',
            'Soberania absoluta: dados processados com criptografia e isolamento total.',
            'Modelos analíticos customizáveis para as regras contratuais da sua holding.',
          ],
          cta: 'Conhecer o Nexus Pactum',
        },
        academia: {
          badge: 'CNAE 85.99-6-03 • Treinamento em Informática',
          title: 'Academia Nexus & Capacitação Executiva',
          meta: 'Formação de Lideranças • Adoção Prática de IA • Informática Avançada',
          desc: 'Programas presenciais e imersivos para preparar diretorias e equipes no uso produtivo de ferramentas de IA generativa, automações no fluxo de trabalho e governança digital corporativa.',
          bullets: [
            'Treinamento corporativo com emissão de nota fiscal e comprovação curricular.',
            'Capacitação focada em aumento imediato de produtividade e redução de retrabalho.',
            'Módulos para diretores, gerentes, secretárias executivas e operadores técnicos.',
          ],
          cta: 'Contratar Treinamento Corporativo',
        },
      },
    },
    diferenciais: {
      eyebrow: 'Segurança Operacional',
      title: 'Por Que a Nexus Tecnologia é o Veículo Perfeito para o seu Negócio?',
      items: [
        {
          title: 'Faturamento & CNPJ Ativo',
          desc: 'Contratação formal com emissão imediata de notas fiscais, contrato de prestação de serviços com validade jurídica nacional e respaldo contábil rigoroso.',
          foot: 'CNPJ: 69.042.151/0001-09 • Receita Federal',
        },
        {
          title: 'Soberania Total de Dados',
          desc: 'Diferente de soluções comuns que vazam informações empresariais para servidores públicos, nossas IAs operam em servidores privados (On-Premise ou Nuvem Dedicada), garantindo sigilo corporativo absoluto.',
          foot: 'Conformidade LGPD & Criptografia Ponta a Ponta',
        },
        {
          title: 'Atendimento C-Level & Humanizado',
          desc: 'Acompanhamento direto da diretoria executiva, garantindo que a implantação das soluções gere retorno financeiro tangível e capacitação efetiva para seus colaboradores.',
          foot: 'Suporte Executivo & Consultivo',
        },
      ],
    },
    sobre: {
      photoBadge: 'Diretoria Executiva',
      role: 'Diretoria Comercial & Operacional',
      descPre: 'À frente da ',
      descMid: ' e Co-fundadora & Diretora Executiva da ',
      descPost: ', lidera as operações comerciais de expansão, relacionamento com clientes estratégicos, estruturação de propostas B2B e programas de capacitação profissional em todo o Brasil.',
      tagLocation: 'Mato Leitão • Rio Grande do Sul',
      tagActive: 'Empresa Ativa na Receita Federal',
    },
    footer: {
      descPre: 'Vitrine comercial oficial, faturamento e representação de soluções soberanas do ecossistema ',
      channelsTitle: 'Canais Oficiais de Atendimento',
      whatsappSuffix: '(WhatsApp Diretoria)',
      ecosystemTitle: 'Ecossistema & Domínio',
      portalLink: 'Portal Oficial Nexus Holding Group',
      officialDomainLabel: 'Domínio Oficial:',
      legalNote: 'Emissão direta de Notas Fiscais e Contratos sob a Lei Brasileira.',
      rights: '© 2026 Nexus Tecnologia e Inovação. Todos os direitos reservados.',
      status: 'Padrão Nexus Exclusive • Ativo em Produção',
    },
  },

  'en-US': {
    brandSub: 'Technology & Innovation',
    nav: {
      vitrine: 'Solutions Showcase',
      vendasBadge: 'Sales',
      diferenciais: 'Sovereign Advantages',
      sobre: 'About & Governance',
      contato: 'Contact',
      ctaHeader: 'VIP Executive Concierge',
      changeLang: 'Change language',
    },
    hero: {
      pill: 'Official Technology Showcase • Nexus Holding Group',
      titleLine1: 'Sovereign Intelligence, Technology &',
      titleLine2: 'Turnkey Solutions for Your Business',
      descPre: '',
      descMid: ' is the exclusive commercial and operational channel of ',
      descPost: '. Here you contract, deploy, and train your company with the global vanguard in artificial intelligence and executive automation.',
      btnExplore: 'Explore Solutions Showcase',
      btnTalk: 'Speak with Leadership',
    },
    vitrine: {
      badge: 'Sovereign Solutions Catalog',
      title: 'Official Commercial Solutions Showcase',
      subtitlePre: 'Proprietary technologies from ',
      subtitlePost: ' commercialized, deployed, and billed with operational agility and legal certainty.',
      cards: {
        concierge: {
          badge: '5★ Hospitality & Cities',
          title: 'Nexus AI Concierge & Yara',
          meta: 'Multilingual Virtual Ambassador • 50+ Languages • PMS Integration',
          desc: 'Sovereign smart hospitality ecosystem for resorts, luxury hotels, tourism boards, and global events. 24/7 voice and interactive screen service, unified directly with your hotel Property Management System (PMS).',
          bullets: [
            'Native integration with PMS systems, housekeeping, and internal services.',
            'Instant, fluent communication in over 50 languages with native accent.',
            'Measurable increase in direct bookings, tours, and resort service consumption.',
          ],
          cta: 'Hire / Explain in Greater Detail',
        },
        empresas: {
          badge: 'Industry 4.0 & Manufacturing',
          title: 'Nexus Enterprise (PPCP & Procurement)',
          meta: 'Production Planning • Predictive Purchasing • Shop Floor',
          desc: 'Intelligent suite for industries and distributors. Predictive material control, automatic production order balancing, reduced machine downtime, and supplier quotation intelligence.',
          bullets: [
            'Smart PPCP: bottleneck elimination and precise resource synchronization.',
            'Procurement Module: safety stock calculation and proactive purchasing.',
            'Structured deployment with proven financial ROI on cash flow.',
          ],
          cta: 'Request Industrial Presentation',
        },
        pactum: {
          badge: 'Legaltech, Due Diligence & M&A',
          title: 'Nexus Pactum',
          meta: 'Contract Audit • Risk Analysis • Advanced Compliance',
          desc: 'Neural platform for prestigious law firms, investment funds, and compliance boards. Scans and audits complex contracts in seconds, flagging vulnerabilities, disproportionate penalties, and hidden risks.',
          bullets: [
            'Ultra-fast Due Diligence for high-value real estate and corporate M&A deals.',
            'Absolute sovereignty: data processed with end-to-end encryption and full isolation.',
            'Customizable analytical models tailored to your holding company’s contract rules.',
          ],
          cta: 'Discover Nexus Pactum',
        },
        academia: {
          badge: 'CNAE 85.99-6-03 • IT & AI Training',
          title: 'Nexus Academy & Executive Training',
          meta: 'Leadership Development • Practical AI Adoption • Advanced Computing',
          desc: 'In-person and immersive programs preparing executives and teams for productive use of generative AI tools, workflow automation, and corporate digital governance.',
          bullets: [
            'Corporate training with official invoicing and curricular certification.',
            'Training focused on immediate productivity gains and rework reduction.',
            'Dedicated modules for directors, managers, executive assistants, and operators.',
          ],
          cta: 'Book Corporate Training',
        },
      },
    },
    diferenciais: {
      eyebrow: 'Operational Security',
      title: 'Why Is Nexus Tecnologia the Ideal Vehicle for Your Business?',
      items: [
        {
          title: 'Active Corporate Billing & Tax ID',
          desc: 'Formal contracting with immediate invoice issuance, service agreements with full legal validity, and rigorous accounting compliance.',
          foot: 'CNPJ: 69.042.151/0001-09 • Brazilian Federal Revenue',
        },
        {
          title: 'Total Data Sovereignty',
          desc: 'Unlike generic tools that leak corporate information to public servers, our AIs run on private servers (On-Premise or Dedicated Cloud), ensuring absolute corporate confidentiality.',
          foot: 'LGPD Compliance & End-to-End Encryption',
        },
        {
          title: 'C-Level & Humanized Support',
          desc: 'Direct guidance from executive leadership, ensuring solution deployment delivers tangible financial returns and effective team adoption.',
          foot: 'Executive & Consultative Support',
        },
      ],
    },
    sobre: {
      photoBadge: 'Executive Board',
      role: 'Commercial & Operations Leadership',
      descPre: 'At the helm of ',
      descMid: ' and Co-founder & Executive Director of ',
      descPost: ', she leads commercial expansion, strategic client relations, B2B proposal structuring, and executive training programs across Brazil.',
      tagLocation: 'Mato Leitão • Rio Grande do Sul',
      tagActive: 'Active Company • Federal Revenue',
    },
    footer: {
      descPre: 'Official commercial showcase, billing, and representation of sovereign solutions from the ',
      channelsTitle: 'Official Support Channels',
      whatsappSuffix: '(Leadership WhatsApp)',
      ecosystemTitle: 'Ecosystem & Domain',
      portalLink: 'Nexus Holding Group Official Portal',
      officialDomainLabel: 'Official Domain:',
      legalNote: 'Direct issuance of Invoices and Contracts under Brazilian Law.',
      rights: '© 2026 Nexus Tecnologia e Inovação. All rights reserved.',
      status: 'Nexus Exclusive Standard • Active in Production',
    },
  },

  'es-ES': {
    brandSub: 'Tecnología e Innovación',
    nav: {
      vitrine: 'Vitrina de Soluciones',
      vendasBadge: 'Ventas',
      diferenciais: 'Diferenciales Soberanos',
      sobre: 'Sobre y Gobernanza',
      contato: 'Contacto',
      ctaHeader: 'Atención Ejecutiva VIP',
      changeLang: 'Cambiar idioma',
    },
    hero: {
      pill: 'Vitrina Tecnológica Oficial • Nexus Holding Group',
      titleLine1: 'Inteligencia Soberana, Tecnología y',
      titleLine2: 'Soluciones Listas para su Negocio',
      descPre: '',
      descMid: ' es el canal comercial y operativo exclusivo de ',
      descPost: '. Aquí contrata, implementa y capacita a su empresa con la vanguardia mundial en inteligencia artificial y automatización ejecutiva.',
      btnExplore: 'Explorar Vitrina de Soluciones',
      btnTalk: 'Hablar con la Dirección',
    },
    vitrine: {
      badge: 'Catálogo de Soluciones Soberanas',
      title: 'Vitrina Oficial de Soluciones Comerciales',
      subtitlePre: 'Tecnologías propietarias de ',
      subtitlePost: ' comercializadas, implementadas y facturadas con agilidad operativa y seguridad jurídica.',
      cards: {
        concierge: {
          badge: 'Hospitalidad 5★ y Ciudades',
          title: 'Nexus AI Concierge & Yara',
          meta: 'Embajadora Virtual Multilingüe • 50+ Idiomas • Integración PMS',
          desc: 'Ecosistema soberano de hospitalidad inteligente para resorts, hoteles de lujo, secretarías de turismo y eventos globales. Atención 24/7 por voz y pantalla interactiva, integrada directamente al sistema de gestión hotelera (PMS).',
          bullets: [
            'Integración nativa con sistemas PMS, housekeeping y servicios internos.',
            'Comunicación instantánea y fluida en más de 50 idiomas con acento nativo.',
            'Aumento medible de reservas directas, tours y consumo de servicios del resort.',
          ],
          cta: 'Contratar / Explicar en Detalle',
        },
        empresas: {
          badge: 'Industria 4.0 y Manufactura',
          title: 'Nexus Empresas (PPCP y Suministros)',
          meta: 'Planificación de Producción • Compras Predictivas • Planta',
          desc: 'Suite inteligente para industrias y distribuidoras. Control predictivo de materiales, balanceo automático de órdenes de producción, reducción de paradas de máquina e inteligencia de cotizaciones con proveedores.',
          bullets: [
            'PPCP inteligente: eliminación de cuellos de botella y sincronización precisa.',
            'Módulo de Suministros: cálculo de stock de seguridad y compras anticipadas.',
            'Implementación estructurada con retorno de inversión comprobado en caja.',
          ],
          cta: 'Solicitar Presentación Industrial',
        },
        pactum: {
          badge: 'Legaltech, Due Diligence y M&A',
          title: 'Nexus Pactum',
          meta: 'Auditoría Contractual • Análisis de Riesgos • Compliance Avanzado',
          desc: 'Plataforma neuronal para despachos jurídicos de prestigio, fondos de inversión y direcciones de compliance. Analiza y audita contratos complejos en segundos, detectando vulnerabilidades, penalidades y riesgos ocultos.',
          bullets: [
            'Due Diligence ultrarrápida para transacciones inmobiliarias y societarias de alto valor.',
            'Soberanía absoluta: datos procesados con cifrado y aislamiento total.',
            'Modelos analíticos personalizables para las reglas contractuales de su holding.',
          ],
          cta: 'Conocer Nexus Pactum',
        },
        academia: {
          badge: 'CNAE 85.99-6-03 • Formación en Informática',
          title: 'Academia Nexus y Capacitación Ejecutiva',
          meta: 'Formación de Líderes • Adopción Práctica de IA • Informática Avanzada',
          desc: 'Programas presenciales e inmersivos para preparar directivos y equipos en el uso productivo de herramientas de IA generativa, automatización de flujos y gobernanza digital corporativa.',
          bullets: [
            'Formación corporativa con emisión de factura y certificación curricular.',
            'Capacitación enfocada en aumento inmediato de productividad y menos retrabajo.',
            'Módulos para directores, gerentes, asistentes ejecutivas y operadores técnicos.',
          ],
          cta: 'Contratar Formación Corporativa',
        },
      },
    },
    diferenciais: {
      eyebrow: 'Seguridad Operativa',
      title: '¿Por Qué Nexus Tecnologia es el Vehículo Perfecto para su Negocio?',
      items: [
        {
          title: 'Facturación y CNPJ Activo',
          desc: 'Contratación formal con emisión inmediata de facturas, contrato de prestación de servicios con validez jurídica nacional y respaldo contable riguroso.',
          foot: 'CNPJ: 69.042.151/0001-09 • Receita Federal',
        },
        {
          title: 'Soberanía Total de Datos',
          desc: 'A diferencia de soluciones comunes que filtran datos empresariales a servidores públicos, nuestras IAs operan en servidores privados (On-Premise o Nube Dedicada), garantizando sigilo corporativo absoluto.',
          foot: 'Cumplimiento LGPD y Cifrado de Extremo a Extremo',
        },
        {
          title: 'Atención C-Level y Humanizada',
          desc: 'Acompañamiento directo de la dirección ejecutiva, garantizando que la implementación genere retorno financiero tangible y capacitación efectiva para su equipo.',
          foot: 'Soporte Ejecutivo y Consultivo',
        },
      ],
    },
    sobre: {
      photoBadge: 'Dirección Ejecutiva',
      role: 'Dirección Comercial y Operativa',
      descPre: 'Al frente de ',
      descMid: ' y Cofundadora y Directora Ejecutiva de ',
      descPost: ', lidera las operaciones comerciales de expansión, relación con clientes estratégicos, estructuración de propuestas B2B y programas de capacitación profesional en todo Brasil.',
      tagLocation: 'Mato Leitão • Rio Grande do Sul',
      tagActive: 'Empresa Activa en la Receita Federal',
    },
    footer: {
      descPre: 'Vitrina comercial oficial, facturación y representación de soluciones soberanas del ecosistema ',
      channelsTitle: 'Canales Oficiales de Atención',
      whatsappSuffix: '(WhatsApp Dirección)',
      ecosystemTitle: 'Ecosistema y Dominio',
      portalLink: 'Portal Oficial Nexus Holding Group',
      officialDomainLabel: 'Dominio Oficial:',
      legalNote: 'Emisión directa de Facturas y Contratos bajo la Ley Brasileña.',
      rights: '© 2026 Nexus Tecnologia e Inovação. Todos los derechos reservados.',
      status: 'Estándar Nexus Exclusive • Activo en Producción',
    },
  },

  'de-DE': {
    brandSub: 'Technologie & Innovation',
    nav: {
      vitrine: 'Lösungs-Showcase',
      vendasBadge: 'Vertrieb',
      diferenciais: 'Souveräne Vorteile',
      sobre: 'Über uns & Governance',
      contato: 'Kontakt',
      ctaHeader: 'VIP-Direktionskontakt',
      changeLang: 'Sprache ändern',
    },
    hero: {
      pill: 'Offizielles Technologie-Showcase • Nexus Holding Group',
      titleLine1: 'Souveräne Intelligenz, Technologie &',
      titleLine2: 'Schlüsselfertige Lösungen für Ihr Unternehmen',
      descPre: '',
      descMid: ' ist der exklusive Vertriebs- und Betriebskanal der ',
      descPost: '. Hier beauftragen, implementieren und schulen Sie Ihr Unternehmen mit weltweit führender KI und Executive-Automatisierung.',
      btnExplore: 'Lösungen entdecken',
      btnTalk: 'Mit der Direktion sprechen',
    },
    vitrine: {
      badge: 'Katalog Souveräner Lösungen',
      title: 'Offizielles Kommerzielles Lösungs-Showcase',
      subtitlePre: 'Proprietäre Technologien der ',
      subtitlePost: ', vermarktet, implementiert und abgerechnet mit operativer Agilität und Rechtssicherheit.',
      cards: {
        concierge: {
          badge: '5★ Hotellerie & Städte',
          title: 'Nexus AI Concierge & Yara',
          meta: 'Mehrsprachige Virtuelle Botschafterin • 50+ Sprachen • PMS-Integration',
          desc: 'Souveränes Smart-Hospitality-Ökosystem für Resorts, Luxushotels, Tourismusbehörden und globale Events. 24/7-Service per Sprache und interaktivem Display, direkt an das Hotel-PMS angebunden.',
          bullets: [
            'Native Integration in PMS-Systeme, Housekeeping und interne Services.',
            'Sofortige, fließende Kommunikation in über 50 Sprachen mit muttersprachlichem Akzent.',
            'Messbare Steigerung von Direktbuchungen, Touren und Resort-Umsätzen.',
          ],
          cta: 'Beauftragen / Im Detail erklären',
        },
        empresas: {
          badge: 'Industrie 4.0 & Fertigung',
          title: 'Nexus Empresas (PPCP & Einkauf)',
          meta: 'Produktionsplanung • Prädiktiver Einkauf • Fertigung',
          desc: 'Intelligente Suite für Industrie und Großhandel. Prädiktive Materialsteuerung, automatischer Produktionsabgleich, weniger Stillstände und Angebotsintelligenz.',
          bullets: [
            'Intelligentes PPCP: Engpassbeseitigung und präzise Ressourcensynchronisation.',
            'Einkaufsmodul: Sicherheitsbestandsberechnung und vorausschauende Beschaffung.',
            'Strukturierte Einführung mit nachgewiesenem Return on Investment.',
          ],
          cta: 'Industrie-Präsentation anfordern',
        },
        pactum: {
          badge: 'Legaltech, Due Diligence & M&A',
          title: 'Nexus Pactum',
          meta: 'Vertragsprüfung • Risikoanalyse • Erweitertes Compliance',
          desc: 'Neuronale Plattform für renommierte Kanzleien, Investmentfonds und Compliance-Abteilungen. Prüft komplexe Verträge in Sekunden auf Schwachstellen, Vertragsstrafen und versteckte Risiken.',
          bullets: [
            'Ultraschnelle Due Diligence für hochwertige Immobilien- und M&A-Transaktionen.',
            'Absolute Souveränität: Verarbeitung mit Ende-zu-Ende-Verschlüsselung und Isolation.',
            'Anpassbare Analysemodelle für die Vertragsregeln Ihrer Holding.',
          ],
          cta: 'Nexus Pactum entdecken',
        },
        academia: {
          badge: 'CNAE 85.99-6-03 • IT- & KI-Schulung',
          title: 'Nexus Akademie & Executive Training',
          meta: 'Führungskräfteentwicklung • Praktische KI-Nutzung • Fortgeschrittene IT',
          desc: 'Präsenz- und Intensivprogramme zur Befähigung von Vorständen und Teams im produktiven Einsatz generativer KI, Workflow-Automatisierung und digitaler Governance.',
          bullets: [
            'Firmenschulungen mit offizieller Rechnungsstellung und Zertifizierung.',
            'Fokus auf sofortige Produktivitätssteigerung und Reduzierung von Nacharbeit.',
            'Module für Vorstände, Manager, Assistenz und technische Fachkräfte.',
          ],
          cta: 'Firmenschulung buchen',
        },
      },
    },
    diferenciais: {
      eyebrow: 'Operative Sicherheit',
      title: 'Warum ist Nexus Tecnologia der perfekte Partner für Ihr Unternehmen?',
      items: [
        {
          title: 'Offizielle Abrechnung & Aktive Steuernummer',
          desc: 'Formelle Beauftragung mit sofortiger Rechnungsstellung, rechtsgültigen Dienstleistungsverträgen und strenger steuerlicher Konformität.',
          foot: 'CNPJ: 69.042.151/0001-09 • Bundesfinanzamt',
        },
        {
          title: 'Volle Datensouveränität',
          desc: 'Im Gegensatz zu Standardlösungen, die Daten an öffentliche Server weitergeben, laufen unsere KIs auf privaten Servern (On-Premise oder Dedicated Cloud) mit absoluter Vertraulichkeit.',
          foot: 'LGPD-Konformität & Ende-zu-Ende-Verschlüsselung',
        },
        {
          title: 'C-Level & Persönliche Betreuung',
          desc: 'Direkte Begleitung durch die Geschäftsführung für messbaren finanziellen Erfolg und nachhaltige Befähigung Ihrer Mitarbeiter.',
          foot: 'Executive & Beratender Support',
        },
      ],
    },
    sobre: {
      photoBadge: 'Geschäftsführung',
      role: 'Kaufmännische & Operative Leitung',
      descPre: 'An der Spitze von ',
      descMid: ' sowie Mitgründerin & Geschäftsführerin der ',
      descPost: ' leitet sie den Vertriebsausbau, strategische Kundenbeziehungen, B2B-Angebote und Weiterbildungsprogramme in ganz Brasilien.',
      tagLocation: 'Mato Leitão • Rio Grande do Sul',
      tagActive: 'Aktiv registriertes Unternehmen',
    },
    footer: {
      descPre: 'Offizielles Vertriebs-Showcase, Abrechnung und Repräsentanz souveräner Lösungen des ',
      channelsTitle: 'Offizielle Kontaktkanäle',
      whatsappSuffix: '(WhatsApp Geschäftsführung)',
      ecosystemTitle: 'Ökosystem & Domain',
      portalLink: 'Offizielles Portal Nexus Holding Group',
      officialDomainLabel: 'Offizielle Domain:',
      legalNote: 'Direkte Rechnungs- und Vertragsausstellung nach brasilianischem Recht.',
      rights: '© 2026 Nexus Tecnologia e Inovação. Alle Rechte vorbehalten.',
      status: 'Nexus Exclusive Standard • Aktiv in Produktion',
    },
  },

  'fr-FR': {
    brandSub: 'Technologie & Innovation',
    nav: {
      vitrine: 'Vitrine de Solutions',
      vendasBadge: 'Ventes',
      diferenciais: 'Atouts Souverains',
      sobre: 'À Propos & Gouvernance',
      contato: 'Contact',
      ctaHeader: 'Accueil Exécutif VIP',
      changeLang: 'Changer de langue',
    },
    hero: {
      pill: 'Vitrine Technologique Officielle • Nexus Holding Group',
      titleLine1: 'Intelligence Souveraine, Technologie &',
      titleLine2: 'Solutions Clés en Main pour Votre Entreprise',
      descPre: '',
      descMid: ' est le canal commercial et opérationnel exclusif de ',
      descPost: '. Ici, vous contractualisez, déployez et formez votre entreprise avec l’avant-garde mondiale de l’IA et de l’automatisation exécutive.',
      btnExplore: 'Explorer les Solutions',
      btnTalk: 'Parler à la Direction',
    },
    vitrine: {
      badge: 'Catalogue de Solutions Souveraines',
      title: 'Vitrine Officielle de Solutions Commerciales',
      subtitlePre: 'Technologies propriétaires de ',
      subtitlePost: ' commercialisées, déployées et facturées avec agilité opérationnelle et sécurité juridique.',
      cards: {
        concierge: {
          badge: 'Hôtellerie 5★ & Villes',
          title: 'Nexus AI Concierge & Yara',
          meta: 'Ambassadrice Virtuelle Multilingue • 50+ Langues • Intégration PMS',
          desc: 'Écosystème souverain d’hospitalité intelligente pour resorts, hôtels de luxe, offices de tourisme et événements mondiaux. Service 24/7 par voix et écran interactif, connecté directement au PMS hôtelier.',
          bullets: [
            'Intégration native avec les systèmes PMS, housekeeping et services internes.',
            'Communication instantanée et fluide dans plus de 50 langues avec accent natif.',
            'Hausse mesurable des réservations directes, excursions et services du resort.',
          ],
          cta: 'Contacter / Expliquer en Détail',
        },
        empresas: {
          badge: 'Industrie 4.0 & Production',
          title: 'Nexus Empresas (PPCP & Achats)',
          meta: 'Planification • Achats Prédictifs • Atelier Industriel',
          desc: 'Suite intelligente pour industries et distributeurs. Contrôle prédictif des matériaux, équilibrage automatique des ordres de production, réduction des arrêts machines et devis fournisseurs.',
          bullets: [
            'PPCP intelligent : élimination des goulots et synchronisation précise.',
            'Module Achats : calcul des stocks de sécurité et approvisionnement anticipé.',
            'Déploiement structuré avec retour sur investissement prouvé.',
          ],
          cta: 'Demander une Présentation Industrielle',
        },
        pactum: {
          badge: 'Legaltech, Due Diligence & M&A',
          title: 'Nexus Pactum',
          meta: 'Audit Contractuel • Analyse des Risques • Conformité Avancée',
          desc: 'Plateforme neuronale pour cabinets juridiques, fonds d’investissement et directions conformité. Analyse et audite des contrats complexes en quelques secondes en détectant failles et risques cachés.',
          bullets: [
            'Due Diligence ultra-rapide pour transactions immobilières et M&A de haute valeur.',
            'Souveraineté absolue : données traitées avec chiffrement et isolation totale.',
            'Modèles analytiques personnalisables selon les règles de votre holding.',
          ],
          cta: 'Découvrir Nexus Pactum',
        },
        academia: {
          badge: 'CNAE 85.99-6-03 • Formation Informatique',
          title: 'Académie Nexus & Formation Exécutive',
          meta: 'Leadership • Adoption Pratique de l’IA • Informatique Avancée',
          desc: 'Programmes présentiels et immersifs préparant directions et équipes à l’usage productif de l’IA générative, aux automatisations de flux et à la gouvernance numérique.',
          bullets: [
            'Formation d’entreprise avec facturation officielle et certification.',
            'Approche centrée sur les gains immédiats de productivité.',
            'Modules dédiés aux dirigeants, managers, assistantes et équipes techniques.',
          ],
          cta: 'Réserver une Formation',
        },
      },
    },
    diferenciais: {
      eyebrow: 'Sécurité Opérationnelle',
      title: 'Pourquoi Nexus Tecnologia est le Véhicule Idéal pour Votre Entreprise ?',
      items: [
        {
          title: 'Facturation & Enregistrement Actif',
          desc: 'Contractualisation formelle avec émission immédiate de factures, contrat de services à validité juridique nationale et rigueur comptable.',
          foot: 'CNPJ : 69.042.151/0001-09 • Administration Fiscale',
        },
        {
          title: 'Souveraineté Totale des Données',
          desc: 'Contrairement aux outils publics qui exposent vos données, nos IA fonctionnent sur serveurs privés (On-Premise ou Cloud Dédié), garantissant une confidentialité absolue.',
          foot: 'Conformité LGPD & Chiffrement de Bout en Bout',
        },
        {
          title: 'Accompagnement C-Level & Humain',
          desc: 'Suivi direct par la direction exécutive, assurant un retour financier tangible et une adoption réussie par vos collaborateurs.',
          foot: 'Support Exécutif & Conseil',
        },
      ],
    },
    sobre: {
      photoBadge: 'Direction Exécutive',
      role: 'Direction Commerciale & Opérationnelle',
      descPre: 'À la tête de ',
      descMid: ' et Co-fondatrice & Directrice Exécutive de ',
      descPost: ', elle pilote l’expansion commerciale, les relations clients stratégiques, la structuration des offres B2B et la formation professionnelle au Brésil.',
      tagLocation: 'Mato Leitão • Rio Grande do Sul',
      tagActive: 'Entreprise Active au Registre Fédéral',
    },
    footer: {
      descPre: 'Vitrine commerciale officielle, facturation et représentation des solutions souveraines de l’écosystème ',
      channelsTitle: 'Canaux Officiels de Contact',
      whatsappSuffix: '(WhatsApp Direction)',
      ecosystemTitle: 'Écosystème & Domaine',
      portalLink: 'Portail Officiel Nexus Holding Group',
      officialDomainLabel: 'Domaine Officiel :',
      legalNote: 'Émission directe de Factures et Contrats sous la loi brésilienne.',
      rights: '© 2026 Nexus Tecnologia e Inovação. Tous droits réservés.',
      status: 'Standard Nexus Exclusive • Actif en Production',
    },
  },

  'ja-JP': {
    brandSub: 'テクノロジー＆イノベーション',
    nav: {
      vitrine: 'ソリューション一覧',
      vendasBadge: '営業',
      diferenciais: '主権的優位性',
      sobre: '企業情報・ガバナンス',
      contato: 'お問い合わせ',
      ctaHeader: 'VIPエグゼクティブ窓口',
      changeLang: '言語を変更',
    },
    hero: {
      pill: '公式テクノロジーショーケース • Nexus Holding Group',
      titleLine1: 'ソブリンAI・テクノロジー＆',
      titleLine2: 'ビジネスに即導入できるソリューション',
      descPre: '',
      descMid: ' は ',
      descPost: ' の専属商業・運用チャネルです。世界最先端のAIと業務自動化を、ご契約から導入・人材育成まで一貫してご提供します。',
      btnExplore: 'ソリューションを見る',
      btnTalk: '役員と直接相談する',
    },
    vitrine: {
      badge: 'ソブリンソリューション・カタログ',
      title: '公式商業ソリューションショーケース',
      subtitlePre: '',
      subtitlePost: ' の独自技術を、迅速な運用力と法的確実性のもとでご提供・導入・請求いたします。',
      cards: {
        concierge: {
          badge: '5つ星ホスピタリティ＆自治体',
          title: 'Nexus AI Concierge & Yara',
          meta: '多言語バーチャルアンバサダー • 50以上の言語 • PMS連携',
          desc: '高級ホテル、リゾート、観光局、国際イベント向けの主権型スマートホスピタリティ。音声と対話画面による24時間365日対応をホテル管理システム（PMS）と直接連携します。',
          bullets: [
            'PMS、ハウスキーピング、館内サービスとのネイティブ連携。',
            '50以上の言語でネイティブ発音の自然な即時対応を実現。',
            '直接予約・ツアー・館内サービスの売上向上を可視化。',
          ],
          cta: '導入・詳細説明を依頼',
        },
        empresas: {
          badge: 'インダストリー4.0＆製造業',
          title: 'Nexus Empresas（PPCP＆調達）',
          meta: '生産計画 • 予測購買 • 製造現場',
          desc: '製造業・流通業向けインテリジェントスイート。資材の予測管理、生産指示の自動最適化、機械停止時間の削減、サプライヤー見積分析を実現します。',
          bullets: [
            'スマートPPCP：ボトルネック解消とリソースの精密同期。',
            '調達モジュール：安全在庫の算出と先行購買の自動化。',
            'キャッシュフロー改善に直結する体系的な導入支援。',
          ],
          cta: '産業向け提案を依頼',
        },
        pactum: {
          badge: 'リーガルテック・DD・M&A',
          title: 'Nexus Pactum',
          meta: '契約監査 • リスク分析 • 高度コンプライアンス',
          desc: '大手法律事務所、投資ファンド、コンプライアンス部門向けのニューラルプラットフォーム。複雑な契約書を数秒で監査し、脆弱性や潜在リスクを特定します。',
          bullets: [
            '高額な不動産取引・M&A向けの超高速デューデリジェンス。',
            '完全な主権性：暗号化と完全隔離環境でのデータ処理。',
            '貴社グループの契約基準に合わせた分析モデルのカスタマイズ。',
          ],
          cta: 'Nexus Pactum を見る',
        },
        academia: {
          badge: 'CNAE 85.99-6-03 • IT・AI研修',
          title: 'Nexus アカデミー＆役員研修',
          meta: 'リーダー育成 • 実践的AI活用 • 高度IT教育',
          desc: '経営陣やチームが生成AIツール、業務自動化、デジタルガバナンスを実務で活用できるよう設計された対面・実践型プログラムです。',
          bullets: [
            '公式請求書発行・修了証明付きの法人向け研修。',
            '即時の生産性向上と手戻り削減に直結するカリキュラム。',
            '役員・管理職・秘書・技術担当者別の専用モジュール。',
          ],
          cta: '法人研修を申し込む',
        },
      },
    },
    diferenciais: {
      eyebrow: '運用の安全性',
      title: 'なぜ Nexus Tecnologia が貴社に最適なパートナーなのか？',
      items: [
        {
          title: '公式請求・有効な法人登記',
          desc: '正式契約・即時請求書発行・国内法に準拠したサービス契約および厳格な会計対応を備えています。',
          foot: 'CNPJ: 69.042.151/0001-09 • ブラジル連邦歳入庁',
        },
        {
          title: '完全なデータ主権',
          desc: '公開サーバーへ機密を流出させる一般ツールとは異なり、オンプレミスまたは専用クラウドで稼働し、絶対的な機密保持を保証します。',
          foot: 'LGPD準拠＆エンドツーエンド暗号化',
        },
        {
          title: 'Cレベル直結の伴走支援',
          desc: '経営陣が直接サポートし、確実な投資対効果（ROI）と社員への定着を実現します。',
          foot: 'エグゼクティブ＆コンサルティング支援',
        },
      ],
    },
    sobre: {
      photoBadge: '経営陣',
      role: '商業・オペレーション統括役員',
      descPre: '',
      descMid: ' の代表および ',
      descPost: ' の共同創業者・業務執行取締役として、商業拡大、重要顧客との関係構築、B2B提案設計、全土での企業研修を統括しています。',
      tagLocation: 'Mato Leitão • Rio Grande do Sul',
      tagActive: '連邦歳入庁 正式登録企業',
    },
    footer: {
      descPre: '公式商業ショーケース、請求管理およびソブリンソリューションの正規窓口：',
      channelsTitle: '公式お問い合わせ窓口',
      whatsappSuffix: '（役員直通 WhatsApp）',
      ecosystemTitle: 'エコシステム＆ドメイン',
      portalLink: 'Nexus Holding Group 公式ポータル',
      officialDomainLabel: '公式ドメイン：',
      legalNote: 'ブラジル法に基づく請求書および契約書の直接発行。',
      rights: '© 2026 Nexus Tecnologia e Inovação. 無断転載を禁じます。',
      status: 'Nexus Exclusive 基準 • 本番稼働中',
    },
  },

  'zh-CN': {
    brandSub: '技术与创新',
    nav: {
      vitrine: '解决方案橱窗',
      vendasBadge: '销售',
      diferenciais: '主权优势',
      sobre: '关于与治理',
      contato: '联系我们',
      ctaHeader: 'VIP 高管专属服务',
      changeLang: '切换语言',
    },
    hero: {
      pill: '官方技术展示橱窗 • Nexus Holding Group',
      titleLine1: '主权智能、前沿科技与',
      titleLine2: '为您的企业量身打造的成熟方案',
      descPre: '',
      descMid: ' 是 ',
      descPost: ' 独家指定的商业与运营渠道。在这里，您可以一站式采购、部署全球领先的人工智能与高管自动化方案，并为团队提供专业培训。',
      btnExplore: '浏览解决方案',
      btnTalk: '联系管理层',
    },
    vitrine: {
      badge: '主权解决方案目录',
      title: '官方商业解决方案展示橱窗',
      subtitlePre: '来自 ',
      subtitlePost: ' 的专有技术，以卓越的运营敏捷性与法律保障完成商业化、部署与开票。',
      cards: {
        concierge: {
          badge: '五星级酒店与城市',
          title: 'Nexus AI Concierge & Yara',
          meta: '多语种虚拟形象大使 • 50+ 语言 • PMS 系统集成',
          desc: '面向度假村、奢华酒店、旅游局及国际盛会的主权智慧礼宾生态。通过语音与交互屏幕提供 24/7 全天候服务，并与酒店管理系统（PMS）深度直连。',
          bullets: [
            '与 PMS、客房管理及内部服务系统原生集成。',
            '支持超过 50 种语言的母语级流利即时沟通。',
            '显著提升直接预订、旅游线路及度假村消费转化。',
          ],
          cta: '签约 / 详细说明方案',
        },
        empresas: {
          badge: '工业 4.0 与智能制造',
          title: 'Nexus Empresas（PPCP 与供应链）',
          meta: '生产计划 • 预测性采购 • 智能车间',
          desc: '专为制造企业与分销商打造的智能套件。实现物料预测控制、生产工单自动平衡、减少设备停机及供应商报价智能分析。',
          bullets: [
            '智能 PPCP：消除瓶颈，实现资源精准协同。',
            '供应链模块：安全库存计算与前瞻性采购决策。',
            '结构化落地实施，带来可验证的现金流投资回报。',
          ],
          cta: '申请工业方案介绍',
        },
        pactum: {
          badge: '法律科技、尽职调查与并购',
          title: 'Nexus Pactum',
          meta: '合同审计 • 风险分析 • 高级合规',
          desc: '面向顶级律所、投资基金与合规部门的神经网络平台。数秒内扫描并审计复杂合同，精准识别漏洞、不合理违约金及隐藏风险。',
          bullets: [
            '面向高价值不动产及企业并购的超高速尽职调查。',
            '绝对数据主权：全程加密与完全隔离环境处理。',
            '可根据集团合同规范定制专属分析模型。',
          ],
          cta: '了解 Nexus Pactum',
        },
        academia: {
          badge: 'CNAE 85.99-6-03 • 信息技术培训',
          title: 'Nexus 学院与高管赋能',
          meta: '领导力培养 • AI 实战落地 • 高级信息化',
          desc: '线下沉浸式培训项目，帮助管理层与团队高效掌握生成式 AI 工具、工作流自动化及企业数字化治理。',
          bullets: [
            '正规企业培训，提供官方发票与课程认证。',
            '聚焦立竿见影的效率提升与返工率降低。',
            '为董事、经理、高管助理及技术人员定制专属模块。',
          ],
          cta: '预约企业培训',
        },
      },
    },
    diferenciais: {
      eyebrow: '运营安全保障',
      title: '为何 Nexus Tecnologia 是您企业的理想商业载体？',
      items: [
        {
          title: '正规开票与有效企业资质',
          desc: '签署正式合同并即时开具发票，具备全国法律效力与严谨的财务合规保障。',
          foot: 'CNPJ: 69.042.151/0001-09 • 巴西联邦税务局',
        },
        {
          title: '完全的数据主权',
          desc: '不同于将企业数据暴露在公共服务器上的普通工具，我们的 AI 运行在私有服务器（本地部署或专属云）上，确保绝对商业机密。',
          foot: '符合 LGPD 规范与端到端加密',
        },
        {
          title: 'C-Level 高管直连服务',
          desc: '执行管理层全程跟进，确保方案落地带来切实的财务回报与团队高效赋能。',
          foot: '高管级顾问式支持',
        },
      ],
    },
    sobre: {
      photoBadge: '执行董事会',
      role: '商业与运营总监',
      descPre: '掌舵 ',
      descMid: '，同时担任 ',
      descPost: ' 联合创始人兼执行董事，全面领导巴西全国的商业拓展、战略客户关系、B2B 方案架构及专业培训项目。',
      tagLocation: 'Mato Leitão • Rio Grande do Sul',
      tagActive: '联邦税务局在册活跃企业',
    },
    footer: {
      descPre: '官方商业展示橱窗、开票结算及主权解决方案授权代表：',
      channelsTitle: '官方服务渠道',
      whatsappSuffix: '（管理层 WhatsApp）',
      ecosystemTitle: '生态体系与域名',
      portalLink: 'Nexus Holding Group 官方门户',
      officialDomainLabel: '官方域名：',
      legalNote: '依据巴西法律直接开具发票与签署合同。',
      rights: '© 2026 Nexus Tecnologia e Inovação. 版权所有。',
      status: 'Nexus Exclusive 标准 • 生产环境运行中',
    },
  },

  'ar-AE': {
    brandSub: 'التكنولوجيا والابتكار',
    nav: {
      vitrine: 'معرض الحلول',
      vendasBadge: 'مبيعات',
      diferenciais: 'المزايا السيادية',
      sobre: 'نبذة والحوكمة',
      contato: 'اتصل بنا',
      ctaHeader: 'خدمة كبار الشخصيات VIP',
      changeLang: 'تغيير اللغة',
    },
    hero: {
      pill: 'المعرض التكنولوجي الرسمي • Nexus Holding Group',
      titleLine1: 'الذكاء السيادي والتكنولوجيا و',
      titleLine2: 'حلول جاهزة لتطوير أعمالك',
      descPre: '',
      descMid: ' هي القناة التجارية والتشغيلية الحصرية لمجموعة ',
      descPost: '. هنا تتعاقد وتُطبّق وتؤهل شركتك بأحدث تقنيات الذكاء الاصطناعي والأتمتة التنفيذية عالمياً.',
      btnExplore: 'استكشاف معرض الحلول',
      btnTalk: 'التحدث مع الإدارة',
    },
    vitrine: {
      badge: 'كتالوج الحلول السيادية',
      title: 'المعرض الرسمي للحلول التجارية',
      subtitlePre: 'تقنيات مملوكة لمجموعة ',
      subtitlePost: ' يتم تسويقها وتنفيذها وفوترتها بسرعة تشغيلية وأمان قانوني كامل.',
      cards: {
        concierge: {
          badge: 'ضيافة 5★ والمدن الذكية',
          title: 'Nexus AI Concierge & Yara',
          meta: 'سفيرة افتراضية متعددة اللغات • +50 لغة • تكامل PMS',
          desc: 'منظومة سيادية للضيافة الذكية للمنتجعات والفنادق الفاخرة وهيئات السياحة والفعاليات العالمية. خدمة 24/7 بالصوت والشاشة التفاعلية مرتبطة مباشرة بنظام إدارة الفندق (PMS).',
          bullets: [
            'تكامل أصلي مع أنظمة PMS وإدارة الغرف والخدمات الداخلية.',
            'تواصل فوري وطلق بأكثر من 50 لغة بلكنة طبيعية أصيلة.',
            'زيادة ملموسة في الحجوزات المباشرة والجولات ومبيعات المنتجع.',
          ],
          cta: 'تعاقد / شرح التفاصيل كاملة',
        },
        empresas: {
          badge: 'الصناعة 4.0 والتصنيع',
          title: 'Nexus Empresas (تخطيط الإنتاج والمشتريات)',
          meta: 'تخطيط الإنتاج • المشتريات التنبؤية • خطوط الإنتاج',
          desc: 'منظومة ذكية للمصانع والموزعين. تحكم تنبؤي بالمواد، موازنة تلقائية لأوامر الإنتاج، تقليل توقف الآلات، وذكاء عروض الأسعار مع الموردين.',
          bullets: [
            'تخطيط ذكي للإنتاج: إزالة الاختناقات ومزامنة الموارد بدقة.',
            'وحدة المشتريات: حساب مخزون الأمان والشراء الاستباقي.',
            'تطبيق منظم بعائد استثماري مثبت على التدفق النقدي.',
          ],
          cta: 'طلب عرض صناعي',
        },
        pactum: {
          badge: 'التقنية القانونية والفحص النافي للجهالة',
          title: 'Nexus Pactum',
          meta: 'تدقيق العقود • تحليل المخاطر • الامتثال المتقدم',
          desc: 'منصة عصبية لمكاتب المحاماة المرموقة وصناديق الاستثمار وإدارات الامتثال. تفحص وتدقق العقود المعقدة في ثوانٍ وتكشف الثغرات والغرامات والمخاطر الخفية.',
          bullets: [
            'فحص نافٍ للجهالة فائق السرعة للصفقات العقارية والاستحواذات الكبرى.',
            'سيادة مطلقة: معالجة البيانات بتشفير كامل وعزل تام.',
            'نماذج تحليلية قابلة للتخصيص وفق قواعد عقود شركتك القابضة.',
          ],
          cta: 'اكتشف Nexus Pactum',
        },
        academia: {
          badge: 'CNAE 85.99-6-03 • التدريب التقني',
          title: 'أكاديمية Nexus والتدريب التنفيذي',
          meta: 'إعداد القادة • التطبيق العملي للذكاء الاصطناعي • تقنية متقدمة',
          desc: 'برامج حضورية ومكثفة لإعداد القيادات والفرق للاستخدام المثمر لأدوات الذكاء الاصطناعي التوليدي وأتمتة سير العمل والحوكمة الرقمية.',
          bullets: [
            'تدريب مؤسسي مع إصدار فواتير رسمية وشهادات معتمدة.',
            'تركيز على رفع الإنتاجية الفوري وتقليل إعادة العمل.',
            'مسارات مخصصة للمديرين والسكرتارية التنفيذية والفنيين.',
          ],
          cta: 'احجز تدريب الشركات',
        },
      },
    },
    diferenciais: {
      eyebrow: 'الأمان التشغيلي',
      title: 'لماذا تُعد Nexus Tecnologia الشريك المثالي لأعمالك؟',
      items: [
        {
          title: 'فوترة رسمية وسجل ضريبي نشط',
          desc: 'تعاقد رسمي مع إصدار فوري للفواتير وعقود خدمات سارية قانونياً وتغطية محاسبية دقيقة.',
          foot: 'CNPJ: 69.042.151/0001-09 • مصلحة الضرائب الفيدرالية',
        },
        {
          title: 'سيادة كاملة للبيانات',
          desc: 'على عكس الأدوات العامة التي تسرب بيانات الشركات، تعمل أنظمتنا على خوادم خاصة (محلية أو سحابية مخصصة) لضمان السرية المطلقة.',
          foot: 'امتثال LGPD وتشفير شامل من طرف إلى طرف',
        },
        {
          title: 'دعم تنفيذي وإنساني مباشر',
          desc: 'متابعة مباشرة من الإدارة التنفيذية لضمان تحقيق عائد مالي ملموس وتأهيل فعّال لفرق العمل.',
          foot: 'دعم تنفيذي واستشاري',
        },
      ],
    },
    sobre: {
      photoBadge: 'الإدارة التنفيذية',
      role: 'الإدارة التجارية والتشغيلية',
      descPre: 'على رأس ',
      descMid: ' والشريكة المؤسسة والمديرة التنفيذية لـ ',
      descPost: '، تقود عمليات التوسع التجاري والعلاقات الاستراتيجية وهيكلة عقود الأعمال وبرامج التدريب المهني في جميع أنحاء البرازيل.',
      tagLocation: 'Mato Leitão • Rio Grande do Sul',
      tagActive: 'شركة نشطة ومسجلة رسمياً',
    },
    footer: {
      descPre: 'المعرض التجاري الرسمي والفوترة وتمثيل الحلول السيادية لمنظومة ',
      channelsTitle: 'قنوات الخدمة الرسمية',
      whatsappSuffix: '(واتساب الإدارة)',
      ecosystemTitle: 'المنظومة والنطاق',
      portalLink: 'البوابة الرسمية لمجموعة Nexus Holding Group',
      officialDomainLabel: 'النطاق الرسمي:',
      legalNote: 'إصدار مباشر للفواتير والعقود وفق القانون البرازيلي.',
      rights: '© 2026 Nexus Tecnologia e Inovação. جميع الحقوق محفوظة.',
      status: 'معيار Nexus Exclusive • نشط في الإنتاج',
    },
  },
};
