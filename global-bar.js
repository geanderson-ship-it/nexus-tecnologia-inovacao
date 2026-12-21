(function () {
  var container = document.getElementById('nexus-global-bar');
  if (!container) return;

  var presencaGlobal = [
    { visual: 'br', label: 'Brasil' },
    { visual: 'rs', label: 'Rio Grande do Sul' },
    { visual: 'sc', label: 'Santa Catarina' },
    { visual: 'pr', label: 'Paraná' },
    { visual: 'sp', label: 'São Paulo' },
    { visual: 'rj', label: 'Rio de Janeiro' },
    { visual: 'es_br', label: 'Espírito Santo' },
    { visual: 'ba', label: 'Bahia' },
    { visual: 'se', label: 'Sergipe' },
    { visual: 'al', label: 'Alagoas' },
    { visual: 'pe_br', label: 'Pernambuco' },
    { visual: 'fn', label: 'Fernando de Noronha' },
    { visual: 'pb', label: 'Paraíba' },
    { visual: 'rn', label: 'Rio Grande do Norte' },
    { visual: 'mg', label: 'Minas Gerais' },
    { visual: 'go', label: 'Goiás' },
    { visual: 'mt', label: 'Mato Grosso' },
    { visual: 'ms', label: 'Mato Grosso do Sul' },
    { visual: 'uy', label: 'Uruguai' },
    { visual: 'ar', label: 'Argentina' },
    { visual: 'py', label: 'Paraguai' },
    { visual: 'cl', label: 'Chile' },
    { visual: 'bo', label: 'Bolívia' },
    { visual: 'pe', label: 'Peru' },
    { visual: 'co', label: 'Colômbia' },
    { visual: 'sr', label: 'Suriname' },
    { visual: 'cr', label: 'Costa Rica' },
    { visual: 'mx', label: 'México' },
    { visual: 'us', label: 'Estados Unidos' },
    { visual: 'bs', label: 'Bahamas' },
    { visual: 'pt', label: 'Portugal' },
    { visual: 'es', label: 'Espanha' },
    { visual: 'fr', label: 'França' },
    { visual: 'it', label: 'Itália' },
    { visual: 'gb', label: 'Reino Unido' },
    { visual: 'ch', label: 'Suíça' },
    { visual: 'at', label: 'Áustria' },
    { visual: 'ae', label: 'Emirados Árabes' },
    { visual: 'sa', label: 'Arábia Saudita' },
    { visual: 'qa', label: 'Catar' },
    { visual: 'jp', label: 'Japão' },
    { visual: 'id', label: 'Indonésia' },
    { visual: 'mv', label: 'Maldivas' },
    { visual: 'sg', label: 'Singapura' },
    { visual: 'ao', label: 'Angola' },
    { visual: 'au', label: 'Austrália' },
    { visual: 'global', label: 'Atuação Internacional' },
    { visual: 'shield', label: 'Arquitetura Soberana' },
    { visual: 'lang', label: '50+ Idiomas Nativos' }
  ];

  var flagCls = 'w-6 h-4 rounded-[3px] overflow-hidden border border-amber-400/30 shrink-0 shadow-sm';

  function getBadgeSvg(visual) {
    switch (visual) {
      case 'br':
        return '<svg viewBox="0 0 27 18" class="' + flagCls + '" aria-label="Bandeira do Brasil"><rect width="27" height="18" fill="#009B3A"/><polygon points="13.5,2 24.5,9 13.5,16 2.5,9" fill="#FEDF00"/><circle cx="13.5" cy="9" r="3.6" fill="#002776"/><path d="M10.1 8.6c2.1-.6 4.6-.2 6.7.9" fill="none" stroke="#FFFFFF" stroke-width="0.8" stroke-linecap="round"/></svg>';
      case 'rs':
        return '<svg viewBox="0 0 27 18" class="' + flagCls + '" aria-label="Bandeira do Rio Grande do Sul"><polygon points="0,0 27,0 0,18" fill="#009B3A"/><polygon points="27,0 27,18 0,18" fill="#FEDF00"/><polygon points="18,0 27,0 9,18 0,18" fill="#D52B1E"/><ellipse cx="13.5" cy="9" rx="2.4" ry="3.1" fill="#FFFFFF" stroke="#006600" stroke-width="0.4"/></svg>';
      case 'sc':
        return '<svg viewBox="0 0 27 18" class="' + flagCls + '" aria-label="Bandeira de Santa Catarina"><rect width="27" height="6" fill="#D52B1E"/><rect y="6" width="27" height="6" fill="#FFFFFF"/><rect y="12" width="27" height="6" fill="#D52B1E"/><polygon points="13.5,4.2 19.5,9 13.5,13.8 7.5,9" fill="#009B3A"/><circle cx="13.5" cy="9" r="1.5" fill="#FEDF00"/></svg>';
      case 'pr':
        return '<svg viewBox="0 0 27 18" class="' + flagCls + '" aria-label="Bandeira do Paraná"><rect width="27" height="18" fill="#009B3A"/><polygon points="0,0 7,0 27,14 27,18 20,18 0,4" fill="#FFFFFF"/><circle cx="13.5" cy="9" r="3.4" fill="#002776"/><path d="M10.8 8.8c1.7-.5 3.6-.2 5.4.7" fill="none" stroke="#FFFFFF" stroke-width="0.7" stroke-linecap="round"/></svg>';
      case 'sp':
        return '<svg viewBox="0 0 27 18" class="' + flagCls + '" aria-label="Bandeira de São Paulo"><rect width="27" height="18" fill="#FFFFFF"/><rect y="0" width="27" height="2" fill="#111111"/><rect y="4" width="27" height="2" fill="#111111"/><rect y="8" width="27" height="2" fill="#111111"/><rect y="12" width="27" height="2" fill="#111111"/><rect y="16" width="27" height="2" fill="#111111"/><rect width="11" height="8" fill="#D52B1E"/><circle cx="5.5" cy="4" r="2.4" fill="#FFFFFF"/><circle cx="5.5" cy="4" r="1.4" fill="#002776"/></svg>';
      case 'rj':
        return '<svg viewBox="0 0 27 18" class="' + flagCls + '" aria-label="Bandeira do Rio de Janeiro"><rect x="0" y="0" width="13.5" height="9" fill="#FFFFFF"/><rect x="13.5" y="0" width="13.5" height="9" fill="#74ACDF"/><rect x="0" y="9" width="13.5" height="9" fill="#74ACDF"/><rect x="13.5" y="9" width="13.5" height="9" fill="#FFFFFF"/><circle cx="13.5" cy="9" r="2.5" fill="#FEDF00" stroke="#002776" stroke-width="0.7"/></svg>';
      case 'ba':
        return '<svg viewBox="0 0 27 18" class="' + flagCls + '" aria-label="Bandeira da Bahia"><rect y="0" width="27" height="4.5" fill="#FFFFFF"/><rect y="4.5" width="27" height="4.5" fill="#D52B1E"/><rect y="9" width="27" height="4.5" fill="#FFFFFF"/><rect y="13.5" width="27" height="4.5" fill="#D52B1E"/><rect width="10.5" height="9" fill="#002776"/><polygon points="5.25,1.8 8.5,7.2 2,7.2" fill="#FFFFFF"/></svg>';
      case 'es_br':
        return '<svg viewBox="0 0 27 18" class="' + flagCls + '" aria-label="Bandeira do Espírito Santo"><rect width="27" height="6" fill="#5BC2E7"/><rect y="6" width="27" height="6" fill="#FFFFFF"/><rect y="12" width="27" height="6" fill="#F49AC1"/><rect x="8.5" y="8.2" width="10" height="1.6" rx="0.8" fill="#003399"/></svg>';
      case 'se':
        return '<svg viewBox="0 0 27 18" class="' + flagCls + '" aria-label="Bandeira de Sergipe"><rect y="0" width="27" height="4.5" fill="#009B3A"/><rect y="4.5" width="27" height="4.5" fill="#FEDF00"/><rect y="9" width="27" height="4.5" fill="#009B3A"/><rect y="13.5" width="27" height="4.5" fill="#FEDF00"/><rect width="11" height="9" fill="#002776"/><circle cx="3" cy="2.6" r="0.8" fill="#FFFFFF"/><circle cx="8" cy="2.6" r="0.8" fill="#FFFFFF"/><circle cx="5.5" cy="4.5" r="0.9" fill="#FFFFFF"/><circle cx="3" cy="6.4" r="0.8" fill="#FFFFFF"/><circle cx="8" cy="6.4" r="0.8" fill="#FFFFFF"/></svg>';
      case 'al':
        return '<svg viewBox="0 0 27 18" class="' + flagCls + '" aria-label="Bandeira de Alagoas"><rect width="9" height="18" fill="#D52B1E"/><rect x="9" width="9" height="18" fill="#FFFFFF"/><rect x="18" width="9" height="18" fill="#0038A8"/><circle cx="13.5" cy="9" r="2.3" fill="#FCD116" stroke="#006847" stroke-width="0.6"/></svg>';
      case 'pe_br':
        return '<svg viewBox="0 0 27 18" class="' + flagCls + '" aria-label="Bandeira de Pernambuco"><rect width="27" height="12.5" fill="#0052A5"/><rect y="12.5" width="27" height="5.5" fill="#FFFFFF"/><path d="M5 12.5a8.5 8.5 0 0 1 17 0" fill="none" stroke="#E11D48" stroke-width="1.6"/><path d="M6.6 12.5a6.9 6.9 0 0 1 13.8 0" fill="none" stroke="#FACC15" stroke-width="1.4"/><path d="M8.2 12.5a5.3 5.3 0 0 1 10.6 0" fill="none" stroke="#16A34A" stroke-width="1.2"/><circle cx="13.5" cy="3.2" r="1.1" fill="#FACC15"/><circle cx="13.5" cy="10.2" r="1.2" fill="#FACC15"/><path d="M13.5 13.6v3.2M12.1 15.1h2.8" stroke="#D52B1E" stroke-width="1" stroke-linecap="round"/></svg>';
      case 'fn':
        return '<svg viewBox="0 0 27 18" class="' + flagCls + '" aria-label="Bandeira de Fernando de Noronha"><rect width="27" height="10" fill="#0284C7"/><rect y="10" width="27" height="4" fill="#FEDF00"/><rect y="14" width="27" height="4" fill="#009B3A"/><polygon points="9,10 13.5,4.2 18,10" fill="#FFFFFF"/><circle cx="6" cy="4.2" r="1.4" fill="#FEDF00"/></svg>';
      case 'pb':
        return '<svg viewBox="0 0 27 18" class="' + flagCls + '" aria-label="Bandeira da Paraíba"><rect width="9" height="18" fill="#111111"/><rect x="9" width="18" height="18" fill="#D52B1E"/><rect x="12" y="8" width="12" height="2" rx="0.8" fill="#FFFFFF"/></svg>';
      case 'rn':
        return '<svg viewBox="0 0 27 18" class="' + flagCls + '" aria-label="Bandeira do Rio Grande do Norte"><rect width="27" height="9" fill="#009B3A"/><rect y="9" width="27" height="9" fill="#FFFFFF"/><circle cx="13.5" cy="9" r="3" fill="#FCD116" stroke="#002776" stroke-width="0.7"/></svg>';
      case 'mg':
        return '<svg viewBox="0 0 27 18" class="' + flagCls + '" aria-label="Bandeira de Minas Gerais"><rect width="27" height="18" fill="#FFFFFF"/><polygon points="13.5,3.5 19.5,14 7.5,14" fill="#D52B1E"/></svg>';
      case 'go':
        return '<svg viewBox="0 0 27 18" class="' + flagCls + '" aria-label="Bandeira de Goiás"><rect width="27" height="18" fill="#009B3A"/><rect y="2.25" width="27" height="2.25" fill="#FEDF00"/><rect y="6.75" width="27" height="2.25" fill="#FEDF00"/><rect y="11.25" width="27" height="2.25" fill="#FEDF00"/><rect y="15.75" width="27" height="2.25" fill="#FEDF00"/><rect width="11" height="9" fill="#002776"/><circle cx="3.2" cy="2.6" r="0.7" fill="#FFFFFF"/><circle cx="7.8" cy="2.6" r="0.7" fill="#FFFFFF"/><circle cx="5.5" cy="4.5" r="0.8" fill="#FFFFFF"/><circle cx="3.2" cy="6.4" r="0.7" fill="#FFFFFF"/><circle cx="7.8" cy="6.4" r="0.7" fill="#FFFFFF"/></svg>';
      case 'mt':
        return '<svg viewBox="0 0 27 18" class="' + flagCls + '" aria-label="Bandeira de Mato Grosso"><rect width="27" height="18" fill="#002776"/><polygon points="13.5,2 24.5,9 13.5,16 2.5,9" fill="#FFFFFF"/><circle cx="13.5" cy="9" r="3.6" fill="#009B3A"/><circle cx="13.5" cy="9" r="1.4" fill="#FEDF00"/></svg>';
      case 'ms':
        return '<svg viewBox="0 0 27 18" class="' + flagCls + '" aria-label="Bandeira de Mato Grosso do Sul"><polygon points="0,0 18,0 0,18" fill="#009B3A"/><polygon points="27,0 27,18 9,18" fill="#0284C7"/><polygon points="18,0 27,0 9,18 0,18" fill="#FFFFFF"/><circle cx="22.5" cy="13.8" r="1.7" fill="#FEDF00"/></svg>';
      case 'sr':
        return '<svg viewBox="0 0 27 18" class="' + flagCls + '" aria-label="Bandeira do Suriname"><rect width="27" height="3.6" fill="#377E3F"/><rect y="3.6" width="27" height="1.8" fill="#FFFFFF"/><rect y="5.4" width="27" height="7.2" fill="#B40A2D"/><rect y="12.6" width="27" height="1.8" fill="#FFFFFF"/><rect y="14.4" width="27" height="3.6" fill="#377E3F"/><circle cx="13.5" cy="9" r="2.2" fill="#ECC81D"/></svg>';
      case 'bo':
        return '<svg viewBox="0 0 27 18" class="' + flagCls + '" aria-label="Bandeira da Bolívia"><rect width="27" height="6" fill="#D52B1E"/><rect y="6" width="27" height="6" fill="#F9E300"/><rect y="12" width="27" height="6" fill="#007934"/></svg>';
      case 'co':
        return '<svg viewBox="0 0 27 18" class="' + flagCls + '" aria-label="Bandeira da Colômbia"><rect width="27" height="9" fill="#FCD116"/><rect y="9" width="27" height="4.5" fill="#003893"/><rect y="13.5" width="27" height="4.5" fill="#CE1126"/></svg>';
      case 'cl':
        return '<svg viewBox="0 0 27 18" class="' + flagCls + '" aria-label="Bandeira do Chile"><rect width="27" height="9" fill="#FFFFFF"/><rect y="9" width="27" height="9" fill="#D52B1E"/><rect width="9" height="9" fill="#0039A6"/><circle cx="4.5" cy="4.5" r="1.8" fill="#FFFFFF"/></svg>';
      case 'uy':
        return '<svg viewBox="0 0 27 18" class="' + flagCls + '" aria-label="Bandeira do Uruguai"><rect width="27" height="18" fill="#FFFFFF"/><rect y="2" width="27" height="2" fill="#0038A8"/><rect y="6" width="27" height="2" fill="#0038A8"/><rect y="10" width="27" height="2" fill="#0038A8"/><rect y="14" width="27" height="2" fill="#0038A8"/><rect width="10" height="10" fill="#FFFFFF"/><circle cx="5" cy="5" r="2.6" fill="#FCD116"/></svg>';
      case 'ar':
        return '<svg viewBox="0 0 27 18" class="' + flagCls + '" aria-label="Bandeira da Argentina"><rect width="27" height="6" fill="#74ACDF"/><rect y="6" width="27" height="6" fill="#FFFFFF"/><rect y="12" width="27" height="6" fill="#74ACDF"/><circle cx="13.5" cy="9" r="2.2" fill="#F6B40E"/></svg>';
      case 'cr':
        return '<svg viewBox="0 0 27 18" class="' + flagCls + '" aria-label="Bandeira da Costa Rica"><rect width="27" height="3" fill="#002B7F"/><rect y="3" width="27" height="3" fill="#FFFFFF"/><rect y="6" width="27" height="6" fill="#CE1126"/><rect y="12" width="27" height="3" fill="#FFFFFF"/><rect y="15" width="27" height="3" fill="#002B7F"/></svg>';
      case 'ae':
        return '<svg viewBox="0 0 27 18" class="' + flagCls + '" aria-label="Bandeira dos Emirados Árabes Unidos"><rect x="6.5" y="0" width="20.5" height="6" fill="#00732F"/><rect x="6.5" y="6" width="20.5" height="6" fill="#FFFFFF"/><rect x="6.5" y="12" width="20.5" height="6" fill="#000000"/><rect width="6.5" height="18" fill="#FF0000"/></svg>';
      case 'py':
        return '<svg viewBox="0 0 27 18" class="' + flagCls + '" aria-label="Bandeira do Paraguai"><rect width="27" height="6" fill="#D52B1E"/><rect y="6" width="27" height="6" fill="#FFFFFF"/><rect y="12" width="27" height="6" fill="#0038A8"/><circle cx="13.5" cy="9" r="2" fill="#FCD116" stroke="#006847" stroke-width="0.7"/></svg>';
      case 'pt':
        return '<svg viewBox="0 0 27 18" class="' + flagCls + '" aria-label="Bandeira de Portugal"><rect width="10.8" height="18" fill="#006600"/><rect x="10.8" width="16.2" height="18" fill="#FF0000"/><circle cx="10.8" cy="9" r="3.4" fill="#FFFF00"/><rect x="9.6" y="7.4" width="2.4" height="3.2" rx="0.5" fill="#FFFFFF" stroke="#003399" stroke-width="0.6"/></svg>';
      case 'sa':
        return '<svg viewBox="0 0 27 18" class="' + flagCls + '" aria-label="Bandeira da Arábia Saudita"><rect width="27" height="18" fill="#006C35"/><path d="M7 7.5h13M9 9.5h9" stroke="#FFFFFF" stroke-width="1.2" stroke-linecap="round"/><path d="M7.5 12.5h12" stroke="#FFFFFF" stroke-width="1.3" stroke-linecap="round"/></svg>';
      case 'us':
        return '<svg viewBox="0 0 27 18" class="' + flagCls + '" aria-label="Bandeira dos Estados Unidos"><rect width="27" height="18" fill="#FFFFFF"/><rect y="0" width="27" height="2" fill="#B22234"/><rect y="4" width="27" height="2" fill="#B22234"/><rect y="8" width="27" height="2" fill="#B22234"/><rect y="12" width="27" height="2" fill="#B22234"/><rect y="16" width="27" height="2" fill="#B22234"/><rect width="11.5" height="10" fill="#3C3B6E"/><circle cx="3" cy="3" r="0.7" fill="#FFFFFF"/><circle cx="6" cy="3" r="0.7" fill="#FFFFFF"/><circle cx="9" cy="3" r="0.7" fill="#FFFFFF"/><circle cx="4.5" cy="5.5" r="0.7" fill="#FFFFFF"/><circle cx="7.5" cy="5.5" r="0.7" fill="#FFFFFF"/><circle cx="3" cy="8" r="0.7" fill="#FFFFFF"/><circle cx="6" cy="8" r="0.7" fill="#FFFFFF"/><circle cx="9" cy="8" r="0.7" fill="#FFFFFF"/></svg>';
      case 'mx':
        return '<svg viewBox="0 0 27 18" class="' + flagCls + '" aria-label="Bandeira do México"><rect width="9" height="18" fill="#006847"/><rect x="9" width="9" height="18" fill="#FFFFFF"/><rect x="18" width="9" height="18" fill="#CE1126"/><circle cx="13.5" cy="9" r="2.2" fill="#8B5A2B"/></svg>';
      case 'es':
        return '<svg viewBox="0 0 27 18" class="' + flagCls + '" aria-label="Bandeira da Espanha"><rect width="27" height="4.5" fill="#AA151B"/><rect y="4.5" width="27" height="9" fill="#F1BF00"/><rect y="13.5" width="27" height="4.5" fill="#AA151B"/><rect x="6.5" y="7" width="2.5" height="4" rx="0.5" fill="#AA151B"/></svg>';
      case 'fr':
        return '<svg viewBox="0 0 27 18" class="' + flagCls + '" aria-label="Bandeira da França"><rect width="9" height="18" fill="#002395"/><rect x="9" width="9" height="18" fill="#FFFFFF"/><rect x="18" width="9" height="18" fill="#ED2939"/></svg>';
      case 'it':
        return '<svg viewBox="0 0 27 18" class="' + flagCls + '" aria-label="Bandeira da Itália"><rect width="9" height="18" fill="#009246"/><rect x="9" width="9" height="18" fill="#FFFFFF"/><rect x="18" width="9" height="18" fill="#CE2B37"/></svg>';
      case 'gb':
        return '<svg viewBox="0 0 27 18" class="' + flagCls + '" aria-label="Bandeira do Reino Unido"><rect width="27" height="18" fill="#012169"/><path d="M0 0L27 18M27 0L0 18" stroke="#FFFFFF" stroke-width="3.2"/><path d="M0 0L27 18M27 0L0 18" stroke="#C8102E" stroke-width="1.6"/><path d="M13.5 0V18M0 9H27" stroke="#FFFFFF" stroke-width="5"/><path d="M13.5 0V18M0 9H27" stroke="#C8102E" stroke-width="3"/></svg>';
      case 'ch':
        return '<svg viewBox="0 0 27 18" class="' + flagCls + '" aria-label="Bandeira da Suíça"><rect width="27" height="18" fill="#D52B1E"/><rect x="11.5" y="4" width="4" height="10" fill="#FFFFFF"/><rect x="8.5" y="7" width="10" height="4" fill="#FFFFFF"/></svg>';
      case 'at':
        return '<svg viewBox="0 0 27 18" class="' + flagCls + '" aria-label="Bandeira da Áustria"><rect width="27" height="6" fill="#ED2939"/><rect y="6" width="27" height="6" fill="#FFFFFF"/><rect y="12" width="27" height="6" fill="#ED2939"/></svg>';
      case 'qa':
        return '<svg viewBox="0 0 27 18" class="' + flagCls + '" aria-label="Bandeira do Catar"><rect width="27" height="18" fill="#8D1B3D"/><polygon points="0,0 8,0 10,2 8,4 10,6 8,8 10,10 8,12 10,14 8,16 10,18 0,18" fill="#FFFFFF"/></svg>';
      case 'jp':
        return '<svg viewBox="0 0 27 18" class="' + flagCls + '" aria-label="Bandeira do Japão"><rect width="27" height="18" fill="#FFFFFF"/><circle cx="13.5" cy="9" r="4.8" fill="#BC002D"/></svg>';
      case 'au':
        return '<svg viewBox="0 0 27 18" class="' + flagCls + '" aria-label="Bandeira da Austrália"><rect width="27" height="18" fill="#00008B"/><rect width="12" height="9" fill="#012169"/><path d="M0 0L12 9M12 0L0 9" stroke="#FFFFFF" stroke-width="1.4"/><path d="M6 0V9M0 4.5H12" stroke="#FFFFFF" stroke-width="2.4"/><path d="M6 0V9M0 4.5H12" stroke="#C8102E" stroke-width="1.3"/><circle cx="6" cy="13.5" r="1.4" fill="#FFFFFF"/><circle cx="20" cy="5" r="0.9" fill="#FFFFFF"/><circle cx="22.5" cy="9" r="0.9" fill="#FFFFFF"/><circle cx="18" cy="10" r="0.9" fill="#FFFFFF"/><circle cx="20" cy="14" r="1" fill="#FFFFFF"/></svg>';
      case 'pe':
        return '<svg viewBox="0 0 27 18" class="' + flagCls + '" aria-label="Bandeira do Peru"><rect width="9" height="18" fill="#D91023"/><rect x="9" width="9" height="18" fill="#FFFFFF"/><rect x="18" width="9" height="18" fill="#D91023"/></svg>';
      case 'bs':
        return '<svg viewBox="0 0 27 18" class="' + flagCls + '" aria-label="Bandeira das Bahamas"><rect width="27" height="6" fill="#00778B"/><rect y="6" width="27" height="6" fill="#FFC72C"/><rect y="12" width="27" height="6" fill="#00778B"/><polygon points="0,0 11,9 0,18" fill="#000000"/></svg>';
      case 'id':
        return '<svg viewBox="0 0 27 18" class="' + flagCls + '" aria-label="Bandeira da Indonésia"><rect width="27" height="9" fill="#FF0000"/><rect y="9" width="27" height="9" fill="#FFFFFF"/></svg>';
      case 'mv':
        return '<svg viewBox="0 0 27 18" class="' + flagCls + '" aria-label="Bandeira das Maldivas"><rect width="27" height="18" fill="#D21034"/><rect x="4.5" y="3.5" width="18" height="11" fill="#007E3A"/><circle cx="14.5" cy="9" r="3.4" fill="#FFFFFF"/><circle cx="15.8" cy="9" r="3" fill="#007E3A"/></svg>';
      case 'sg':
        return '<svg viewBox="0 0 27 18" class="' + flagCls + '" aria-label="Bandeira de Singapura"><rect width="27" height="9" fill="#EF3340"/><rect y="9" width="27" height="9" fill="#FFFFFF"/><circle cx="6.2" cy="4.5" r="2.6" fill="#FFFFFF"/><circle cx="7.2" cy="4.5" r="2.2" fill="#EF3340"/><circle cx="9.6" cy="3.2" r="0.45" fill="#FFFFFF"/><circle cx="11.1" cy="4.2" r="0.45" fill="#FFFFFF"/><circle cx="10.5" cy="5.9" r="0.45" fill="#FFFFFF"/><circle cx="8.7" cy="5.9" r="0.45" fill="#FFFFFF"/><circle cx="8.2" cy="4.2" r="0.45" fill="#FFFFFF"/></svg>';
      case 'ao':
        return '<svg viewBox="0 0 27 18" class="' + flagCls + '" aria-label="Bandeira de Angola"><rect width="27" height="9" fill="#CC092F"/><rect y="9" width="27" height="9" fill="#000000"/><path d="M12.2 5.4a3.8 3.8 0 1 1 0 7.2" fill="none" stroke="#FFCB00" stroke-width="1.3" stroke-linecap="round"/><path d="M10.5 11.8l5.5-5" stroke="#FFCB00" stroke-width="1.2" stroke-linecap="round"/><circle cx="12.7" cy="8.5" r="0.85" fill="#FFCB00"/></svg>';
      case 'shield':
        return '<svg viewBox="0 0 24 24" class="w-5 h-5 shrink-0 drop-shadow-sm" aria-label="Cadeado de Segurança"><path d="M7 10V7.5a5 5 0 0 1 10 0V10" fill="none" stroke="#FDE68A" stroke-width="2.4" stroke-linecap="round"/><rect x="4.5" y="10" width="15" height="11.5" rx="2.5" fill="url(#nexusTecPadlockGrad)" stroke="#FDE68A" stroke-width="0.8"/><circle cx="12" cy="15" r="1.6" fill="#000000"/><rect x="11.2" y="15.5" width="1.6" height="3.2" rx="0.8" fill="#000000"/><defs><linearGradient id="nexusTecPadlockGrad" x1="4.5" y1="10" x2="19.5" y2="21.5" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#FBBF24"/><stop offset="100%" stop-color="#D97706"/></linearGradient></defs></svg>';
      case 'lang':
        return '<svg viewBox="0 0 24 24" class="w-4 h-4 text-amber-400 shrink-0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-label="50+ Idiomas Nativos"><path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/></svg>';
      case 'global':
      default:
        return '<svg viewBox="0 0 24 24" class="w-5 h-5 rounded-full shrink-0 drop-shadow-sm" aria-label="Globo Terrestre"><defs><radialGradient id="nexusTecEarthGrad" cx="35%" cy="30%" r="70%"><stop offset="0%" stop-color="#FDE68A"/><stop offset="55%" stop-color="#F59E0B"/><stop offset="100%" stop-color="#78350F"/></radialGradient></defs><circle cx="12" cy="12" r="10.5" fill="url(#nexusTecEarthGrad)" stroke="#FBBF24" stroke-width="0.7"/><path d="M7.5 5.5c1.5-.6 3.1-.3 4 .7.7.8.2 2-.6 2.8-.8.8-1.5 1.4-1.3 2.5.2 1 1.4 1.6 1.5 2.7.1 1.2-1 2.4-2.2 2.9-1 .4-2-.5-2.5-1.4-.7-1.3-.9-2.8-.7-4.3.2-1.8.6-4.1 1.8-5.9Z" fill="#000000" fill-opacity="0.45"/><path d="M14.5 6.2c1.4-.2 3 .7 3.8 2 .7 1.1.8 2.6.2 3.8-.5 1-1.6 1.4-2.3 2.2-.7.8-.8 2-1.7 2.5-.9.5-2.1 0-2.5-.9-.4-1 .2-2.1.7-3 .5-.8 1.2-1.5 1.1-2.5-.1-1.1-1-2.1-.6-3.1.2-.5.7-.9 1.3-1Z" fill="#000000" fill-opacity="0.45"/></svg>';
    }
  }

  var style = document.createElement('style');
  style.textContent =
    '@keyframes nexusTecMarqueeRtl{0%{transform:translateX(0%)}100%{transform:translateX(-50%)}}' +
    '.nexus-tec-marquee-track{display:flex;width:max-content;animation:nexusTecMarqueeRtl 75s linear infinite}' +
    '.nexus-tec-marquee-wrapper:hover .nexus-tec-marquee-track{animation-play-state:paused}' +
    '@media(prefers-reduced-motion:reduce){.nexus-tec-marquee-track{animation:none}}' +
    '.goog-te-banner-frame.skiptranslate,.goog-te-gadget-simple,iframe.goog-te-banner-frame,#goog-gt-tt,.goog-te-balloon-frame{display:none!important}' +
    'body{top:0!important;position:static!important}' +
    '.skiptranslate{font-size:0!important}';
  document.head.appendChild(style);

  var noTransStates = { rs:1, sc:1, pr:1, sp:1, rj:1, es_br:1, ba:1, se:1, al:1, pe_br:1, fn:1, pb:1, rn:1, mg:1, go:1, mt:1, ms:1 };
  var items = presencaGlobal.concat(presencaGlobal).map(function (item) {
    var nt = noTransStates[item.visual] ? ' notranslate" translate="no' : '';
    return (
      '<div class="inline-flex items-center gap-2.5 px-4 py-2 mx-1.5 rounded-full border border-amber-400/50 bg-black/95 shadow-[0_4px_18px_rgba(0,0,0,0.75)] text-left shrink-0 cursor-default">' +
        getBadgeSvg(item.visual) +
        '<span class="text-xs font-bold uppercase tracking-wider text-amber-50 whitespace-nowrap' + nt + '">' +
          item.label +
        '</span>' +
      '</div>'
    );
  }).join('');

  container.innerHTML =
    '<section aria-label="Presença Global e Tecnologia Soberana da Nexus Tecnologia e Inovação" class="w-full bg-black pt-6 pb-4 relative z-20">' +
      '<div class="max-w-7xl mx-auto px-4 sm:px-6 space-y-4">' +
        '<div class="relative rounded-2xl border border-amber-500/45 bg-gradient-to-br from-amber-500/15 via-amber-950/35 to-black/95 backdrop-blur-xl px-5 py-5 md:px-8 md:py-6 shadow-[0_0_45px_rgba(245,158,11,0.2)] overflow-hidden text-center space-y-4">' +
          '<div class="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(251,191,36,0.16)_0%,transparent_65%)] pointer-events-none"></div>' +
          '<div class="relative z-10 flex items-center justify-center">' +
            '<div class="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-black/90 border border-amber-400/50 shadow-[0_4px_24px_rgba(0,0,0,0.7)]">' +
              '<span class="w-2.5 h-2.5 rounded-full bg-amber-400 animate-ping"></span>' +
              '<span class="text-sm sm:text-lg md:text-xl font-extrabold uppercase tracking-wider text-amber-200">' +
                'Presença Global &amp; Tecnologia Soberana' +
              '</span>' +
            '</div>' +
          '</div>' +
          '<p class="relative z-10 text-sm sm:text-base md:text-lg text-amber-50/95 leading-relaxed font-medium max-w-5xl mx-auto text-center">' +
            'A <strong translate="no" class="notranslate font-bold text-amber-300">Nexus Tecnologia e Inovação</strong> entrega software soberano, inteligência artificial humanizada e automação corporativa com alcance internacional — operando como braço tecnológico oficial da <strong translate="no" class="notranslate font-bold text-amber-200">Nexus Holding Group</strong>.' +
          '</p>' +
          '<div class="relative z-10 flex flex-wrap items-center justify-center gap-3 md:gap-4 text-xs sm:text-sm md:text-base font-extrabold uppercase tracking-wider pt-1">' +
            '<span class="px-4 py-2 rounded-xl bg-black/80 border border-amber-400/45 text-amber-200 shadow-[0_4px_18px_rgba(0,0,0,0.6)]">15+ Estados</span>' +
            '<span class="px-4 py-2 rounded-xl bg-black/80 border border-amber-400/45 text-amber-300 shadow-[0_4px_18px_rgba(0,0,0,0.6)]">25+ Países</span>' +
            '<span class="px-4 py-2 rounded-xl bg-black/80 border border-amber-400/45 text-yellow-200 shadow-[0_4px_18px_rgba(0,0,0,0.6)]">50+ Idiomas</span>' +
          '</div>' +
        '</div>' +
        '<div class="nexus-tec-marquee-wrapper relative w-full overflow-hidden rounded-2xl border border-amber-400/55 bg-gradient-to-r from-amber-500/30 via-amber-600/25 to-amber-500/30 backdrop-blur-xl py-3.5 shadow-[0_0_50px_rgba(245,158,11,0.25)] select-none">' +
          '<div class="absolute left-0 top-0 bottom-0 w-12 md:w-24 bg-gradient-to-r from-black/95 to-transparent z-10 pointer-events-none"></div>' +
          '<div class="absolute right-0 top-0 bottom-0 w-12 md:w-24 bg-gradient-to-l from-black/95 to-transparent z-10 pointer-events-none"></div>' +
          '<div class="nexus-tec-marquee-track items-center gap-2.5">' + items + '</div>' +
        '</div>' +
      '</div>' +
      '<div class="w-full h-px bg-gradient-to-r from-transparent via-amber-400/45 to-transparent mt-5"></div>' +
    '</section>';

  // === SELETOR DE 8 IDIOMAS NO TOPO (NEXUS TECNOLOGIA & INOVAÇÃO) ===
  var langs = [
    { g: 'pt', short: 'PT', name: 'Português', sub: 'Brasil', flag: 'br' },
    { g: 'en', short: 'EN', name: 'English', sub: 'United States', flag: 'us' },
    { g: 'es', short: 'ES', name: 'Español', sub: 'España', flag: 'es' },
    { g: 'de', short: 'DE', name: 'Deutsch', sub: 'Deutschland', flag: 'de' },
    { g: 'fr', short: 'FR', name: 'Français', sub: 'France', flag: 'fr' },
    { g: 'ja', short: 'JA', name: '日本語', sub: '日本', flag: 'jp' },
    { g: 'zh-CN', short: 'CN', name: '简体中文', sub: '中国', flag: 'cn' },
    { g: 'ar', short: 'AR', name: 'العربية', sub: 'دبي', flag: 'ae' }
  ];

  function getSavedLang() {
    var m = document.cookie.match(/(?:^|;\s*)googtrans=\/pt\/([^;]+)/);
    if (m && m[1]) return m[1];
    try { return localStorage.getItem('nexus_tech_lang') || 'pt'; } catch (e) { return 'pt'; }
  }

  function applyLang(gCode) {
    try { localStorage.setItem('nexus_tech_lang', gCode); } catch (e) {}
    var domain = window.location.hostname;
    if (gCode === 'pt') {
      document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/';
      if (domain.indexOf('.') !== -1 && domain.indexOf('localhost') === -1) {
        document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=.' + domain;
      }
    } else {
      document.cookie = 'googtrans=/pt/' + gCode + '; path=/';
      if (domain.indexOf('.') !== -1 && domain.indexOf('localhost') === -1) {
        document.cookie = 'googtrans=/pt/' + gCode + '; path=/; domain=.' + domain;
      }
    }
    window.location.reload();
  }

  var activeCode = getSavedLang();
  var activeLang = langs.find(function (l) { return l.g === activeCode; }) || langs[0];
  document.documentElement.dir = activeCode === 'ar' ? 'rtl' : 'ltr';

  // Protege marca no masthead contra tradução automática
  var mastheadTitle = document.querySelector('#masthead-brand h1');
  if (mastheadTitle) {
    mastheadTitle.setAttribute('translate', 'no');
    mastheadTitle.classList.add('notranslate');
  }

  var masthead = document.getElementById('masthead-brand');
  var headerRow = document.querySelector('header > div');
  var targetHost = masthead || headerRow;
  if (targetHost) {
    var wrap = document.createElement('div');
    wrap.className = masthead
      ? 'absolute top-4 right-4 sm:top-6 sm:right-8 z-30 notranslate'
      : 'relative shrink-0 notranslate';
    wrap.setAttribute('translate', 'no');

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'flex items-center gap-2 px-2.5 h-10 rounded-xl border border-amber-500/45 bg-black/85 hover:bg-amber-500/15 hover:border-amber-400 transition-colors text-white shadow-[0_0_15px_rgba(245,158,11,0.2)]';
    btn.innerHTML =
      '<img src="https://flagcdn.com/w20/' + activeLang.flag + '.png" width="20" height="15" alt="' + activeLang.short + '" class="rounded-sm object-cover" />' +
      '<span class="text-xs font-extrabold uppercase tracking-wider">' + activeLang.short + '</span>' +
      '<svg class="w-3.5 h-3.5 text-amber-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m6 9 6 6 6-6"/></svg>';

    var menu = document.createElement('div');
    menu.className = 'hidden fixed right-4 sm:right-6 mt-2 w-48 rounded-xl border border-amber-500/45 bg-zinc-950/95 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.9)] py-1.5 z-[9999]';
    menu.style.top = 'auto';

    langs.forEach(function (l) {
      var itemBtn = document.createElement('button');
      itemBtn.type = 'button';
      var isAct = l.g === activeLang.g;
      itemBtn.className = 'w-full flex items-center gap-3 px-3 py-2 text-left transition-colors ' + (isAct ? 'bg-amber-500/20 text-amber-300' : 'text-white hover:bg-amber-500/10');
      itemBtn.innerHTML =
        '<img src="https://flagcdn.com/w20/' + l.flag + '.png" width="20" height="15" alt="' + l.short + '" class="rounded-sm object-cover shrink-0" />' +
        '<div class="flex flex-col leading-tight">' +
          '<span class="text-sm font-semibold">' + l.name + '</span>' +
          '<span class="text-[10px] text-zinc-400 uppercase tracking-wider">' + l.sub + '</span>' +
        '</div>';
      itemBtn.addEventListener('click', function () {
        menu.classList.add('hidden');
        applyLang(l.g);
      });
      menu.appendChild(itemBtn);
    });

    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var rect = btn.getBoundingClientRect();
      menu.style.top = (rect.bottom + 6) + 'px';
      menu.style.right = Math.max(12, window.innerWidth - rect.right) + 'px';
      menu.classList.toggle('hidden');
    });

    document.addEventListener('click', function (e) {
      if (!wrap.contains(e.target) && !menu.contains(e.target)) {
        menu.classList.add('hidden');
      }
    });

    wrap.appendChild(btn);
    document.body.appendChild(menu);
    targetHost.appendChild(wrap);
  }

  // Motor Google Translate oculto para os 8 idiomas
  if (!document.getElementById('google_translate_element')) {
    var gtDiv = document.createElement('div');
    gtDiv.id = 'google_translate_element';
    gtDiv.style.display = 'none';
    document.body.appendChild(gtDiv);
  }
  window.nexusTechGoogleTranslateInit = function () {
    if (window.google && window.google.translate) {
      new window.google.translate.TranslateElement({
        pageLanguage: 'pt',
        includedLanguages: 'en,es,de,fr,ja,zh-CN,ar',
        layout: window.google.translate.TranslateElement.InlineLayout.SIMPLE
      }, 'google_translate_element');
    }
  };
  if (!document.getElementById('nexus-gt-script')) {
    var s = document.createElement('script');
    s.id = 'nexus-gt-script';
    s.src = 'https://translate.google.com/translate_a/element.js?cb=nexusTechGoogleTranslateInit';
    s.async = true;
    document.body.appendChild(s);
  }
})();
