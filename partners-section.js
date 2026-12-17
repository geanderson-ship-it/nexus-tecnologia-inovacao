(function () {
  var triggerContainer = document.getElementById('nexus-partners-trigger');
  if (!triggerContainer) return;

  var icons = {
    graduationCap: '<svg viewBox="0 0 24 24" class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/></svg>',
    trees: '<svg viewBox="0 0 24 24" class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0Z"/><path d="M7 16v6"/><path d="M13 19v3"/><path d="M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5"/></svg>',
    trendingUp: '<svg viewBox="0 0 24 24" class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>',
    building2: '<svg viewBox="0 0 24 24" class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/></svg>',
    cpu: '<svg viewBox="0 0 24 24" class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2"/><path d="M15 20v2"/><path d="M2 15h2"/><path d="M2 9h2"/><path d="M20 15h2"/><path d="M20 9h2"/><path d="M9 2v2"/><path d="M9 20v2"/></svg>',
    maximize2: '<svg viewBox="0 0 24 24" class="w-2.5 h-2.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" x2="14" y1="3" y2="10"/><line x1="3" x2="10" y1="21" y2="14"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" class="w-3 h-3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>',
    shieldCheck: '<svg viewBox="0 0 24 24" class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>',
    externalLink: '<svg viewBox="0 0 24 24" class="w-3 h-3 shrink-0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>',
    checkCircle: '<svg viewBox="0 0 24 24" class="w-4 h-4 shrink-0 mt-0.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>',
    arrowRight: '<svg viewBox="0 0 24 24" class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
    arrowLeft: '<svg viewBox="0 0 24 24" class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>',
    handshake: '<svg viewBox="0 0 24 24" class="w-5 h-5 shrink-0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m11 17 2 2a1 1 0 1 0 3-3"/><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4"/><path d="m21 3 1 11h-2"/><path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3"/><path d="M3 4h8"/></svg>',
    x: '<svg viewBox="0 0 24 24" class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>'
  };

  var parceiros = [
    {
      id: 'inside-training',
      name: 'Inside Training',
      tagline: 'Transformação de Capital Humano • Luanda, Angola',
      badge: 'Aliança Internacional',
      badgeColor: 'border-cyan-500/40 text-cyan-300 bg-cyan-500/10',
      accentText: 'text-cyan-300',
      accentBorder: 'border-cyan-400',
      description: 'Empresa angolana dedicada à Transformação de Capital Humano, integrando Formação, Consultoria, Tecnologia, Inteligência Artificial e Desenvolvimento Organizacional.',
      highlightQuote: '“Não vendemos certificados. Geramos desempenho real.”',
      lead: 'Liderada por Edvânio Vunge, a Inside Training é uma empresa angolana dedicada à Transformação de Capital Humano, que integra Formação, Consultoria, Tecnologia, Inteligência Artificial e Desenvolvimento Organizacional para responder aos desafios reais das pessoas e das organizações. Acreditamos que o crescimento sustentável das organizações começa pela capacidade de desenvolver pessoas, fortalecer equipas e transformar conhecimento em resultados.',
      featuresTitle: 'As nossas principais áreas de actuação:',
      features: [
        'Formação: formação profissional, corporativa e executiva.',
        'Consultoria: desenvolvimento organizacional, gestão de pessoas e melhoria do desempenho.',
        'Tecnologia: soluções digitais para optimização de processos e gestão.',
        'Inteligência Artificial: integração e aplicação prática da IA nos contextos profissionais e empresariais.',
        'Desenvolvimento de Capital Humano: liderança, competências, produtividade e transformação organizacional.'
      ],
      closingText: 'Mais do que transmitir conhecimentos, procuramos criar condições para que pessoas e organizações evoluam, inovem e alcem melhores resultados.',
      closingBrand: 'INSIDE TRAINING — Transformação de Capital Humano.',
      contacts: {
        reference: 'Edvânio Vunge',
        referenceHandle: '@Edvânio Vunge',
        referenceLinkedin: 'https://www.linkedin.com/in/evungeconsult/'
      },
      url: 'https://insidetraining.lovable.app/',
      buttonText: 'Acessar Inside Training Oficial',
      icon: icons.graduationCap,
      logo: '/partners/inside-training-brand.jpg',
      logoBg: 'bg-white',
      photo: '/partners/edvanio-vunge.jpg',
      gradient: 'from-cyan-600/20 via-amber-500/10 to-transparent'
    },
    {
      id: 'brasil-carbono',
      name: 'Brasil Carbono Florestal',
      tagline: 'CPR Verde, Inventários de GEE & Créditos de Carbono • 17 Estados',
      badge: 'Ativos Ambientais',
      badgeColor: 'border-emerald-500/40 text-emerald-400 bg-emerald-500/10',
      accentText: 'text-emerald-300',
      accentBorder: 'border-emerald-400',
      description: 'Especializada na emissão e comercialização de CPR Verde e na realização certificada nacionalmente de inventários de estoque de carbono e emissões de GEE.',
      highlightQuote: '“A CPR Verde é o elo entre produtividade, responsabilidade ambiental e novas oportunidades de receita.”',
      lead: 'Liderada pelo CEO Maicon Cenci e presente em 17 estados do Brasil, a Brasil Carbono atua na emissão e comercialização de CPR Verde (Decreto nº 10.828/2021, registrada na B3) e inventários certificados de carbono e GEE (GHG Protocol), conectando produtores rurais e empresas para compensar emissões com transparência do começo ao fim.',
      featuresTitle: 'Serviços & Soluções Ambientais:',
      features: [
        'Projetos e Comercialização de CPR Verde com registro na B3 (consulta ISIN)',
        'Inventário de Emissões de GEE (GHG Protocol) e Estoque de Carbono Florestal',
        'Projetos de Crédito de Carbono (MDL, VCS, SOCIALCARBON® e Gold Standard)',
        'Selo Brasil Carbono, Descarbonização e Compensação alinhada a 5 ODS (1, 2, 6, 13 e 15)'
      ],
      closingText: 'Missão: conscientizar sobre a importância da preservação ambiental e remunerar quem realiza esse serviço ambiental — incluindo pequenos produtores rurais — transformando sustentabilidade em vantagem real.',
      closingBrand: 'ESG NA PRÁTICA — Transforme sustentabilidade em vantagem real.',
      contacts: {
        reference: 'Maicon Cenci',
        referenceHandle: '@Maicon Cenci',
        referenceLinkedin: 'https://www.linkedin.com/in/maicon-cenci-6667a1443/'
      },
      url: 'https://brcarbono.com.br/',
      buttonText: 'Acessar Brasil Carbono Oficial',
      icon: icons.trees,
      logo: '/partners/brasil-carbono-logo.png',
      logoBg: 'bg-white',
      photo: '/partners/maicon-cenci.jpg',
      gradient: 'from-emerald-600/20 via-amber-500/10 to-transparent'
    },
    {
      id: 'optimizar',
      name: 'OPTIMIZAR',
      tagline: 'Executivo C-Level Carlos Reimer • Desde 2010',
      badge: 'Eficiência Empresarial',
      badgeColor: 'border-amber-500/40 text-amber-400 bg-amber-500/10',
      accentText: 'text-amber-300',
      accentBorder: 'border-amber-400',
      description: '“Sua empresa pode valer mais, gerar mais resultados e depender menos de você. Recompre seu tempo! De sócio, para sócios! (empresários, investidores, executivos)”',
      highlightQuote: '💵 “Sua empresa pode valer mais, gerar mais resultados e depender menos de você. Recompre seu tempo! De sócio, para sócios! (empresários, investidores, executivos)”',
      lead: 'Liderada por Carlos Reimer, a OPTIMIZAR existe para tornar isso realidade! Executivos que já operaram o que hoje aconselham — combinamos experiência de C-Level com método, dados e tecnologia para resultados mensuráveis no caixa e na operação. Com mais de 30 anos de experiência profissional e atuando desde 2010, apoiamos a transformação de operações complexas em estruturas sólidas.',
      featuresTitle: '🚀 Nossos Produtos (testados e validados):',
      features: [
        '1) OPTIMIZAR DISCOVERY',
        '2) OPTIMIZAR ACCELERATION',
        '3) OPTIMIZAR PARTNERSHIP'
      ],
      methodologyTitle: 'Nossa Metodologia — Simples e Direta - OPTIMIZAR D4:',
      methodologySteps: ['Diagnosticar', 'Desafiar', 'Direcionar', 'Desdobrar'],
      motto: '🔥 CHAMA! Só Depende de NÓS!',
      founderBio: 'Carlos Reimer (Sócio fundador • Executivo C-Level e conselheiro): conduziu P&L em operações portuárias e logísticas, geriu estoques acima de USD 250 milhões e liderou estruturações greenfield industriais e logísticas.',
      principles: [
        'Foco em resultado financeiro verificável, não em relatórios de diagnóstico.',
        'Governança com ritos semanais, responsáveis nomeados e painel de indicadores.',
        'Transferência de capacidade: a equipe interna assume a operação ao final.',
        'Uso de IA e automação onde houver ganho de previsibilidade e velocidade.'
      ],
      serviceFronts: [
        '⚙️ Transformação operacional: redesenho de processos, layout e capacidade para ganho de produtividade acima de 30%.',
        '🧭 Governança e previsibilidade: estrutura de decisão, rituais de gestão e indicadores que antecipam desvios de caixa.',
        '🤖 IA e automação: modelos de previsão de demanda, automação de rotinas financeiras e painéis em tempo real.',
        '📊 Gestão de P&L: assunção de responsabilidade por resultado em operações portuárias e logísticas.',
        '🏛️ Conselho consultivo: participação em comitês e conselhos para decisões estratégicas de longo prazo.',
        '🏗️ Estruturação greenfield: planejamento e implantação de novas plantas industriais e centros logísticos.'
      ],
      contacts: {
        reference: 'Carlos Reimer',
        referenceHandle: '@Carlos Reimer',
        referenceLinkedin: 'https://www.linkedin.com/in/carlosreimer/',
        instagram: 'https://www.instagram.com/carlos__reimer/',
        instagramHandle: '@carlos__reimer'
      },
      url: 'https://jairoanalytics-maker.github.io/OPTIMIZAR/',
      buttonText: 'Acessar OPTIMIZAR Oficial',
      icon: icons.trendingUp,
      logo: '/partners/optimizar-logo.jpg',
      logoBg: 'bg-[#070d19]',
      photo: '/partners/carlos-reimer.jpg',
      gradient: 'from-amber-600/25 via-yellow-500/10 to-transparent'
    },
    {
      id: 'moove-business',
      name: 'Moove Business',
      tagline: 'Referência Executiva: Diana Capela • Portugal & Europa',
      badge: 'Aliança Brasil–Europa',
      badgeColor: 'border-violet-500/40 text-violet-300 bg-violet-500/10',
      accentText: 'text-violet-300',
      accentBorder: 'border-violet-400',
      description: 'Aliança estratégica internacional liderada por Diana Capela, conectando inovação, inteligência artificial soberana e expansão de negócios entre Brasil, Portugal e Europa.',
      highlightQuote: '“Conectando oportunidades, inteligência de negócios e expansão internacional entre Brasil e Europa.”',
      lead: 'Sob a referência executiva de Diana Capela em Portugal e na Europa, a Moove Business é parceira estratégica do ecossistema Nexus Holding Group & Nexus Tecnologia em regime de reciprocidade total. Atuamos em conjunto na abertura de mercados, conexão de contas corporativas, hotelaria de alto padrão, investimentos e soluções GovTech, levando tecnologia soberana brasileira ao ecossistema europeu.',
      featuresTitle: 'Frentes da Aliança Estratégica:',
      features: [
        'Aliança Bilateral Brasil–Europa: expansão estruturada em Portugal e mercado europeu.',
        'Hospitalidade, Luxo & Corporativo: acesso direto a decisores, redes hoteleiras e grupos empresariais.',
        'GovTech & Inteligência Soberana: apresentação institucional das soluções Nexus na Europa.',
        'Desenvolvimento de Negócios & Advisory: conexão estratégica de oportunidades em reciprocidade total.'
      ],
      closingText: 'Com a liderança e articulação de Diana Capela, a Moove Business fortalece a presença internacional da Nexus na Europa e amplia o intercâmbio de negócios de alto impacto entre os dois continentes.',
      closingBrand: 'MOOVE BUSINESS — Referência Executiva: Diana Capela (Brasil & Europa).',
      contacts: {
        reference: 'Diana Capela',
        referenceHandle: '@Diana Capela',
        referenceLinkedin: 'https://www.linkedin.com/in/diana-capela-8931087b/'
      },
      url: 'https://moovebusiness.com/',
      buttonText: 'Acessar Moove Business Oficial',
      icon: icons.building2,
      logo: '/partners/moove-business-logo.png',
      logoBg: 'bg-white',
      photo: '/partners/diana-capela.jpg',
      gradient: 'from-violet-600/20 via-amber-500/10 to-transparent'
    },
    {
      id: 'banevs',
      name: 'BANEVS',
      tagline: 'Software House & Soluções Digitais • Ref.: Bruno Ramos',
      badge: 'Tecnologia & SaaS',
      badgeColor: 'border-fuchsia-500/40 text-fuchsia-300 bg-fuchsia-500/10',
      accentText: 'text-fuchsia-300',
      accentBorder: 'border-fuchsia-400',
      description: 'Software house especializada no desenvolvimento de sistemas sob medida, plataformas SaaS e soluções digitais de alto impacto para educação, advocacia e varejo.',
      highlightQuote: '“Tecnologia prática e desenvolvimento sob medida para transformar setores reais.”',
      lead: 'Com articulação de Bruno Ramos, engenharia ágil e atuação multissetorial, a BANEVS é parceira comercial do ecossistema Nexus Holding Group & Nexus Tecnologia no Brasil, conectando empresas dos setores de educação, advocacia e e-commerce às soluções da Nexus, além de impulsionar projetos de impacto social voltados à prevenção ao bullying escolar.',
      featuresTitle: 'Áreas de Atuação & Soluções:',
      features: [
        'Desenvolvimento de Sistemas, Plataformas Web e Aplicativos SaaS sob medida.',
        'Atuação multissetorial: Educação, Advocacia e Varejo / E-commerce, sem limitação de nicho.',
        'Projetos de impacto social, com foco na prevenção ao bullying escolar.',
        'Integração comercial com o ecossistema de soluções e automação da Nexus.'
      ],
      closingText: 'A parceria entre BANEVS e Nexus amplia a entrega tecnológica dos dois lados, conectando empresas de mercados digitais de crescimento rápido às soluções de ambas.',
      closingBrand: 'BANEVS — Software House & Inovação Digital.',
      contacts: {
        reference: 'Bruno Ramos',
        referenceHandle: '@Bruno Ramos',
        referenceLinkedin: 'https://www.linkedin.com/in/brun0-ramos/'
      },
      url: 'https://banevs.com.br/',
      buttonText: 'Acessar BANEVS Oficial',
      icon: icons.cpu,
      logo: '/partners/banevs-logo.png',
      logoBg: 'bg-[#141414]',
      photo: '/partners/bruno-ramos.jpg',
      gradient: 'from-fuchsia-600/20 via-amber-500/10 to-transparent'
    }
  ];

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderFirstMention(text, contacts, accentClass) {
    var ref = contacts.reference;
    var idx = text.indexOf(ref);
    if (idx === -1) return escapeHtml(text);
    var before = escapeHtml(text.slice(0, idx));
    var after = escapeHtml(text.slice(idx + ref.length));
    return (
      before +
      '<span class="font-semibold text-white">' + escapeHtml(ref) + '</span> ' +
      '(<a href="' + contacts.referenceLinkedin + '" target="_blank" rel="noopener noreferrer" class="' + accentClass + ' hover:underline font-semibold">' +
      escapeHtml(contacts.referenceHandle) +
      '</a>)' +
      after
    );
  }

  // Card único centralizado logo abaixo das bandeiras
  triggerContainer.innerHTML =
    '<section aria-label="Conheça Nossos Parceiros" class="w-full bg-black pb-6 relative z-20">' +
      '<div class="max-w-7xl mx-auto px-4 sm:px-6 flex justify-center">' +
        '<button type="button" data-open-partners-gallery="1" class="group w-full max-w-2xl relative rounded-2xl border border-amber-400/50 bg-gradient-to-br from-amber-500/15 via-black/95 to-amber-950/35 backdrop-blur-xl px-6 py-5 shadow-[0_0_40px_rgba(245,158,11,0.18)] hover:border-amber-300 hover:shadow-[0_0_55px_rgba(245,158,11,0.3)] transition-all duration-300 cursor-pointer text-center overflow-hidden">' +
          '<div class="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(251,191,36,0.16)_0%,transparent_70%)] pointer-events-none"></div>' +
          '<div class="relative z-10 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">' +
            '<span class="p-2.5 rounded-xl bg-amber-500/15 border border-amber-400/45 text-amber-300 group-hover:scale-110 transition-transform">' +
              icons.handshake +
            '</span>' +
            '<span class="text-xl sm:text-2xl font-extrabold tracking-tight text-white group-hover:text-amber-200 transition-colors">' +
              'Conheça Nossos <span class="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-200">Parceiros</span>' +
            '</span>' +
            '<span class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-500 text-black font-black text-[11px] uppercase tracking-wider group-hover:brightness-110 transition-all shrink-0">' +
              '<span>Abrir</span>' + icons.arrowRight +
            '</span>' +
          '</div>' +
        '</button>' +
      '</div>' +
    '</section>';

  // Modal único no body (z-[70])
  var modalEl = document.createElement('div');
  modalEl.id = 'nexus-partners-modal';
  modalEl.setAttribute('role', 'dialog');
  modalEl.setAttribute('aria-modal', 'true');
  modalEl.setAttribute('aria-label', 'Nossos Parceiros');
  modalEl.className = 'hidden fixed inset-0 z-[70] flex items-center justify-center bg-black/85 backdrop-blur-md p-4 overflow-y-auto';
  modalEl.innerHTML =
    '<div id="nexus-partners-modal-card" class="relative w-full max-w-6xl rounded-3xl border border-amber-500/35 bg-[#09090b] p-5 sm:p-8 shadow-[0_0_80px_rgba(245,158,11,0.25)] max-h-[88vh] overflow-y-auto">' +
      '<div id="nexus-partners-modal-header" class="sticky top-0 z-20 flex items-center justify-between gap-3 pb-4 mb-5 border-b border-amber-500/20 bg-[#09090b]/95 backdrop-blur-md">' +
        '<div id="nexus-partners-modal-nav"></div>' +
        '<button type="button" data-partners-modal-close="1" class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-amber-500/20 hover:bg-amber-500/35 border border-amber-400/45 text-amber-100 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer" aria-label="Fechar parceiros">' +
          icons.x + '<span>Fechar</span>' +
        '</button>' +
      '</div>' +
      '<div id="nexus-partners-modal-body"></div>' +
    '</div>';
  document.body.appendChild(modalEl);

  var modalCard = document.getElementById('nexus-partners-modal-card');
  var modalNav = document.getElementById('nexus-partners-modal-nav');
  var modalBody = document.getElementById('nexus-partners-modal-body');

  function closeModal() {
    modalEl.classList.add('hidden');
  }

  function renderGalleryView() {
    modalNav.innerHTML =
      '<span class="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-amber-300">Ecossistema Nexus Tecnologia &amp; Inovação • 5 Parceiros</span>';

    var cardsHtml = parceiros.map(function (p) {
      return (
        '<div class="relative group rounded-2xl border border-amber-500/25 bg-zinc-950/90 p-5 flex flex-col justify-between shadow-lg hover:border-amber-400/60 transition-all duration-300 overflow-hidden">' +
          '<div class="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b ' + p.gradient + ' pointer-events-none opacity-65 group-hover:opacity-100 transition-opacity"></div>' +
          '<div class="relative z-10 space-y-4">' +
            '<div class="flex items-start justify-between gap-2 md:min-h-[60px]">' +
              '<div class="flex items-start gap-2.5">' +
                '<div class="p-2 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 shrink-0">' + p.icon + '</div>' +
                '<div>' +
                  '<h3 class="text-base font-bold text-white leading-tight">' + escapeHtml(p.name) + '</h3>' +
                  '<p class="text-[11px] text-zinc-400 mt-0.5 leading-snug">' + escapeHtml(p.tagline) + '</p>' +
                '</div>' +
              '</div>' +
              '<span class="text-[9px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-full border shrink-0 ' + p.badgeColor + '">' + escapeHtml(p.badge) + '</span>' +
            '</div>' +
            '<div class="grid grid-cols-2 gap-3 items-stretch">' +
              '<button type="button" data-open-partner-detail="' + p.id + '" class="group/logo relative rounded-xl border border-amber-500/25 ' + p.logoBg + ' p-2.5 flex flex-col items-center justify-center min-h-[120px] overflow-hidden hover:border-amber-400 hover:scale-[1.02] transition-all cursor-pointer shadow-inner">' +
                '<div class="relative w-full h-16 flex items-center justify-center">' +
                  '<img src="' + p.logo + '" alt="' + escapeHtml(p.name) + '" class="max-h-16 max-w-full object-contain" />' +
                '</div>' +
                '<span class="mt-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-black/85 text-[9px] font-bold uppercase tracking-wider text-amber-200 border border-amber-400/45 group-hover/logo:bg-amber-400 group-hover/logo:text-black transition-colors">' +
                  icons.maximize2 + '<span>Ver Descritivo</span>' +
                '</span>' +
              '</button>' +
              '<a href="' + p.contacts.referenceLinkedin + '" target="_blank" rel="noopener noreferrer" class="group/person relative rounded-xl border border-amber-500/25 bg-black/75 p-2.5 flex flex-col items-center justify-center min-h-[120px] hover:border-amber-400/70 hover:bg-amber-950/25 hover:scale-[1.02] transition-all cursor-pointer text-center">' +
                '<div class="relative w-16 h-16 rounded-full overflow-hidden border-2 border-amber-400/40 group-hover/person:border-amber-300 transition-colors shadow-lg">' +
                  '<img src="' + p.photo + '" alt="' + escapeHtml(p.contacts.reference) + '" class="w-full h-full object-cover" />' +
                '</div>' +
                '<span class="mt-1.5 text-xs font-bold text-white leading-tight group-hover/person:text-amber-300 transition-colors">' + escapeHtml(p.contacts.reference) + '</span>' +
                '<span class="inline-flex items-center gap-1 text-[10px] font-semibold text-amber-300 mt-0.5">' +
                  icons.linkedin + '<span>' + escapeHtml(p.contacts.referenceHandle) + '</span>' +
                '</span>' +
              '</a>' +
            '</div>' +
            '<p class="text-xs text-zinc-300 leading-relaxed line-clamp-3">' + escapeHtml(p.description) + '</p>' +
          '</div>' +
          '<div class="relative z-10 mt-4 pt-3 border-t border-amber-500/20 flex items-center justify-between gap-2">' +
            '<button type="button" data-open-partner-detail="' + p.id + '" class="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-300 hover:text-white transition-colors cursor-pointer">' +
              icons.shieldCheck + '<span>Abrir Detalhes</span>' +
            '</button>' +
            '<a href="' + p.url + '" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-amber-400/45 bg-amber-500/15 hover:bg-amber-500/25 text-amber-200 hover:text-white text-[11px] font-bold uppercase tracking-wide transition-all">' +
              '<span>Site Oficial</span>' + icons.externalLink +
            '</a>' +
          '</div>' +
        '</div>'
      );
    }).join('');

    modalBody.innerHTML =
      '<div class="space-y-6">' +
        '<div class="text-center space-y-2">' +
          '<h2 class="text-2xl sm:text-3xl font-extrabold text-white">Nossos <span class="text-amber-300">Parceiros Estratégicos</span></h2>' +
          '<p class="text-xs sm:text-sm text-amber-100/80">Clique na empresa para ver o descritivo completo ou na liderança para acessar o LinkedIn oficial.</p>' +
        '</div>' +
        '<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">' + cardsHtml + '</div>' +
        '<div class="rounded-2xl border border-amber-500/35 bg-gradient-to-r from-amber-950/25 via-black/90 to-zinc-950/80 p-6 text-center space-y-2">' +
          '<h3 class="text-sm sm:text-base font-extrabold uppercase tracking-[0.15em] text-amber-300">Critérios de Homologação • Nexus Tecnologia &amp; Inovação</h3>' +
          '<p class="text-xs sm:text-sm text-zinc-300 max-w-3xl mx-auto">O ecossistema oficial da Nexus Tecnologia e Inovação, braço operacional da Nexus Holding Group, é rigorosamente restrito a parceiros, plataformas e lideranças que atendem aos mais altos padrões de segurança da informação, conformidade legal, soberania de dados e impacto real comprovado.</p>' +
        '</div>' +
      '</div>';

    modalEl.classList.remove('hidden');
    modalCard.scrollTop = 0;
  }

  function renderDetailView(partnerId) {
    var p = parceiros.find(function (item) { return item.id === partnerId; });
    if (!p) return;

    modalNav.innerHTML =
      '<button type="button" data-open-partners-gallery="1" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-amber-500/25 border border-amber-400/35 text-amber-200 hover:text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer">' +
        icons.arrowLeft + '<span>Todos os Parceiros</span>' +
      '</button>';

    var extrasHtml = '';
    if (p.methodologySteps && p.methodologySteps.length) {
      extrasHtml +=
        '<div class="space-y-3 pt-3 border-t border-amber-500/20 text-xs text-zinc-300">' +
          '<span class="text-[11px] font-bold uppercase tracking-wider text-zinc-400 block">📚 ' + escapeHtml(p.methodologyTitle) + '</span>' +
          '<div class="flex flex-wrap gap-2">' +
            p.methodologySteps.map(function (step) {
              return '<span class="px-3 py-1 rounded-full bg-amber-500/10 border border-amber-400/30 text-amber-200 font-semibold">' + escapeHtml(step) + '</span>';
            }).join('') +
          '</div>' +
          (p.founderBio ? '<p>' + escapeHtml(p.founderBio) + '</p>' : '') +
          (p.principles ? '<div class="space-y-1.5 pt-2">' + p.principles.map(function (pr) {
            return '<div class="flex items-start gap-2"><span class="text-amber-400">' + icons.checkCircle + '</span><span>' + escapeHtml(pr) + '</span></div>';
          }).join('') + '</div>' : '') +
          (p.serviceFronts ? '<div class="space-y-1 pt-2">' + p.serviceFronts.map(function (sf) {
            return '<p class="text-zinc-300">' + escapeHtml(sf) + '</p>';
          }).join('') + '</div>' : '') +
        '</div>';
    }

    var closingHtml = '';
    if (p.closingText) {
      closingHtml =
        '<div class="pt-3 border-t border-amber-500/20 space-y-2 text-xs text-zinc-300">' +
          '<p>' + escapeHtml(p.closingText) + '</p>' +
          (p.closingBrand ? '<p class="font-bold ' + p.accentText + '">' + escapeHtml(p.closingBrand) + '</p>' : '') +
        '</div>';
    }

    var igHtml = '';
    if (p.contacts.instagram) {
      igHtml =
        '<a href="' + p.contacts.instagram + '" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-pink-500/40 bg-pink-500/10 hover:bg-pink-500/20 text-pink-300 text-xs font-semibold transition-colors">' +
          '<span>Instagram ' + escapeHtml(p.contacts.instagramHandle) + '</span>' + icons.externalLink +
        '</a>';
    }

    modalBody.innerHTML =
      '<div class="space-y-6">' +
        '<div class="flex flex-col sm:flex-row sm:items-center gap-4">' +
          '<div class="relative w-28 h-20 rounded-xl border border-amber-500/30 ' + p.logoBg + ' p-2 shrink-0 flex items-center justify-center">' +
            '<img src="' + p.logo + '" alt="' + escapeHtml(p.name) + '" class="max-h-16 max-w-full object-contain" />' +
          '</div>' +
          '<div>' +
            '<span class="inline-block text-[10px] uppercase tracking-wider font-bold px-2.5 py-0.5 rounded-full border mb-1.5 ' + p.badgeColor + '">' + escapeHtml(p.badge) + '</span>' +
            '<h3 class="text-2xl md:text-3xl font-extrabold text-white">' + escapeHtml(p.name) + '</h3>' +
            '<p class="text-xs text-zinc-400">' + escapeHtml(p.tagline) + '</p>' +
          '</div>' +
        '</div>' +
        '<blockquote class="text-base md:text-lg font-extrabold leading-snug border-l-2 pl-3 ' + p.accentText + ' ' + p.accentBorder + '">' + escapeHtml(p.highlightQuote) + '</blockquote>' +
        '<p class="text-sm text-zinc-200 leading-relaxed">' + renderFirstMention(p.lead, p.contacts, p.accentText) + '</p>' +
        '<div class="space-y-2 pt-3 border-t border-amber-500/20">' +
          '<span class="text-[11px] font-bold uppercase tracking-wider text-zinc-400 block">' + escapeHtml(p.featuresTitle) + '</span>' +
          p.features.map(function (f) {
            return '<div class="flex items-start gap-2 text-xs text-zinc-300"><span class="' + p.accentText + '">' + icons.checkCircle + '</span><span>' + escapeHtml(f) + '</span></div>';
          }).join('') +
        '</div>' +
        extrasHtml +
        closingHtml +
        '<div class="pt-4 border-t border-amber-500/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">' +
          '<div class="flex flex-wrap items-center gap-4">' +
            '<a href="' + p.contacts.referenceLinkedin + '" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2.5 group/modal-person">' +
              '<div class="relative w-11 h-11 rounded-full overflow-hidden border border-amber-400/40 group-hover/modal-person:border-amber-300">' +
                '<img src="' + p.photo + '" alt="' + escapeHtml(p.contacts.reference) + '" class="w-full h-full object-cover" />' +
              '</div>' +
              '<div class="text-xs">' +
                '<p class="font-bold text-white group-hover/modal-person:text-amber-300">' + escapeHtml(p.contacts.reference) + '</p>' +
                '<p class="text-[11px] font-semibold ' + p.accentText + '">' + escapeHtml(p.contacts.referenceHandle) + ' · LinkedIn</p>' +
              '</div>' +
            '</a>' +
            igHtml +
          '</div>' +
          '<div class="flex flex-wrap items-center gap-3">' +
            '<a href="' + p.url + '" target="_blank" rel="noopener noreferrer" class="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-amber-400/60 bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 hover:text-white text-xs font-bold uppercase tracking-wider transition-all">' +
              '<span>' + escapeHtml(p.buttonText) + '</span>' + icons.externalLink +
            '</a>' +
            '<button type="button" data-partners-modal-close="1" class="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border border-amber-500/30 bg-white/5 hover:bg-white/15 text-zinc-200 hover:text-white text-xs font-bold uppercase tracking-wider transition-all cursor-pointer">' +
              icons.x + '<span>Fechar</span>' +
            '</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    modalEl.classList.remove('hidden');
    modalCard.scrollTop = 0;
  }

  document.addEventListener('click', function (e) {
    if (e.target.closest('[data-partners-modal-close]')) {
      closeModal();
      return;
    }
    var galleryBtn = e.target.closest('[data-open-partners-gallery]');
    if (galleryBtn) {
      renderGalleryView();
      return;
    }
    var detailBtn = e.target.closest('[data-open-partner-detail]');
    if (detailBtn) {
      renderDetailView(detailBtn.getAttribute('data-open-partner-detail'));
    }
  });

  modalEl.addEventListener('click', function (e) {
    if (e.target === modalEl) closeModal();
  });

  window.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeModal();
  });
})();
