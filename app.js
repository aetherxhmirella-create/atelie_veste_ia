(() => {
  "use strict";

  const STORAGE_KEYS = {
    CUSTOM_WARDROBE: "vesteia_custom_wardrobe_v3",
    REMOVED_IDS: "vesteia_removed_ids_v1",
    SAVED_LOOKS: "vesteia_saved_looks_v1"
  };

  const GENDERS = [
    { id: "feminino", label: "Feminino" },
    { id: "masculino", label: "Masculino" },
    { id: "nao-binario", label: "Não Binário" }
  ];

  const SKIN_PROFILES = [
    {
      id: "clara-fria",
      name: "Clara Rosada",
      undertoneLabel: "Subtom Frio",
      undertone: "frio",
      hex: "#F2CFC3",
      highlight: "#FCE9E1",
      shadow: "#D19E8F",
      depth: "clara",
      paletteTip: "Tons frios como esmeralda, vinho, azul-marinho, lavanda e prata iluminam sua pele e evitam palidez."
    },
    {
      id: "clara-quente",
      name: "Clara Dourada",
      undertoneLabel: "Subtom Quente",
      undertone: "quente",
      hex: "#EFCBA8",
      highlight: "#FBE6D0",
      shadow: "#C99A70",
      depth: "clara",
      paletteTip: "Marfim, caramelo, terracota, cáqui e dourado harmonizam com o fundo pêssego/dourado da sua pele."
    },
    {
      id: "media-neutro",
      name: "Média Oliva",
      undertoneLabel: "Subtom Neutro",
      undertone: "neutro",
      hex: "#D2A27A",
      highlight: "#E9C4A3",
      shadow: "#A4724C",
      depth: "media",
      paletteTip: "Seu subtom equilibrado permite misturar marfim, jeans azul, vinho, oliva e terrosos com naturalidade."
    },
    {
      id: "morena-quente",
      name: "Morena Luminosa",
      undertoneLabel: "Subtom Quente",
      undertone: "quente",
      hex: "#B2764C",
      highlight: "#CE976F",
      shadow: "#824D29",
      depth: "media",
      paletteTip: "Terracota, champagne, caramelo, fúcsia coral e metais dourados realçam o viço natural da sua pele."
    },
    {
      id: "retinta-neutro",
      name: "Retinta Aveludada",
      undertoneLabel: "Subtom Neutro",
      undertone: "neutro",
      hex: "#7A4B35",
      highlight: "#99664E",
      shadow: "#522D1C",
      depth: "retinta",
      paletteTip: "Contrastes limpos como off-white, verde-esmeralda, azul cobalto e caramelo criam presença sofisticada."
    },
    {
      id: "retinta-frio",
      name: "Retinta Profunda",
      undertoneLabel: "Subtom Frio",
      undertone: "frio",
      hex: "#563329",
      highlight: "#72493D",
      shadow: "#341B14",
      depth: "retinta",
      paletteTip: "Lavanda, vinho bordô, esmeralda, preto estruturado e prata trazem brilho imediato ao seu subtom frio."
    }
  ];

  const HAIR_TEXTURES = [
    { id: "crespo", label: "Crespo / Afro", sub: "Curvatura 4A–4C", icon: "🌀" },
    { id: "cacheado", label: "Cacheado", sub: "Curvatura 3A–3C", icon: "〰️" },
    { id: "ondulado", label: "Ondulado", sub: "Curvatura 2A–2C", icon: "🌊" },
    { id: "liso", label: "Liso", sub: "Fios 1A–1C", icon: "✨" }
  ];

  const HAIR_PREFS = [
    { id: "natural", label: "Natural & Solto" },
    { id: "preso", label: "Preso / Polido" },
    { id: "trancado", label: "Tranças / Texturizado" },
    { id: "curto", label: "Curto / Moderno" }
  ];

  const HAIRSTYLES = [
    {
      id: "afro-puff",
      name: "Coque Afro Puff",
      texture: "crespo",
      pref: "preso",
      genders: ["feminino", "nao-binario"],
      occasions: ["elegante", "casual", "divertida", "trabalho", "noite"],
      tip: "Alonga a silhueta do pescoço e valoriza golas estruturadas, decotes e brincos."
    },
    {
      id: "black-power",
      name: "Black Power Esculpido",
      texture: "crespo",
      pref: "natural",
      genders: ["feminino", "masculino", "nao-binario"],
      occasions: ["divertida", "casual", "noite", "passeio", "elegante"],
      tip: "Volume imponente que equilibra peças minimalistas e traz presença imediata ao look."
    },
    {
      id: "box-braids",
      name: "Box Braids Longas",
      texture: "crespo",
      pref: "trancado",
      genders: ["feminino", "nao-binario"],
      occasions: ["elegante", "divertida", "passeio", "noite", "casual"],
      tip: "Versáteis e sofisticadas, criam linhas verticais que harmonizam com blazers e vestidos."
    },
    {
      id: "nago-fade",
      name: "Nagô com Taper Fade",
      texture: "crespo",
      pref: "trancado",
      genders: ["masculino", "nao-binario"],
      occasions: ["elegante", "noite", "trabalho", "divertida", "casual"],
      tip: "Desenho limpo nas laterais com tranças alinhadas — ideal para alfaiataria ou bomber."
    },
    {
      id: "nudred-fade",
      name: "Low Fade Nudred",
      texture: "crespo",
      pref: "curto",
      genders: ["masculino", "nao-binario"],
      occasions: ["casual", "trabalho", "passeio", "noite", "elegante"],
      tip: "Textura definida no topo com degradê limpo que deixa camisas e polos impecáveis."
    },
    {
      id: "cachos-definidos",
      name: "Cachos Soltos em Camadas",
      texture: "cacheado",
      pref: "natural",
      genders: ["feminino", "nao-binario"],
      occasions: ["casual", "passeio", "divertida", "noite", "elegante"],
      tip: "Movimento leve ao redor do rosto que suaviza peças de ombros marcados."
    },
    {
      id: "coque-abacaxi",
      name: "Coque Alto Despojado",
      texture: "cacheado",
      pref: "preso",
      genders: ["feminino", "nao-binario"],
      occasions: ["divertida", "casual", "passeio", "noite"],
      tip: "Deixa o colo livre para colares, lenços ou camisas abertas com charme despretensioso."
    },
    {
      id: "undercut-cacheado",
      name: "Undercut Cacheado",
      texture: "cacheado",
      pref: "curto",
      genders: ["masculino", "nao-binario"],
      occasions: ["casual", "divertida", "noite", "trabalho"],
      tip: "Cachos naturais no topo com laterais baixas trazem modernidade e equilíbrio visual."
    },
    {
      id: "beach-waves",
      name: "Ondas Naturais Fluidas",
      texture: "ondulado",
      pref: "natural",
      genders: ["feminino", "nao-binario"],
      occasions: ["passeio", "casual", "elegante", "noite"],
      tip: "Textura leve que conversa com tecidos fluidos como linho e seda."
    },
    {
      id: "curtain-bangs",
      name: "Médio com Curtain Bangs",
      texture: "ondulado",
      pref: "trancado",
      genders: ["feminino", "nao-binario"],
      occasions: ["casual", "divertida", "trabalho", "elegante"],
      tip: "Moldura suave no rosto que combina muito bem com gola alta e trench coat."
    },
    {
      id: "messy-ondulado",
      name: "Texturizado Messy",
      texture: "ondulado",
      pref: "curto",
      genders: ["masculino", "nao-binario"],
      occasions: ["casual", "passeio", "noite", "divertida", "trabalho"],
      tip: "Fios desconectados na medida certa para quebrar a seriedade da alfaiataria."
    },
    {
      id: "sleek-bob",
      name: "Blunt Bob Reto",
      texture: "liso",
      pref: "curto",
      genders: ["feminino", "nao-binario"],
      occasions: ["elegante", "trabalho", "noite", "casual"],
      tip: "Corte arquitetônico na altura do queixo que eleva instantaneamente looks minimalistas."
    },
    {
      id: "coque-baixo",
      name: "Coque Baixo Polido",
      texture: "liso",
      pref: "preso",
      genders: ["feminino", "nao-binario"],
      occasions: ["elegante", "trabalho", "noite"],
      tip: "Visual 'clean look' sofisticado que destaca brincos, lapelas e camisas de seda."
    },
    {
      id: "longo-risca-central",
      name: "Longo Liso Espelhado",
      texture: "liso",
      pref: "natural",
      genders: ["feminino", "nao-binario"],
      occasions: ["noite", "elegante", "casual", "passeio"],
      tip: "Caimento alinhado e brilhante que acompanha vestidos slip e peças alongadas."
    },
    {
      id: "pompadour-social",
      name: "Social Texturizado Moderno",
      texture: "liso",
      pref: "curto",
      genders: ["masculino", "nao-binario"],
      occasions: ["trabalho", "elegante", "noite", "casual"],
      tip: "Volume frontal sutil e acabamento limpo, perfeito com camisa social, blazer ou polo."
    }
  ];

  const OCCASIONS = [
    { id: "elegante", label: "Elegante", sub: "Eventos & jantares finos", icon: "✨" },
    { id: "romantico", label: "Romântico", sub: "Delicado, fluido & feminino", icon: "🌸" },
    { id: "casual", label: "Casual Chic", sub: "Dia a dia estiloso", icon: "☕" },
    { id: "trabalho", label: "Social / Trabalho", sub: "Sofisticado & alinhado", icon: "💼" },
    { id: "divertida", label: "Divertida & Criativa", sub: "Cores e personalidade", icon: "🎨" },
    { id: "noite", label: "Noite & Encontro", sub: "Marcante & moderna", icon: "🌙" },
    { id: "passeio", label: "Passeio ao Ar Livre", sub: "Leveza & movimento", icon: "🌿" }
  ];

  const WEATHERS = [
    { id: "quente", label: "Sol & Calor", sub: "28°C+ • Peças leves", icon: "☀️" },
    { id: "ameno", label: "Ameno & Brisa", sub: "20°C • Versátil", icon: "🌤️" },
    { id: "frio", label: "Frio & Vento", sub: "13°C • Camadas", icon: "🧥" },
    { id: "chuva", label: "Chuvoso", sub: "17°C • Proteção", icon: "🌧️" }
  ];

  const PREFERENCES = [
    { id: "minimalista", label: "Minimalista" },
    { id: "colorido", label: "Colorido & Vibrante" },
    { id: "conforto", label: "Conforto Primeiro" },
    { id: "camadas", label: "Camadas & Terceira Peça" },
    { id: "classico", label: "Clássico Atemporal" },
    { id: "vestidos", label: "Vestidos & Peça Única" }
  ];

  const TWEAKS = [
    { id: "mais-ousado", label: "Mais Ousado & Colorido" },
    { id: "mais-neutro", label: "Mais Neutro & Discreto" },
    { id: "mais-conforto", label: "Priorizar Conforto" },
    { id: "mais-elegante", label: "Elevar a Elegância" }
  ];

  const CATEGORY_LABELS = {
    all: "Todas",
    set: "Conjuntos",
    dress: "Vestidos",
    top: "Blusas & Croppeds",
    bottom: "Calças, Shorts & Saias",
    outer: "Terceiras Peças",
    shoe: "Calçados",
    accessory: "Acessórios"
  };

  const SLOT_LABELS = {
    set: "Conjunto Coordenado",
    dress: "Vestido (Peça Única)",
    top: "Parte de Cima",
    bottom: "Parte de Baixo",
    outer: "Terceira Peça",
    shoe: "Calçado",
    accessory: "Acessório"
  };

  const BASE_WARDROBE = [
    // CONJUNTOS (2)
    {
      id: "set-waistcoat-butter",
      name: "Conjunto Colete & Pantalona Manteiga",
      category: "set",
      shape: "set-waistcoat",
      genders: ["feminino", "nao-binario"],
      color: "#EDE0BA",
      colorName: "Amarelo Manteiga",
      undertone: "quente",
      occasions: ["elegante", "trabalho", "casual", "romantico"],
      weathers: ["quente", "ameno"],
      styles: ["minimalista", "classico", "vestidos"],
      boldness: 2,
      comfort: 3,
      elegance: 3,
      image: "assets/clothes/set-waistcoat-butter.svg"
    },
    {
      id: "set-tweed-rose",
      name: "Conjunto Tweed Rosé (Casaquinho + Saia)",
      category: "set",
      shape: "set-tweed",
      genders: ["feminino", "nao-binario"],
      color: "#D9A3A8",
      colorName: "Rosa Antigo",
      undertone: "frio",
      occasions: ["romantico", "elegante", "trabalho"],
      weathers: ["ameno", "frio", "chuva"],
      styles: ["classico", "vestidos"],
      boldness: 2,
      comfort: 2,
      elegance: 3,
      image: "assets/clothes/set-tweed-rose.svg"
    },

    // VESTIDOS (6)
    {
      id: "dress-floral-rose",
      name: "Vestido Midi Fluido Rosé Romântico",
      category: "dress",
      shape: "dress-romantic",
      genders: ["feminino", "nao-binario"],
      color: "#E8B8BC",
      colorName: "Rosé Floral",
      undertone: "frio",
      occasions: ["romantico", "elegante", "passeio", "casual"],
      weathers: ["quente", "ameno"],
      styles: ["colorido", "conforto", "vestidos"],
      boldness: 2,
      comfort: 3,
      elegance: 3,
      image: "assets/clothes/dress-floral-romantic-rose.svg"
    },
    {
      id: "dress-sheath-ivory",
      name: "Vestido Tubinho Alfaiataria Marfim",
      category: "dress",
      shape: "dress-sheath",
      genders: ["feminino", "nao-binario"],
      color: "#F3EFE7",
      colorName: "Marfim Social",
      undertone: "neutro",
      occasions: ["trabalho", "elegante", "noite"],
      weathers: ["quente", "ameno", "frio"],
      styles: ["minimalista", "classico", "vestidos"],
      boldness: 1,
      comfort: 2,
      elegance: 3,
      image: "assets/clothes/dress-social-sheath-ivory.svg"
    },
    {
      id: "dress-slip-champagne",
      name: "Vestido Slip Seda Champagne",
      category: "dress",
      shape: "dress-slip",
      genders: ["feminino", "nao-binario"],
      color: "#E4D0B5",
      colorName: "Champagne",
      undertone: "quente",
      occasions: ["elegante", "noite"],
      weathers: ["quente", "ameno", "frio"],
      styles: ["minimalista", "classico", "vestidos"],
      boldness: 2,
      comfort: 2,
      elegance: 3,
      image: "assets/clothes/dress-slip-champagne.svg"
    },
    {
      id: "dress-wrap-olive",
      name: "Vestido Envelope Midi Oliva",
      category: "dress",
      shape: "dress-wrap",
      genders: ["feminino", "nao-binario"],
      color: "#5E724B",
      colorName: "Verde Oliva",
      undertone: "quente",
      occasions: ["casual", "trabalho", "passeio", "elegante"],
      weathers: ["quente", "ameno"],
      styles: ["classico", "conforto", "vestidos"],
      boldness: 2,
      comfort: 3,
      elegance: 2,
      image: "assets/clothes/dress-midi-wrap-olive.svg"
    },
    {
      id: "dress-mini-cobalt",
      name: "Vestido Linho Azul Cobalto",
      category: "dress",
      shape: "dress-mini",
      genders: ["feminino", "nao-binario"],
      color: "#2C5BB5",
      colorName: "Azul Cobalto",
      undertone: "frio",
      occasions: ["divertida", "passeio", "casual", "noite"],
      weathers: ["quente", "ameno"],
      styles: ["colorido", "conforto", "vestidos"],
      boldness: 3,
      comfort: 3,
      elegance: 2,
      image: "assets/clothes/dress-mini-linen-cobalt.svg"
    },
    {
      id: "dress-knit-black",
      name: "Vestido Midi Canelado Preto",
      category: "dress",
      shape: "dress-knit",
      genders: ["feminino", "nao-binario"],
      color: "#232120",
      colorName: "Preto",
      undertone: "neutro",
      occasions: ["noite", "elegante", "trabalho", "casual"],
      weathers: ["frio", "chuva", "ameno"],
      styles: ["minimalista", "classico", "vestidos"],
      boldness: 1,
      comfort: 3,
      elegance: 3,
      image: "assets/clothes/dress-knit-black-midi.svg"
    },

    // PARTES DE CIMA (11)
    {
      id: "top-cropped-modal-cream",
      name: "Cropped Tricô Modal Off-White",
      category: "top",
      shape: "cropped",
      genders: ["feminino", "nao-binario"],
      color: "#F6F2EA",
      colorName: "Off-White",
      undertone: "neutro",
      occasions: ["casual", "divertida", "passeio", "noite", "romantico"],
      weathers: ["quente", "ameno"],
      styles: ["minimalista", "conforto"],
      boldness: 2,
      comfort: 3,
      elegance: 2,
      image: "assets/clothes/top-cropped-modal-cream.svg"
    },
    {
      id: "top-blouse-puff-lavender",
      name: "Blusa Manga Bufante Lavanda",
      category: "top",
      shape: "puff-blouse",
      genders: ["feminino", "nao-binario"],
      color: "#CEC0E8",
      colorName: "Lavanda Suave",
      undertone: "frio",
      occasions: ["romantico", "casual", "elegante", "passeio"],
      weathers: ["quente", "ameno"],
      styles: ["colorido", "classico"],
      boldness: 2,
      comfort: 3,
      elegance: 3,
      image: "assets/clothes/top-blouse-puff-lavender.svg"
    },
    {
      id: "top-shirt-white-slim",
      name: "Camisa Social Algodão Branca",
      category: "top",
      shape: "shirt",
      genders: ["feminino", "masculino", "nao-binario"],
      color: "#F7F5F0",
      colorName: "Branco Puro",
      undertone: "neutro",
      occasions: ["trabalho", "elegante", "casual", "noite"],
      weathers: ["quente", "ameno", "frio", "chuva"],
      styles: ["classico", "minimalista", "camadas"],
      boldness: 1,
      comfort: 2,
      elegance: 3,
      image: "assets/clothes/top-shirt-white-slim.svg"
    },
    {
      id: "top-polo-sand",
      name: "Polo Tricô Texturizada Areia",
      category: "top",
      shape: "polo",
      genders: ["masculino", "nao-binario"],
      color: "#DCCAB0",
      colorName: "Areia",
      undertone: "quente",
      occasions: ["casual", "trabalho", "passeio", "elegante"],
      weathers: ["quente", "ameno"],
      styles: ["classico", "conforto", "minimalista"],
      boldness: 1,
      comfort: 3,
      elegance: 2,
      image: "assets/clothes/top-polo-knit-sand.svg"
    },
    {
      id: "top-silk-ivory",
      name: "Camisa de Seda Marfim",
      category: "top",
      shape: "blouse",
      genders: ["feminino", "nao-binario"],
      color: "#F2ECE1",
      colorName: "Marfim",
      undertone: "neutro",
      occasions: ["elegante", "trabalho", "noite", "casual"],
      weathers: ["quente", "ameno", "frio", "chuva"],
      styles: ["classico", "minimalista", "camadas"],
      boldness: 1,
      comfort: 2,
      elegance: 3,
      image: "assets/clothes/top-silk-blouse-ivory.jpg"
    },
    {
      id: "top-linen-terracotta",
      name: "Camisa Linho Terracota",
      category: "top",
      shape: "shirt",
      genders: ["feminino", "masculino", "nao-binario"],
      color: "#B95A3A",
      colorName: "Terracota",
      undertone: "quente",
      occasions: ["casual", "passeio", "divertida", "trabalho"],
      weathers: ["quente", "ameno"],
      styles: ["colorido", "conforto", "camadas"],
      boldness: 2,
      comfort: 3,
      elegance: 2,
      image: "assets/clothes/top-linen-shirt-terracotta.jpg"
    },
    {
      id: "top-turtle-emerald",
      name: "Tricô Gola Alta Esmeralda",
      category: "top",
      shape: "turtleneck",
      genders: ["feminino", "masculino", "nao-binario"],
      color: "#1B6B4F",
      colorName: "Verde Esmeralda",
      undertone: "frio",
      occasions: ["elegante", "trabalho", "noite", "divertida"],
      weathers: ["frio", "chuva", "ameno"],
      styles: ["classico", "colorido", "camadas"],
      boldness: 2,
      comfort: 3,
      elegance: 3,
      image: "assets/clothes/top-turtleneck-emerald.jpg"
    },
    {
      id: "top-tee-lilac",
      name: "T-Shirt Criativa Lavanda",
      category: "top",
      shape: "tee",
      genders: ["feminino", "masculino", "nao-binario"],
      color: "#C9B6E4",
      colorName: "Lavanda",
      undertone: "frio",
      occasions: ["divertida", "casual", "passeio"],
      weathers: ["quente", "ameno"],
      styles: ["colorido", "conforto"],
      boldness: 3,
      comfort: 3,
      elegance: 1,
      image: "assets/clothes/top-graphic-tee-lilac.jpg"
    },
    {
      id: "top-tank-black",
      name: "Regata Canelada Preta",
      category: "top",
      shape: "tank",
      genders: ["feminino", "nao-binario"],
      color: "#201E1D",
      colorName: "Preto",
      undertone: "neutro",
      occasions: ["casual", "noite", "elegante", "passeio", "trabalho"],
      weathers: ["quente", "ameno", "frio"],
      styles: ["minimalista", "classico", "conforto"],
      boldness: 1,
      comfort: 3,
      elegance: 2,
      image: "assets/clothes/top-ribbed-tank-black.jpg"
    },
    {
      id: "top-corset-burgundy",
      name: "Top Corset Estruturado Vinho",
      category: "top",
      shape: "corset",
      genders: ["feminino", "nao-binario"],
      color: "#732338",
      colorName: "Vinho Bordô",
      undertone: "frio",
      occasions: ["noite", "divertida", "elegante"],
      weathers: ["quente", "ameno"],
      styles: ["colorido", "minimalista"],
      boldness: 3,
      comfort: 2,
      elegance: 3,
      image: "assets/clothes/top-cropped-corset-burgundy.svg"
    },
    {
      id: "top-striped-navy",
      name: "Suéter Listrado Breton",
      category: "top",
      shape: "striped-knit",
      genders: ["feminino", "masculino", "nao-binario"],
      color: "#EFE9DD",
      colorName: "Creme & Marinho",
      undertone: "neutro",
      occasions: ["casual", "trabalho", "passeio", "divertida"],
      weathers: ["ameno", "frio", "chuva"],
      styles: ["classico", "conforto"],
      boldness: 2,
      comfort: 3,
      elegance: 2,
      image: "assets/clothes/top-striped-knit-navy.svg"
    },

    // CALÇAS, SHORTS & SAIAS (14)
    {
      id: "bottom-skirt-flare-blush",
      name: "Saia Curta Godê Rosa Antigo",
      category: "bottom",
      shape: "flare-skirt",
      genders: ["feminino", "nao-binario"],
      color: "#DDA7AC",
      colorName: "Rosa Antigo",
      undertone: "frio",
      occasions: ["romantico", "casual", "divertida", "passeio"],
      weathers: ["quente", "ameno"],
      styles: ["colorido", "conforto"],
      boldness: 2,
      comfort: 3,
      elegance: 2,
      image: "assets/clothes/bottom-skirt-flare-blush.svg"
    },
    {
      id: "bottom-skirt-pencil-black",
      name: "Saia Lápis Social Preta",
      category: "bottom",
      shape: "pencil-skirt",
      genders: ["feminino", "nao-binario"],
      color: "#22201F",
      colorName: "Preto Social",
      undertone: "neutro",
      occasions: ["trabalho", "elegante", "noite"],
      weathers: ["ameno", "frio", "quente", "chuva"],
      styles: ["classico", "minimalista"],
      boldness: 1,
      comfort: 2,
      elegance: 3,
      image: "assets/clothes/bottom-skirt-pencil-black.svg"
    },
    {
      id: "bottom-pants-wide-butter",
      name: "Calça Pantalona Linho Manteiga",
      category: "bottom",
      shape: "wide-pants",
      genders: ["feminino", "nao-binario"],
      color: "#EDE0B8",
      colorName: "Amarelo Manteiga",
      undertone: "quente",
      occasions: ["elegante", "casual", "trabalho", "romantico", "passeio"],
      weathers: ["quente", "ameno"],
      styles: ["minimalista", "conforto", "classico"],
      boldness: 2,
      comfort: 3,
      elegance: 3,
      image: "assets/clothes/bottom-pants-wide-butter.svg"
    },
    {
      id: "bottom-skort-rose",
      name: "Short-Saia Alfaiataria Rosé",
      category: "bottom",
      shape: "skort",
      genders: ["feminino", "nao-binario"],
      color: "#E4B2B7",
      colorName: "Rosé Suave",
      undertone: "frio",
      occasions: ["casual", "romantico", "passeio", "divertida"],
      weathers: ["quente", "ameno"],
      styles: ["conforto", "colorido"],
      boldness: 2,
      comfort: 3,
      elegance: 2,
      image: "assets/clothes/bottom-skort-tailored-rose.svg"
    },
    {
      id: "bottom-chino-olive",
      name: "Calça Chino Verde Musgo",
      category: "bottom",
      shape: "pants",
      genders: ["masculino", "nao-binario", "feminino"],
      color: "#556446",
      colorName: "Verde Musgo",
      undertone: "quente",
      occasions: ["trabalho", "casual", "passeio", "elegante"],
      weathers: ["ameno", "frio", "chuva", "quente"],
      styles: ["classico", "conforto"],
      boldness: 1,
      comfort: 3,
      elegance: 2,
      image: "assets/clothes/bottom-chino-olive.svg"
    },
    {
      id: "bottom-shorts-charcoal",
      name: "Bermuda Alfaiataria Grafite",
      category: "bottom",
      shape: "shorts",
      genders: ["masculino", "nao-binario"],
      color: "#3F4349",
      colorName: "Cinza Grafite",
      undertone: "frio",
      occasions: ["casual", "passeio", "divertida"],
      weathers: ["quente", "ameno"],
      styles: ["minimalista", "conforto"],
      boldness: 1,
      comfort: 3,
      elegance: 2,
      image: "assets/clothes/bottom-shorts-tailored-charcoal.svg"
    },
    {
      id: "bottom-pants-camel",
      name: "Calça Alfaiataria Caramelo",
      category: "bottom",
      shape: "pants",
      genders: ["feminino", "masculino", "nao-binario"],
      color: "#C49A6C",
      colorName: "Caramelo",
      undertone: "quente",
      occasions: ["elegante", "trabalho", "casual", "noite"],
      weathers: ["ameno", "frio", "chuva", "quente"],
      styles: ["classico", "minimalista"],
      boldness: 1,
      comfort: 2,
      elegance: 3,
      image: "assets/clothes/bottom-tailored-pants-camel.jpg"
    },
    {
      id: "bottom-jeans-wide",
      name: "Calça Jeans Wide Leg Azul",
      category: "bottom",
      shape: "wide-jeans",
      genders: ["feminino", "masculino", "nao-binario"],
      color: "#44688F",
      colorName: "Jeans Médio",
      undertone: "neutro",
      occasions: ["casual", "divertida", "passeio", "trabalho"],
      weathers: ["ameno", "frio", "chuva", "quente"],
      styles: ["conforto", "classico"],
      boldness: 1,
      comfort: 3,
      elegance: 1,
      image: "assets/clothes/bottom-jeans-wide-blue.svg"
    },
    {
      id: "bottom-culotte-white",
      name: "Calça Pantacourt Off-White",
      category: "bottom",
      shape: "culotte",
      genders: ["feminino", "nao-binario"],
      color: "#F3EFE7",
      colorName: "Off-White",
      undertone: "neutro",
      occasions: ["elegante", "casual", "passeio", "trabalho"],
      weathers: ["quente", "ameno"],
      styles: ["minimalista", "conforto"],
      boldness: 1,
      comfort: 3,
      elegance: 3,
      image: "assets/clothes/bottom-culotte-white.svg"
    },
    {
      id: "bottom-leather-black",
      name: "Calça Reta Couro Preta",
      category: "bottom",
      shape: "leather-pants",
      genders: ["feminino", "masculino", "nao-binario"],
      color: "#222020",
      colorName: "Preto Acetinado",
      undertone: "frio",
      occasions: ["noite", "elegante", "trabalho", "divertida"],
      weathers: ["frio", "chuva", "ameno"],
      styles: ["minimalista", "classico"],
      boldness: 2,
      comfort: 2,
      elegance: 3,
      image: "assets/clothes/bottom-leather-pants-black.svg"
    },
    {
      id: "bottom-skirt-wine",
      name: "Saia Midi Plissada Vinho",
      category: "bottom",
      shape: "midi-skirt",
      genders: ["feminino", "nao-binario"],
      color: "#6E2335",
      colorName: "Vinho Bordô",
      undertone: "frio",
      occasions: ["elegante", "noite", "divertida", "trabalho"],
      weathers: ["ameno", "quente", "frio"],
      styles: ["colorido", "classico"],
      boldness: 2,
      comfort: 2,
      elegance: 3,
      image: "assets/clothes/bottom-midi-skirt-wine.jpg"
    },
    {
      id: "bottom-shorts-beige",
      name: "Bermuda Linho Areia",
      category: "bottom",
      shape: "shorts",
      genders: ["feminino", "masculino", "nao-binario"],
      color: "#DDD0B8",
      colorName: "Bege Areia",
      undertone: "quente",
      occasions: ["casual", "passeio", "divertida"],
      weathers: ["quente", "ameno"],
      styles: ["minimalista", "conforto"],
      boldness: 1,
      comfort: 3,
      elegance: 2,
      image: "assets/clothes/bottom-shorts-linen-beige.svg"
    },
    {
      id: "bottom-shorts-denim",
      name: "Short Alfaiataria Jeans Escuro",
      category: "bottom",
      shape: "shorts-denim",
      genders: ["feminino", "nao-binario"],
      color: "#283A57",
      colorName: "Índigo Escuro",
      undertone: "frio",
      occasions: ["casual", "divertida", "passeio"],
      weathers: ["quente", "ameno"],
      styles: ["conforto", "classico"],
      boldness: 2,
      comfort: 3,
      elegance: 1,
      image: "assets/clothes/bottom-shorts-denim-dark.svg"
    },
    {
      id: "bottom-shorts-terra",
      name: "Short Cintura Alta Terracota",
      category: "bottom",
      shape: "shorts-tailored",
      genders: ["feminino", "nao-binario"],
      color: "#B45638",
      colorName: "Terracota",
      undertone: "quente",
      occasions: ["passeio", "divertida", "casual"],
      weathers: ["quente", "ameno"],
      styles: ["colorido", "conforto"],
      boldness: 3,
      comfort: 3,
      elegance: 2,
      image: "assets/clothes/bottom-shorts-tailored-terracotta.svg"
    },

    // TERCEIRAS PEÇAS (4)
    {
      id: "outer-blazer-navy",
      name: "Blazer Estruturado Marinho",
      category: "outer",
      shape: "blazer",
      genders: ["feminino", "masculino", "nao-binario"],
      color: "#1E2E4A",
      colorName: "Azul Marinho",
      undertone: "frio",
      occasions: ["elegante", "trabalho", "noite", "casual"],
      weathers: ["ameno", "frio", "chuva"],
      styles: ["classico", "camadas", "minimalista"],
      boldness: 1,
      comfort: 2,
      elegance: 3,
      image: "assets/clothes/outer-blazer-navy.svg"
    },
    {
      id: "outer-bomber-black",
      name: "Jaqueta Bomber Preta",
      category: "outer",
      shape: "bomber",
      genders: ["masculino", "nao-binario", "feminino"],
      color: "#1D1D1F",
      colorName: "Preto Fosco",
      undertone: "neutro",
      occasions: ["casual", "noite", "divertida", "passeio"],
      weathers: ["ameno", "frio", "chuva"],
      styles: ["minimalista", "conforto", "camadas"],
      boldness: 2,
      comfort: 3,
      elegance: 2,
      image: "assets/clothes/outer-bomber-black.svg"
    },
    {
      id: "outer-trench-beige",
      name: "Trench Coat Clássico Cáqui",
      category: "outer",
      shape: "trench",
      genders: ["feminino", "masculino", "nao-binario"],
      color: "#C4A77D",
      colorName: "Cáqui",
      undertone: "quente",
      occasions: ["elegante", "trabalho", "casual", "passeio"],
      weathers: ["chuva", "frio", "ameno"],
      styles: ["classico", "camadas"],
      boldness: 1,
      comfort: 2,
      elegance: 3,
      image: "assets/clothes/outer-trench-beige.svg"
    },
    {
      id: "outer-jacket-pink",
      name: "Jaqueta Cropped Fúcsia",
      category: "outer",
      shape: "jacket",
      genders: ["feminino", "nao-binario"],
      color: "#D9446D",
      colorName: "Fúcsia Coral",
      undertone: "quente",
      occasions: ["divertida", "casual", "noite", "passeio"],
      weathers: ["ameno", "frio", "chuva"],
      styles: ["colorido", "camadas"],
      boldness: 3,
      comfort: 3,
      elegance: 1,
      image: "assets/clothes/outer-jacket-denim-pink.svg"
    },

    // CALÇADOS (6)
    {
      id: "shoe-derby-caramel",
      name: "Sapato Derby Couro Caramelo",
      category: "shoe",
      shape: "derby",
      genders: ["masculino", "nao-binario"],
      color: "#8E542D",
      colorName: "Caramelo Couro",
      undertone: "quente",
      occasions: ["trabalho", "elegante", "noite", "casual"],
      weathers: ["ameno", "frio", "chuva", "quente"],
      styles: ["classico", "minimalista"],
      boldness: 1,
      comfort: 2,
      elegance: 3,
      image: "assets/clothes/shoe-derby-caramel.svg"
    },
    {
      id: "shoe-pump-nude",
      name: "Scarpin Bico Fino Nude",
      category: "shoe",
      shape: "pump",
      genders: ["feminino", "nao-binario"],
      color: "#D4AF91",
      colorName: "Nude Dourado",
      undertone: "quente",
      occasions: ["elegante", "trabalho", "noite"],
      weathers: ["quente", "ameno", "frio"],
      styles: ["classico", "minimalista"],
      boldness: 1,
      comfort: 1,
      elegance: 3,
      image: "assets/clothes/shoe-pump-nude.svg"
    },
    {
      id: "shoe-sandal-gold",
      name: "Sandália Tiras Dourada",
      category: "shoe",
      shape: "sandal-gold",
      genders: ["feminino", "nao-binario"],
      color: "#CFA455",
      colorName: "Ouro Champanhe",
      undertone: "quente",
      occasions: ["elegante", "noite", "passeio", "divertida"],
      weathers: ["quente", "ameno"],
      styles: ["colorido", "classico", "vestidos"],
      boldness: 2,
      comfort: 2,
      elegance: 3,
      image: "assets/clothes/shoe-sandal-strappy-gold.svg"
    },
    {
      id: "shoe-sneaker-white",
      name: "Tênis Branco Minimalista",
      category: "shoe",
      shape: "sneaker",
      genders: ["feminino", "masculino", "nao-binario"],
      color: "#F3F2EE",
      colorName: "Branco Puro",
      undertone: "neutro",
      occasions: ["casual", "divertida", "passeio", "trabalho"],
      weathers: ["quente", "ameno", "frio"],
      styles: ["conforto", "minimalista"],
      boldness: 1,
      comfort: 3,
      elegance: 1,
      image: "assets/clothes/shoe-sneaker-white.jpg"
    },
    {
      id: "shoe-loafer-burgundy",
      name: "Mocassim Couro Bordô",
      category: "shoe",
      shape: "loafer",
      genders: ["feminino", "masculino", "nao-binario"],
      color: "#6A1E30",
      colorName: "Bordô Verniz",
      undertone: "frio",
      occasions: ["trabalho", "casual", "elegante", "divertida"],
      weathers: ["ameno", "frio", "chuva"],
      styles: ["classico", "conforto"],
      boldness: 2,
      comfort: 3,
      elegance: 2,
      image: "assets/clothes/shoe-loafer-burgundy.svg"
    },
    {
      id: "shoe-boot-black",
      name: "Bota Chelsea Couro Preto",
      category: "shoe",
      shape: "boot",
      genders: ["feminino", "masculino", "nao-binario"],
      color: "#22201F",
      colorName: "Preto",
      undertone: "neutro",
      occasions: ["frio", "chuva", "noite", "casual", "trabalho", "divertida"],
      weathers: ["frio", "chuva", "ameno"],
      styles: ["classico", "conforto"],
      boldness: 2,
      comfort: 3,
      elegance: 2,
      image: "assets/clothes/shoe-boot-black.svg"
    },

    // ACESSÓRIOS (4)
    {
      id: "acc-watch-steel",
      name: "Relógio Aço & Couro Marrom",
      category: "accessory",
      shape: "watch",
      genders: ["masculino", "nao-binario", "feminino"],
      color: "#8E96A0",
      colorName: "Aço & Couro",
      undertone: "neutro",
      occasions: ["trabalho", "elegante", "casual", "noite", "passeio"],
      weathers: ["quente", "ameno", "frio", "chuva"],
      styles: ["classico", "minimalista"],
      boldness: 1,
      comfort: 3,
      elegance: 3,
      image: "assets/clothes/acc-watch-steel.svg"
    },
    {
      id: "acc-bag-gold",
      name: "Bolsa Caramelo & Corrente",
      category: "accessory",
      shape: "bag",
      genders: ["feminino", "nao-binario"],
      color: "#B47541",
      colorName: "Caramelo Ouro",
      undertone: "quente",
      occasions: ["elegante", "casual", "noite", "trabalho", "passeio"],
      weathers: ["quente", "ameno", "frio", "chuva"],
      styles: ["classico", "minimalista"],
      boldness: 1,
      comfort: 3,
      elegance: 3,
      image: "assets/clothes/acc-bag-gold-chain.svg"
    },
    {
      id: "acc-scarf-printed",
      name: "Lenço Seda Estampado",
      category: "accessory",
      shape: "scarf",
      genders: ["feminino", "masculino", "nao-binario"],
      color: "#2A4D8F",
      colorName: "Cobalto & Coral",
      undertone: "neutro",
      occasions: ["divertida", "elegante", "casual", "passeio"],
      weathers: ["ameno", "frio", "chuva", "quente"],
      styles: ["colorido", "camadas"],
      boldness: 3,
      comfort: 3,
      elegance: 2,
      image: "assets/clothes/acc-scarf-printed.svg"
    },
    {
      id: "acc-earrings-silver",
      name: "Argolas Esculturais Prata",
      category: "accessory",
      shape: "earrings",
      genders: ["feminino", "nao-binario"],
      color: "#C4CCD6",
      colorName: "Prata",
      undertone: "frio",
      occasions: ["elegante", "noite", "trabalho", "divertida", "casual"],
      weathers: ["quente", "ameno", "frio", "chuva"],
      styles: ["minimalista", "classico"],
      boldness: 2,
      comfort: 3,
      elegance: 3,
      image: "assets/clothes/acc-earrings-silver.svg"
    }
  ];

  const state = {
    gender: "feminino",
    skinId: "morena-quente",
    hairTexture: "crespo",
    hairPref: "preso",
    activeHairId: "afro-puff",
    hairOffset: 0,
    occasionId: "elegante",
    weatherId: "ameno",
    preferences: ["classico", "camadas", "vestidos"],
    activeTweaks: [],
    catalogFilter: "all",
    viewMode: "mannequin",
    generationCount: 1,
    lockedSlots: {},
    seenComboKeys: new Set(),
    looks: [],
    activeLookIdx: 0,
    wardrobe: [],
    savedLooks: [],
    quizAnswers: { depth: "media", veins: "quente", metal: "quente" }
  };

  function getRemovedIds() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.REMOVED_IDS);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveRemovedIds(ids) {
    try {
      localStorage.setItem(STORAGE_KEYS.REMOVED_IDS, JSON.stringify(ids));
    } catch {
      // ignore
    }
  }

  function loadWardrobe() {
    const removed = new Set(getRemovedIds());
    let custom = [];
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.CUSTOM_WARDROBE);
      custom = raw ? JSON.parse(raw) : [];
    } catch {
      custom = [];
    }
    return [...custom, ...BASE_WARDROBE].filter((i) => !removed.has(i.id));
  }

  function saveCustomItem(item) {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.CUSTOM_WARDROBE);
      const custom = raw ? JSON.parse(raw) : [];
      custom.unshift(item);
      localStorage.setItem(STORAGE_KEYS.CUSTOM_WARDROBE, JSON.stringify(custom));
    } catch {
      // ignore
    }
  }

  function removePieceFromWardrobe(itemId) {
    // Remove from custom if present, and mark base as removed
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.CUSTOM_WARDROBE);
      const custom = raw ? JSON.parse(raw) : [];
      const nextCustom = custom.filter((i) => i.id !== itemId);
      localStorage.setItem(STORAGE_KEYS.CUSTOM_WARDROBE, JSON.stringify(nextCustom));
    } catch {
      // ignore
    }
    const removed = getRemovedIds();
    if (!removed.includes(itemId)) {
      removed.push(itemId);
      saveRemovedIds(removed);
    }
    state.wardrobe = loadWardrobe();
    // Clean locks referring to deleted piece
    Object.keys(state.lockedSlots).forEach((slot) => {
      if (state.lockedSlots[slot] === itemId) delete state.lockedSlots[slot];
    });
  }

  function restoreDefaultWardrobe() {
    saveRemovedIds([]);
    state.wardrobe = loadWardrobe();
  }

  function loadSavedLooks() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.SAVED_LOOKS);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function persistSavedLooks() {
    try {
      localStorage.setItem(STORAGE_KEYS.SAVED_LOOKS, JSON.stringify(state.savedLooks));
    } catch {
      // ignore
    }
  }

  function getSkin() {
    return SKIN_PROFILES.find((s) => s.id === state.skinId) || SKIN_PROFILES[0];
  }

  function getUndertoneCompatibility(item, skin) {
    if (item.undertone === skin.undertone) {
      return { label: "Harmonia Perfeita", cls: "compat-perfect", bonus: 22 };
    }
    if (item.undertone === "neutro" || skin.undertone === "neutro") {
      return { label: "Neutro Versátil", cls: "compat-versatile", bonus: 14 };
    }
    return { label: "Contraste Ousado", cls: "compat-bold", bonus: 3 };
  }

  function getRecommendedHairstyles() {
    const scored = HAIRSTYLES.map((h) => {
      let s = 10;
      if (h.texture === state.hairTexture) s += 45;
      if (h.genders.includes(state.gender)) s += 30;
      else s -= 25;
      if (h.pref === state.hairPref) s += 20;
      if (h.occasions.includes(state.occasionId)) s += 12;
      return { h, s };
    }).sort((a, b) => b.s - a.s);

    const pool = scored.slice(0, 6).map((x) => x.h);
    const start = state.hairOffset % Math.max(1, pool.length - 2);
    const three = pool.slice(start, start + 3);
    if (three.length && !three.some((x) => x.id === state.activeHairId)) {
      state.activeHairId = three[0].id;
    }
    return three;
  }

  function scorePiece(item, skin) {
    let score = 40;
    const compat = getUndertoneCompatibility(item, skin);
    score += compat.bonus;

    const genders = item.genders || ["feminino", "masculino", "nao-binario"];
    if (genders.includes(state.gender)) score += 32;
    else score -= 45;

    score += item.occasions.includes(state.occasionId) ? 24 : -10;
    score += item.weathers.includes(state.weatherId) || item.weathers.includes("todos") ? 18 : -24;

    if (
      state.weatherId === "quente" &&
      (item.shape === "turtleneck" || item.category === "outer" || item.shape === "leather-pants" || item.shape === "dress-knit")
    ) {
      score -= 38;
    }
    if (
      (state.weatherId === "frio" || state.weatherId === "chuva") &&
      (item.shape.startsWith("shorts") || item.shape === "tank" || item.shape === "dress-mini" || item.shape === "sandal-gold")
    ) {
      score -= 26;
    }
    if (state.weatherId === "chuva" && (item.shape === "pump" || item.shape === "sandal-gold")) {
      score -= 18;
    }

    for (const pref of state.preferences) {
      if (item.styles.includes(pref)) score += 8;
    }

    if (state.activeTweaks.includes("mais-ousado")) score += item.boldness * 9;
    if (state.activeTweaks.includes("mais-neutro")) score += (4 - item.boldness) * 8;
    if (state.activeTweaks.includes("mais-conforto")) score += item.comfort * 8;
    if (state.activeTweaks.includes("mais-elegante")) score += item.elegance * 9;

    return score;
  }

  function buildComboKey(pieces) {
    return ["set", "dress", "top", "bottom", "outer", "shoe", "accessory"]
      .map((s) => (pieces[s] ? pieces[s].id : "none"))
      .join("|");
  }

  function getItemById(id) {
    return state.wardrobe.find((i) => i.id === id) || null;
  }

  function pickCandidates(category, skin) {
    return state.wardrobe
      .filter((i) => i.category === category)
      .map((item) => ({ item, score: scorePiece(item, skin) }))
      .sort((a, b) => b.score - a.score);
  }

  function generateThreeLooks(isRegenerate = false) {
    const skin = getSkin();
    const sets = pickCandidates("set", skin);
    const dresses = pickCandidates("dress", skin);
    const tops = pickCandidates("top", skin);
    const bottoms = pickCandidates("bottom", skin);
    const outers = pickCandidates("outer", skin);
    const shoes = pickCandidates("shoe", skin);
    const accs = pickCandidates("accessory", skin);

    const includeOuter =
      state.weatherId === "frio" ||
      state.weatherId === "chuva" ||
      state.preferences.includes("camadas") ||
      (state.weatherId === "ameno" && state.occasionId !== "passeio");

    const outerPool = includeOuter ? [outers[0], outers[1], null].filter(Boolean) : [null, outers[0]].filter((x, i, a) => i === 0 || x);
    const maxShoe = Math.min(shoes.length, 4);
    const maxAcc = Math.min(accs.length, 3);
    const allCombos = [];

    // Combos Separates (Top + Bottom)
    if (!state.lockedSlots.dress && !state.lockedSlots.set && tops.length && bottoms.length && shoes.length) {
      const maxTop = Math.min(tops.length, 5);
      const maxBot = Math.min(bottoms.length, 5);

      for (let ti = 0; ti < maxTop; ti++) {
        for (let bi = 0; bi < maxBot; bi++) {
          for (const oi of outerPool) {
            for (let si = 0; si < Math.max(1, maxShoe); si++) {
              for (let ai = 0; ai < Math.max(1, maxAcc); ai++) {
                const pieces = {
                  top: state.lockedSlots.top ? getItemById(state.lockedSlots.top) : tops[ti].item,
                  bottom: state.lockedSlots.bottom ? getItemById(state.lockedSlots.bottom) : bottoms[bi].item,
                  outer: state.lockedSlots.outer ? getItemById(state.lockedSlots.outer) : oi ? oi.item : null,
                  shoe: state.lockedSlots.shoe ? getItemById(state.lockedSlots.shoe) : shoes[si]?.item || null,
                  accessory: state.lockedSlots.accessory ? getItemById(state.lockedSlots.accessory) : accs[ai]?.item || null
                };

                let total =
                  scorePiece(pieces.top, skin) +
                  scorePiece(pieces.bottom, skin) +
                  (pieces.shoe ? scorePiece(pieces.shoe, skin) : 0) +
                  (pieces.accessory ? scorePiece(pieces.accessory, skin) : 0);

                if (pieces.outer) {
                  total += scorePiece(pieces.outer, skin);
                  if (state.weatherId === "quente") total -= 32;
                } else {
                  if (state.weatherId === "frio" || state.weatherId === "chuva") total -= 28;
                  total += 66;
                }

                if (pieces.top && pieces.bottom && pieces.top.colorName === pieces.bottom.colorName) total -= 14;

                const key = buildComboKey(pieces);
                const jitter = isRegenerate ? Math.random() * 14 : Math.random() * 4;
                const seenPenalty = state.seenComboKeys.has(key) ? 45 : 0;

                allCombos.push({
                  type: "separates",
                  key,
                  pieces,
                  rawScore: total,
                  sortScore: total - seenPenalty + jitter
                });
              }
            }
          }
        }
      }
    }

    // Combos Vestido (Feminino / Não Binário, ou quando travado)
    const allowDresses = state.gender !== "masculino" || state.lockedSlots.dress;
    if (allowDresses && !state.lockedSlots.top && !state.lockedSlots.bottom && !state.lockedSlots.set && dresses.length && shoes.length) {
      const maxDress = Math.min(dresses.length, 4);
      for (let di = 0; di < maxDress; di++) {
        for (const oi of outerPool) {
          for (let si = 0; si < Math.max(1, maxShoe); si++) {
            for (let ai = 0; ai < Math.max(1, maxAcc); ai++) {
              const dressItem = state.lockedSlots.dress ? getItemById(state.lockedSlots.dress) : dresses[di].item;
              const pieces = {
                dress: dressItem,
                outer: state.lockedSlots.outer ? getItemById(state.lockedSlots.outer) : oi ? oi.item : null,
                shoe: state.lockedSlots.shoe ? getItemById(state.lockedSlots.shoe) : shoes[si]?.item || null,
                accessory: state.lockedSlots.accessory ? getItemById(state.lockedSlots.accessory) : accs[ai]?.item || null
              };

              let total =
                scorePiece(pieces.dress, skin) * 2 +
                (state.preferences.includes("vestidos") ? 18 : 6) +
                (pieces.shoe ? scorePiece(pieces.shoe, skin) : 0) +
                (pieces.accessory ? scorePiece(pieces.accessory, skin) : 0);

              if (pieces.outer) {
                total += scorePiece(pieces.outer, skin);
                if (state.weatherId === "quente") total -= 32;
              } else {
                if (state.weatherId === "frio" || state.weatherId === "chuva") total -= 26;
                total += 66;
              }

              const key = buildComboKey(pieces);
              const jitter = isRegenerate ? Math.random() * 14 : Math.random() * 4;
              const seenPenalty = state.seenComboKeys.has(key) ? 45 : 0;

              allCombos.push({
                type: "dress",
                key,
                pieces,
                rawScore: total,
                sortScore: total - seenPenalty + jitter
              });
            }
          }
        }
      }
    }

    // Combos Conjunto Coordenado
    const allowSets = state.gender !== "masculino" || state.lockedSlots.set;
    if (allowSets && !state.lockedSlots.top && !state.lockedSlots.bottom && !state.lockedSlots.dress && sets.length && shoes.length) {
      for (let si0 = 0; si0 < sets.length; si0++) {
        for (let si = 0; si < Math.max(1, maxShoe); si++) {
          for (let ai = 0; ai < Math.max(1, maxAcc); ai++) {
            const setItem = state.lockedSlots.set ? getItemById(state.lockedSlots.set) : sets[si0].item;
            const pieces = {
              set: setItem,
              shoe: state.lockedSlots.shoe ? getItemById(state.lockedSlots.shoe) : shoes[si]?.item || null,
              accessory: state.lockedSlots.accessory ? getItemById(state.lockedSlots.accessory) : accs[ai]?.item || null
            };
            const setScore = scorePiece(pieces.set, skin);
            const total =
              setScore * 2 +
              66 +
              (pieces.shoe ? scorePiece(pieces.shoe, skin) : 0) +
              (pieces.accessory ? scorePiece(pieces.accessory, skin) : 0);
            const key = buildComboKey(pieces);
            const jitter = isRegenerate ? Math.random() * 14 : Math.random() * 4;
            const seenPenalty = state.seenComboKeys.has(key) ? 45 : 0;

            allCombos.push({
              type: "set",
              key,
              pieces,
              rawScore: total,
              sortScore: total - seenPenalty + jitter
            });
          }
        }
      }
    }

    allCombos.sort((a, b) => b.sortScore - a.sortScore);

    const picked = [];
    const seenLocal = new Set();
    const bestDress = allowDresses && !state.lockedSlots.top && !state.lockedSlots.bottom && !state.lockedSlots.set ? allCombos.find((c) => c.type === "dress") : null;
    const bestSet = allowSets && !state.lockedSlots.top && !state.lockedSlots.bottom && !state.lockedSlots.dress ? allCombos.find((c) => c.type === "set") : null;

    for (const combo of allCombos) {
      if (seenLocal.has(combo.key)) continue;
      const anchorA = combo.pieces.set?.id || combo.pieces.dress?.id || `${combo.pieces.top?.id}|${combo.pieces.bottom?.id}`;
      const tooSimilar = picked.some((p) => {
        const anchorB = p.pieces.set?.id || p.pieces.dress?.id || `${p.pieces.top?.id}|${p.pieces.bottom?.id}`;
        return anchorA === anchorB;
      });
      if (tooSimilar && picked.length < 3 && allCombos.length > 8) continue;
      seenLocal.add(combo.key);
      picked.push(combo);
      if (picked.length === 3) break;
    }

    if (bestDress && picked.length === 3 && !picked.some((p) => p.type === "dress")) {
      picked[1] = bestDress;
    }
    if (bestSet && picked.length === 3 && !picked.some((p) => p.type === "set")) {
      picked[2] = bestSet;
    }

    const titlesByOccasion = {
      elegante: ["Elegância Natural", "Alfaiataria Iluminada", "Silhueta Refinada"],
      romantico: ["Charme Romântico", "Leveza & Delicadeza", "Doce Movimento"],
      casual: ["Casual Sem Esforço", "Chic do Dia a Dia", "Leveza Urbana"],
      divertida: ["Explosão Criativa", "Mix de Personalidade", "Cor & Movimento"],
      trabalho: ["Social Moderno", "Foco & Sofisticação", "Presença Versátil"],
      noite: ["Magnetismo Noturno", "Silhueta Marcante", "Brilho Discreto"],
      passeio: ["Brisa & Leveza", "Conforto Solar", "Passeio Perfeito"]
    };

    const titles = titlesByOccasion[state.occasionId] || ["Proposta 01", "Proposta 02", "Proposta 03"];

    state.looks = picked.map((combo, idx) => {
      state.seenComboKeys.add(combo.key);
      const pct = Math.min(99, Math.max(83, Math.round(78 + (combo.rawScore / 450) * 21)));
      const suffix = combo.type === "dress" ? " (Vestido)" : combo.type === "set" ? " (Conjunto)" : "";
      return {
        title: `${titles[idx]}${suffix}`,
        scorePct: pct,
        pieces: combo.pieces,
        rationale: buildRationale(combo.pieces, skin)
      };
    });

    state.activeLookIdx = 0;
  }

  function buildRationale(pieces, skin) {
    const occ = OCCASIONS.find((o) => o.id === state.occasionId);
    const weather = WEATHERS.find((w) => w.id === state.weatherId);
    const itemsList = [pieces.set, pieces.dress, pieces.top, pieces.bottom, pieces.outer, pieces.shoe, pieces.accessory].filter(Boolean);
    const perfectCount = itemsList.filter(
      (i) => i.undertone === skin.undertone || i.undertone === "neutro"
    ).length;

    let mainHarmony = "Look personalizado com suas peças selecionadas";
    if (pieces.set) {
      mainHarmony = `O <strong>${pieces.set.name}</strong> entrega um visual coordenado e super atual`;
    } else if (pieces.dress) {
      mainHarmony = `O <strong>${pieces.dress.name}</strong> cria uma silhueta alongada e feminina`;
    } else if (pieces.top && pieces.bottom) {
      mainHarmony = `A dupla <strong>${pieces.top.colorName} + ${pieces.bottom.colorName}</strong> equilibra o ponto focal`;
    }

    const layerNote = pieces.outer
      ? `A terceira peça (${pieces.outer.name}) adiciona textura e estrutura no clima ${weather.label.toLowerCase()}.`
      : `Sem camadas extras, o caimento fica leve para o clima ${weather.label.toLowerCase()}.`;

    const extraText = pieces.shoe ? ` combinado com <strong>${pieces.shoe.name}</strong>` : "";

    return `Para pele <strong>${skin.name} (${skin.undertoneLabel})</strong> na ocasião <strong>${occ.label}</strong>: ${perfectCount} de ${itemsList.length} peças harmonizam com seu subtom. ${mainHarmony}${extraText}. ${layerNote}`;
  }

  function createCustomGarmentDataUri(category, color) {
    let shapePath = "";
    if (category === "set") {
      shapePath = `<path d="M68,26 L132,26 L142,88 L58,88 Z M60,98 L140,98 L150,174 L50,174 Z" fill="${color}"/>`;
    } else if (category === "dress") {
      shapePath = `<path d="M74,30 L126,30 L146,172 Q100,182 54,172 Z" fill="${color}"/>`;
    } else if (category === "top") {
      shapePath = `<path d="M72,38 L44,58 L54,84 L68,72 L70,154 L130,154 L132,72 L146,84 L156,58 L128,38 Q100,52 72,38 Z" fill="${color}"/>`;
    } else if (category === "bottom") {
      shapePath = `<path d="M68,36 L132,36 L144,162 L106,164 L100,82 L94,164 L56,162 Z" fill="${color}"/>`;
    } else if (category === "outer") {
      shapePath = `<path d="M68,34 L42,56 L36,144 L54,148 L64,84 L64,162 L136,162 L136,84 L146,148 L164,144 L158,56 L132,34 L100,72 Z" fill="${color}"/>`;
    } else if (category === "shoe") {
      shapePath = `<path d="M44,116 L84,116 L90,140 L146,144 L146,158 L40,158 Z" fill="${color}"/>`;
    } else {
      shapePath = `<rect x="54" y="66" width="92" height="72" rx="12" fill="${color}"/><path d="M76,66 C76,30 124,30 124,66" fill="none" stroke="#C5A059" stroke-width="4"/>`;
    }
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><rect width="200" height="200" fill="#FAF8F5"/>${shapePath}</svg>`;
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }

  function renderProfileControls() {
    document.getElementById("genderGroup").innerHTML = GENDERS.map(
      (g) => `
      <button type="button" class="seg-btn ${g.id === state.gender ? "active" : ""}" data-gender="${g.id}" role="radio" aria-checked="${g.id === state.gender}">
        ${g.label}
      </button>
    `
    ).join("");

    document.getElementById("skinGrid").innerHTML = SKIN_PROFILES.map(
      (s) => `
      <button type="button" class="skin-option ${s.id === state.skinId ? "active" : ""}" data-skin="${s.id}" role="radio" aria-checked="${s.id === state.skinId}">
        <span class="skin-swatch" style="background:${s.hex};"></span>
        <span>
          <span class="skin-name">${s.name}</span>
          <span class="skin-sub">${s.undertoneLabel}</span>
        </span>
      </button>
    `
    ).join("");

    const skin = getSkin();
    document.getElementById("skinInsightBox").innerHTML = `
      <strong>Diagnóstico da IA (${skin.name}):</strong> ${skin.paletteTip}
    `;

    document.getElementById("hairTextureGrid").innerHTML = HAIR_TEXTURES.map(
      (ht) => `
      <button type="button" class="choice-chip ${ht.id === state.hairTexture ? "active" : ""}" data-hair-tex="${ht.id}">
        <span>${ht.icon}</span>
        <span>${ht.label}<span class="chip-sub">${ht.sub}</span></span>
      </button>
    `
    ).join("");

    document.getElementById("hairPrefWrap").innerHTML = HAIR_PREFS.map(
      (hp) => `
      <button type="button" class="pref-pill ${hp.id === state.hairPref ? "active" : ""}" data-hair-pref="${hp.id}">
        ${hp.label}
      </button>
    `
    ).join("");
  }

  function renderOccasions() {
    document.getElementById("occasionGrid").innerHTML = OCCASIONS.map(
      (o) => `
      <button type="button" class="choice-chip ${o.id === state.occasionId ? "active" : ""}" data-occasion="${o.id}">
        <span>${o.icon}</span>
        <span>${o.label}<span class="chip-sub">${o.sub}</span></span>
      </button>
    `
    ).join("");
  }

  function renderWeatherAndPrefs() {
    document.getElementById("weatherGrid").innerHTML = WEATHERS.map(
      (w) => `
      <button type="button" class="choice-chip ${w.id === state.weatherId ? "active" : ""}" data-weather="${w.id}">
        <span>${w.icon}</span>
        <span>${w.label}<span class="chip-sub">${w.sub}</span></span>
      </button>
    `
    ).join("");

    document.getElementById("prefsWrap").innerHTML = PREFERENCES.map(
      (p) => `
      <button type="button" class="pref-pill ${state.preferences.includes(p.id) ? "active" : ""}" data-pref="${p.id}">
        ${p.label}
      </button>
    `
    ).join("");
  }

  function renderGenerateSummary() {
    const skin = getSkin();
    const genderLabel = GENDERS.find((g) => g.id === state.gender).label;
    const occ = OCCASIONS.find((o) => o.id === state.occasionId);
    const weather = WEATHERS.find((w) => w.id === state.weatherId);
    document.getElementById("generateSummary").innerHTML = `
      Perfil: <strong>${genderLabel}</strong> • <strong>${skin.name}</strong> • Ocasião: <strong>${occ.label}</strong> • Clima: <strong>${weather.label}</strong> • <strong>${state.wardrobe.length} peças</strong>.
    `;
    document.getElementById("heroCatalogCount").textContent = String(state.wardrobe.length);
  }

  function renderHairIdeas() {
    const ideas = getRecommendedHairstyles();
    document.getElementById("hairIdeasGrid").innerHTML = ideas
      .map(
        (h) => `
      <button type="button" class="hair-card ${h.id === state.activeHairId ? "active" : ""}" data-hair-id="${h.id}">
        <span class="hair-card-title">${h.name}</span>
        <span class="hair-card-sub">${HAIR_TEXTURES.find((t) => t.id === h.texture)?.label || ""}</span>
      </button>
    `
      )
      .join("");

    const activeHair = HAIRSTYLES.find((h) => h.id === state.activeHairId) || ideas[0];
    document.getElementById("hairTipBox").innerHTML = activeHair
      ? `<strong>Dica da IA para ${activeHair.name}:</strong> ${activeHair.tip}`
      : "";
  }

  function renderQuickAddSelect() {
    const select = document.getElementById("quickAddPieceSelect");
    select.innerHTML = state.wardrobe
      .map(
        (item) =>
          `<option value="${item.id}">[${SLOT_LABELS[item.category]}] ${item.name} (${item.colorName})</option>`
      )
      .join("");
  }

  function renderStudio() {
    if (!state.looks.length) generateThreeLooks(false);

    const activeLook = state.looks[state.activeLookIdx] || state.looks[0];
    const skin = getSkin();
    const genderLabel = GENDERS.find((g) => g.id === state.gender).label;

    renderHairIdeas();
    renderQuickAddSelect();

    document.getElementById("lookTabs").innerHTML = state.looks
      .map(
        (look, idx) => `
      <button type="button" class="look-tab ${idx === state.activeLookIdx ? "active" : ""}" data-look-idx="${idx}">
        <span class="look-tab-num">Opção 0${idx + 1}</span>
        <span class="look-tab-title">${look.title}</span>
        <span class="look-tab-score">${look.scorePct}% Compatível</span>
      </button>
    `
      )
      .join("");

    document.getElementById("stageScorePill").textContent = `${activeLook.scorePct}% Harmonia`;
    document.getElementById("activeLookTitle").textContent = activeLook.title;
    document.getElementById("generationCounterTag").textContent = `Geração #${state.generationCount}`;
    document.getElementById("activeLookRationale").innerHTML = activeLook.rationale;
    document.getElementById("mannequinSkinLabel").textContent = `${genderLabel} • ${skin.name} (${skin.undertoneLabel})`;

    const slots = ["set", "dress", "top", "bottom", "outer", "shoe", "accessory"];
    const mannequinTarget = document.getElementById("mannequinRenderTarget");
    const flatlayTarget = document.getElementById("flatlayRenderTarget");

    if (state.viewMode === "mannequin") {
      mannequinTarget.style.display = "flex";
      flatlayTarget.style.display = "none";
      const canvas = document.getElementById("mannequinCanvasEl");
      if (typeof window.renderRealisticMannequin === "function") {
        window.renderRealisticMannequin(canvas, {
          skin,
          gender: state.gender,
          look: activeLook,
          hairId: state.activeHairId
        });
      }
    } else {
      mannequinTarget.style.display = "none";
      flatlayTarget.style.display = "block";
      const items = slots
        .filter((slot) => activeLook.pieces[slot])
        .map((slot) => ({ slot, item: activeLook.pieces[slot] }));
      flatlayTarget.innerHTML = `
        <div class="flatlay-grid">
          ${items
            .map(
              ({ slot, item }) => `
            <div class="flatlay-tile">
              <img src="${item.image}" alt="${item.name}" />
              <span><strong>${SLOT_LABELS[slot]}:</strong> ${item.name}</span>
            </div>
          `
            )
            .join("")}
        </div>
      `;
    }

    const activePiecesHtml = slots
      .filter((slot) => activeLook.pieces[slot])
      .map((slot) => {
        const item = activeLook.pieces[slot];
        const isLocked = state.lockedSlots[slot] === item.id;
        return `
        <article class="piece-card ${isLocked ? "locked" : ""}">
          <div class="piece-thumb">
            <img src="${item.image}" alt="${item.name}" />
          </div>
          <div class="piece-meta">
            <div class="piece-slot">${SLOT_LABELS[slot]}</div>
            <div class="piece-name" title="${item.name}">${item.name}</div>
            <div class="piece-actions">
              <button type="button" class="icon-btn ${isLocked ? "locked" : ""}" data-lock-slot="${slot}" data-item-id="${item.id}">
                ${isLocked ? "🔒 Travada" : "🔓 Travar"}
              </button>
              <button type="button" class="icon-btn" data-swap-slot="${slot}">↻ Trocar</button>
              <button type="button" class="icon-btn danger" data-remove-slot="${slot}" title="Retirar esta peça do look">✕ Retirar</button>
            </div>
          </div>
        </article>
      `;
      })
      .join("");

    document.getElementById("lookPiecesList").innerHTML =
      activePiecesHtml || `<p style="color:var(--text-secondary);">Nenhuma peça vestida no momento. Escolha uma peça abaixo para adicionar ao manequim.</p>`;

    document.getElementById("tweakChips").innerHTML = TWEAKS.map(
      (t) => `
      <button type="button" class="tweak-chip ${state.activeTweaks.includes(t.id) ? "active" : ""}" data-tweak="${t.id}">
        ${t.label}
      </button>
    `
    ).join("");
  }

  function renderCatalog() {
    document.getElementById("catalogFilters").innerHTML = Object.entries(CATEGORY_LABELS)
      .map(
        ([key, label]) => `
      <button type="button" class="filter-pill ${state.catalogFilter === key ? "active" : ""}" data-cat-filter="${key}">
        ${label}
      </button>
    `
      )
      .join("");

    const skin = getSkin();
    const filtered =
      state.catalogFilter === "all"
        ? state.wardrobe
        : state.wardrobe.filter((i) => i.category === state.catalogFilter);

    document.getElementById("catalogShowingCount").textContent = `Exibindo ${filtered.length} de ${state.wardrobe.length} peças do seu armário`;

    document.getElementById("catalogGrid").innerHTML = filtered
      .map((item) => {
        const compat = getUndertoneCompatibility(item, skin);
        return `
        <article class="wardrobe-card">
          <div class="wardrobe-img-box">
            <span class="compat-badge ${compat.cls}">${compat.label}</span>
            <button type="button" class="remove-catalog-btn" data-remove-catalog="${item.id}" title="Retirar esta roupa do meu catálogo" aria-label="Retirar ${item.name}">×</button>
            <img src="${item.image}" alt="${item.name}" loading="lazy" />
          </div>
          <div class="wardrobe-body">
            <span class="wardrobe-cat">${CATEGORY_LABELS[item.category]}</span>
            <h3 class="wardrobe-title">${item.name}</h3>
            <div style="font-size:0.8rem; color:var(--text-secondary);">
              <span class="color-dot" style="background:${item.color};"></span>
              ${item.colorName} • Fundo ${item.undertone}
            </div>
            <div class="wardrobe-tags">
              ${item.occasions
                .slice(0, 3)
                .map((occ) => `<span class="mini-tag">${occ}</span>`)
                .join("")}
            </div>
          </div>
        </article>
      `;
      })
      .join("");
  }

  function renderSavedLooksModal() {
    document.getElementById("savedCountPill").textContent = String(state.savedLooks.length);
    const container = document.getElementById("savedLooksContainer");
    if (!state.savedLooks.length) {
      container.innerHTML = `<p style="color:var(--text-secondary); margin:8px 0;">Você ainda não marcou nenhum look como <strong>100% Aprovado</strong>. Gere suas combinações no provador e clique em "Amei!".</p>`;
      return;
    }

    container.innerHTML = state.savedLooks
      .map(
        (saved, idx) => `
      <div class="saved-item">
        <div>
          <strong>${saved.title}</strong>
          <div style="font-size:0.8rem; color:var(--text-secondary); margin-top:2px;">
            ${saved.gender} • ${saved.occasion} • ${saved.weather} • ${saved.skin}
          </div>
          <div style="font-size:0.78rem; color:var(--text-muted); margin-top:4px;">
            ${saved.piecesNames.join(" + ")}
          </div>
        </div>
        <button type="button" class="btn btn-outline btn-sm" data-delete-saved="${idx}">Remover</button>
      </div>
    `
      )
      .join("");
  }

  function runWithThinkingAnimation(callback) {
    const overlay = document.getElementById("thinkingOverlay");
    document.getElementById("approvalToast").classList.remove("show");
    overlay.classList.add("active");

    const skin = getSkin();
    const occ = OCCASIONS.find((o) => o.id === state.occasionId);
    document.getElementById("thinkingTitle").textContent = `IA combinando para ${skin.name}...`;
    document.getElementById("thinkingSubtitle").textContent = `Ajustando modelagem, subtom ${skin.undertone} e penteados para ${occ.label}.`;

    setTimeout(() => {
      callback();
      overlay.classList.remove("active");
      renderStudio();
    }, 380);
  }

  function openModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.add("open");
    el.setAttribute("aria-hidden", "false");
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove("open");
    el.setAttribute("aria-hidden", "true");
  }

  function wireEvents() {
    document.getElementById("genderGroup").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-gender]");
      if (!btn) return;
      state.gender = btn.dataset.gender;
      state.lockedSlots = {};
      state.hairOffset = 0;
      renderProfileControls();
      renderGenerateSummary();
      runWithThinkingAnimation(() => {
        state.generationCount += 1;
        generateThreeLooks(false);
      });
    });

    document.getElementById("skinGrid").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-skin]");
      if (!btn) return;
      state.skinId = btn.dataset.skin;
      renderProfileControls();
      renderGenerateSummary();
      renderCatalog();
      runWithThinkingAnimation(() => {
        state.generationCount += 1;
        generateThreeLooks(false);
      });
    });

    document.getElementById("hairTextureGrid").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-hair-tex]");
      if (!btn) return;
      state.hairTexture = btn.dataset.hairTex;
      state.hairOffset = 0;
      renderProfileControls();
      renderStudio();
    });

    document.getElementById("hairPrefWrap").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-hair-pref]");
      if (!btn) return;
      state.hairPref = btn.dataset.hairPref;
      state.hairOffset = 0;
      renderProfileControls();
      renderStudio();
    });

    document.getElementById("hairIdeasGrid").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-hair-id]");
      if (!btn) return;
      state.activeHairId = btn.dataset.hairId;
      renderStudio();
    });

    document.getElementById("refreshHairBtn").addEventListener("click", () => {
      state.hairOffset += 1;
      renderStudio();
    });

    document.getElementById("occasionGrid").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-occasion]");
      if (!btn) return;
      state.occasionId = btn.dataset.occasion;
      renderOccasions();
      renderGenerateSummary();
    });

    document.getElementById("weatherGrid").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-weather]");
      if (!btn) return;
      state.weatherId = btn.dataset.weather;
      renderWeatherAndPrefs();
      renderGenerateSummary();
    });

    document.getElementById("prefsWrap").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-pref]");
      if (!btn) return;
      const pref = btn.dataset.pref;
      if (state.preferences.includes(pref)) {
        state.preferences = state.preferences.filter((p) => p !== pref);
      } else {
        state.preferences.push(pref);
      }
      renderWeatherAndPrefs();
    });

    document.getElementById("generateLooksBtn").addEventListener("click", () => {
      document.getElementById("provador").scrollIntoView({ behavior: "smooth" });
      runWithThinkingAnimation(() => {
        state.generationCount += 1;
        generateThreeLooks(true);
      });
    });

    document.getElementById("viewMannequinBtn").addEventListener("click", () => {
      state.viewMode = "mannequin";
      document.getElementById("viewMannequinBtn").classList.add("active");
      document.getElementById("viewFlatlayBtn").classList.remove("active");
      renderStudio();
    });

    document.getElementById("viewFlatlayBtn").addEventListener("click", () => {
      state.viewMode = "flatlay";
      document.getElementById("viewFlatlayBtn").classList.add("active");
      document.getElementById("viewMannequinBtn").classList.remove("active");
      renderStudio();
    });

    document.getElementById("lookTabs").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-look-idx]");
      if (!btn) return;
      state.activeLookIdx = Number(btn.dataset.lookIdx);
      document.getElementById("approvalToast").classList.remove("show");
      renderStudio();
    });

    document.getElementById("lookPiecesList").addEventListener("click", (e) => {
      const lockBtn = e.target.closest("[data-lock-slot]");
      if (lockBtn) {
        const slot = lockBtn.dataset.lockSlot;
        const itemId = lockBtn.dataset.itemId;
        if (state.lockedSlots[slot] === itemId) {
          delete state.lockedSlots[slot];
        } else {
          if (slot === "dress" || slot === "set") {
            delete state.lockedSlots.top;
            delete state.lockedSlots.bottom;
            if (slot === "dress") delete state.lockedSlots.set;
            else delete state.lockedSlots.dress;
          } else if (slot === "top" || slot === "bottom") {
            delete state.lockedSlots.dress;
            delete state.lockedSlots.set;
          }
          state.lockedSlots[slot] = itemId;
        }
        renderStudio();
        return;
      }

      const swapBtn = e.target.closest("[data-swap-slot]");
      if (swapBtn) {
        const slot = swapBtn.dataset.swapSlot;
        const activeLook = state.looks[state.activeLookIdx];
        const pool = state.wardrobe.filter((i) => i.category === slot);
        if (pool.length <= 1) return;
        const currentId = activeLook.pieces[slot]?.id;
        const curIdx = pool.findIndex((i) => i.id === currentId);
        const nextItem = pool[(curIdx + 1) % pool.length];
        activeLook.pieces[slot] = nextItem;
        activeLook.rationale = buildRationale(activeLook.pieces, getSkin());
        renderStudio();
        return;
      }

      const removeBtn = e.target.closest("[data-remove-slot]");
      if (removeBtn) {
        const slot = removeBtn.dataset.removeSlot;
        const activeLook = state.looks[state.activeLookIdx];
        delete activeLook.pieces[slot];
        delete state.lockedSlots[slot];
        activeLook.rationale = buildRationale(activeLook.pieces, getSkin());
        renderStudio();
      }
    });

    // Adicionar/vestir qualquer peça específica no manequim atual
    document.getElementById("quickAddPieceBtn").addEventListener("click", () => {
      const itemId = document.getElementById("quickAddPieceSelect").value;
      const item = getItemById(itemId);
      if (!item) return;
      const activeLook = state.looks[state.activeLookIdx];
      if (item.category === "dress" || item.category === "set") {
        delete activeLook.pieces.top;
        delete activeLook.pieces.bottom;
        delete state.lockedSlots.top;
        delete state.lockedSlots.bottom;
        if (item.category === "dress") {
          delete activeLook.pieces.set;
          delete state.lockedSlots.set;
        } else {
          delete activeLook.pieces.dress;
          delete state.lockedSlots.dress;
        }
      } else if (item.category === "top" || item.category === "bottom") {
        delete activeLook.pieces.dress;
        delete activeLook.pieces.set;
        delete state.lockedSlots.dress;
        delete state.lockedSlots.set;
      }
      activeLook.pieces[item.category] = item;
      activeLook.rationale = buildRationale(activeLook.pieces, getSkin());
      renderStudio();
    });

    document.getElementById("tweakChips").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-tweak]");
      if (!btn) return;
      const tweak = btn.dataset.tweak;
      if (state.activeTweaks.includes(tweak)) {
        state.activeTweaks = state.activeTweaks.filter((t) => t !== tweak);
      } else {
        state.activeTweaks.push(tweak);
      }
      renderStudio();
    });

    document.getElementById("regenerateBtn").addEventListener("click", () => {
      runWithThinkingAnimation(() => {
        state.generationCount += 1;
        generateThreeLooks(true);
      });
    });

    document.getElementById("approveLookBtn").addEventListener("click", () => {
      const activeLook = state.looks[state.activeLookIdx];
      const skin = getSkin();
      const genderLabel = GENDERS.find((g) => g.id === state.gender).label;
      const occ = OCCASIONS.find((o) => o.id === state.occasionId);
      const weather = WEATHERS.find((w) => w.id === state.weatherId);
      const hairObj = HAIRSTYLES.find((h) => h.id === state.activeHairId);
      const piecesNames = ["set", "dress", "top", "bottom", "outer", "shoe", "accessory"]
        .filter((s) => activeLook.pieces[s])
        .map((s) => activeLook.pieces[s].name);
      if (hairObj) piecesNames.push(`Penteado: ${hairObj.name}`);

      state.savedLooks.unshift({
        title: activeLook.title,
        gender: genderLabel,
        skin: `${skin.name} (${skin.undertoneLabel})`,
        occasion: occ.label,
        weather: weather.label,
        piecesNames
      });
      persistSavedLooks();
      renderSavedLooksModal();
      document.getElementById("approvalToast").classList.add("show");
    });

    // Catálogo: Filtrar, Retirar e Restaurar
    document.getElementById("catalogFilters").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-cat-filter]");
      if (!btn) return;
      state.catalogFilter = btn.dataset.catFilter;
      renderCatalog();
    });

    document.getElementById("catalogGrid").addEventListener("click", (e) => {
      const remBtn = e.target.closest("[data-remove-catalog]");
      if (!remBtn) return;
      const itemId = remBtn.dataset.removeCatalog;
      removePieceFromWardrobe(itemId);
      renderGenerateSummary();
      renderCatalog();
      generateThreeLooks(false);
      renderStudio();
    });

    document.getElementById("restoreCatalogBtn").addEventListener("click", () => {
      restoreDefaultWardrobe();
      renderGenerateSummary();
      renderCatalog();
      generateThreeLooks(false);
      renderStudio();
    });

    document.getElementById("openSkinQuizBtn").addEventListener("click", () => openModal("skinQuizModal"));
    document.getElementById("openAddModalBtn").addEventListener("click", () => openModal("addPieceModal"));
    document.getElementById("openSavedBtn").addEventListener("click", () => {
      renderSavedLooksModal();
      openModal("savedLooksModal");
    });

    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => closeModal(btn.dataset.closeModal));
    });

    document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) closeModal(backdrop.id);
      });
    });

    document.getElementById("skinQuizModal").addEventListener("click", (e) => {
      const opt = e.target.closest(".quiz-opt");
      if (!opt) return;
      const qBox = opt.closest(".quiz-question");
      const qKey = qBox.dataset.q;
      qBox.querySelectorAll(".quiz-opt").forEach((o) => o.classList.remove("selected"));
      opt.classList.add("selected");
      state.quizAnswers[qKey] = opt.dataset.val;
    });

    document.getElementById("applySkinQuizBtn").addEventListener("click", () => {
      const { depth, veins, metal } = state.quizAnswers;
      let undertone = "neutro";
      if (veins === metal) undertone = veins;
      else if (veins === "neutro") undertone = metal;
      else if (metal === "neutro") undertone = veins;

      const match =
        SKIN_PROFILES.find((s) => s.depth === depth && s.undertone === undertone) ||
        SKIN_PROFILES.find((s) => s.depth === depth) ||
        SKIN_PROFILES[2];

      state.skinId = match.id;
      closeModal("skinQuizModal");
      renderProfileControls();
      renderGenerateSummary();
      renderCatalog();
      runWithThinkingAnimation(() => {
        state.generationCount += 1;
        generateThreeLooks(false);
      });
    });

    document.getElementById("addPieceForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("pieceNameInput").value.trim();
      const category = document.getElementById("pieceCatInput").value;
      const color = document.getElementById("pieceColorInput").value;
      const genderOpt = document.getElementById("pieceGenderInput").value;
      const undertone = document.getElementById("pieceUndertoneInput").value;
      const occasion = document.getElementById("pieceOccasionInput").value;
      const weather = document.getElementById("pieceWeatherInput").value;
      const fileInput = document.getElementById("pieceImageInput");

      const defaultShapes = {
        set: "set-tweed",
        dress: "dress-wrap",
        top: "blouse",
        bottom: "pants",
        outer: "blazer",
        shoe: "sneaker",
        accessory: "bag"
      };

      const genders =
        genderOpt === "todos" ? ["feminino", "masculino", "nao-binario"] : [genderOpt, "nao-binario"];

      const finishSave = (imageUrl) => {
        const newItem = {
          id: `custom-${Date.now()}`,
          name,
          category,
          shape: defaultShapes[category],
          genders,
          color,
          colorName: "Personalizada",
          undertone,
          occasions: [occasion, "casual"],
          weathers: weather === "todos" ? ["quente", "ameno", "frio", "chuva"] : [weather, "ameno"],
          styles: category === "dress" ? ["classico", "vestidos"] : ["classico", "colorido"],
          boldness: 2,
          comfort: 2,
          elegance: 2,
          image: imageUrl
        };
        state.wardrobe.unshift(newItem);
        saveCustomItem(newItem);
        e.target.reset();
        closeModal("addPieceModal");
        renderGenerateSummary();
        renderCatalog();
        runWithThinkingAnimation(() => {
          state.generationCount += 1;
          generateThreeLooks(true);
        });
      };

      const file = fileInput.files && fileInput.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = () => finishSave(String(reader.result));
        reader.readAsDataURL(file);
      } else {
        finishSave(createCustomGarmentDataUri(category, color));
      }
    });

    document.getElementById("savedLooksContainer").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-delete-saved]");
      if (!btn) return;
      const idx = Number(btn.dataset.deleteSaved);
      state.savedLooks.splice(idx, 1);
      persistSavedLooks();
      renderSavedLooksModal();
    });
  }

  function init() {
    state.wardrobe = loadWardrobe();
    state.savedLooks = loadSavedLooks();
    renderProfileControls();
    renderOccasions();
    renderWeatherAndPrefs();
    renderGenerateSummary();
    renderCatalog();
    renderSavedLooksModal();
    generateThreeLooks(false);
    renderStudio();
    wireEvents();
  }

  init();
})();
