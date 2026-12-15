/* =============================================================
   HERNANI JOIAS · DADOS DO CATÁLOGO
   -------------------------------------------------------------
   Este é o ÚNICO arquivo que precisa ser editado no dia a dia.

   COMO ADICIONAR AS FOTOS DE UM MODELO
   1. Salve as fotos na pasta  img/produtos/<id-do-modelo>/
      Ex.: img/produtos/anel-solitario-classico/1.jpg, 2.jpg, 3.jpg
   2. Liste os caminhos no campo "fotos" do modelo, na ordem
      em que devem aparecer (a primeira é a capa do card).
   3. Enquanto "fotos" estiver vazio ([]), o site mostra imagens
      ilustrativas marcadas como "FOTO EM BREVE".

   CAMPOS DE CADA MODELO
   id          identificador único, sem espaços nem acentos
   nome        nome exibido no catálogo
   categoria   anel | alianca | colar | brinco | pulseira | pingente
   material    ex.: "Ouro 18k", "Ouro 18k com zircônia"
   peso        opcional, ex.: "3,2 g"  (deixe "" para esconder)
   preco       número (ex.: 1890) ou null para "Sob consulta"
   descricao   texto curto exibido na galeria
   selos       opcional: ["Novidade"], ["Mais vendido"] etc.
   noivos      true para aparecer na coleção "Noivos" (banner)
   fotos       lista de caminhos das fotos (ver acima)
   ============================================================= */

window.HJ_CONFIG = {
  loja: "Hernani Joias",
  instagram: "hernanijoias",
  // WhatsApp com DDI + DDD, só números. Ex.: "5511999998888".
  // Deixe "" para que o botão "Tenho interesse" abra o Instagram.
  whatsapp: "",
  // Foto do banner de noivos (opcional). Ex.: "img/banner/noivos.jpg"
  // Deixe "" para usar a ilustração de alianças.
  bannerNoivos: "",
};

window.HJ_CATEGORIAS = {
  anel: "Anéis",
  alianca: "Alianças",
  colar: "Colares",
  brinco: "Brincos",
  pulseira: "Pulseiras",
  pingente: "Pingentes",
};

window.HJ_PRODUTOS = [
  {
    id: "anel-solitario-classico",
    nome: "Anel Solitário Clássico",
    categoria: "anel",
    material: "Ouro 18k com zircônia",
    peso: "",
    preco: null,
    descricao: "Solitário de garras finas que valoriza a pedra central. Um clássico para pedidos e ocasiões especiais.",
    selos: ["Mais vendido"],
    noivos: true,
    fotos: [],
  },
  {
    id: "anel-aparador-cravejado",
    nome: "Anel Aparador Cravejado",
    categoria: "anel",
    material: "Ouro 18k com zircônias",
    peso: "",
    preco: null,
    descricao: "Meia aliança cravejada, perfeita para usar sozinha ou compondo com o solitário.",
    selos: [],
    noivos: true,
    fotos: [],
  },
  {
    id: "anel-chevalier-liso",
    nome: "Anel Chevalier Liso",
    categoria: "anel",
    material: "Ouro 18k",
    peso: "",
    preco: null,
    descricao: "Chevalier de topo polido, com espaço para gravação de iniciais.",
    selos: ["Novidade"],
    fotos: [],
  },
  {
    id: "alianca-tradicional-5mm",
    nome: "Aliança Tradicional 5 mm",
    categoria: "alianca",
    material: "Ouro 18k",
    peso: "",
    preco: null,
    descricao: "Aliança abaulada com acabamento polido e conforto interno. Vendida em par.",
    selos: [],
    noivos: true,
    fotos: [],
  },
  {
    id: "alianca-ranhurada",
    nome: "Aliança Ranhurada",
    categoria: "alianca",
    material: "Ouro 18k",
    peso: "",
    preco: null,
    descricao: "Par de alianças com frisos paralelos em toda a volta e interior polido. Vendida em par.",
    selos: ["Novidade"],
    noivos: true,
    fotos: [
      "img/produtos/alianca-ranhurada/1-fundo-branco.jpg",
      "img/produtos/alianca-ranhurada/2-fundo-preto.jpg",
    ],
  },
  {
    id: "alianca-fosca-friso",
    nome: "Aliança Fosca com Friso",
    categoria: "alianca",
    material: "Ouro 18k",
    peso: "",
    preco: null,
    descricao: "Acabamento fosco com friso central polido. Gravação interna inclusa.",
    selos: [],
    noivos: true,
    fotos: [],
  },
  {
    id: "colar-gota-delicado",
    nome: "Colar Gota Delicado",
    categoria: "colar",
    material: "Ouro 18k",
    peso: "",
    preco: null,
    descricao: "Corrente fina com pingente em formato de gota. Leve para usar todos os dias.",
    selos: ["Novidade"],
    noivos: true,
    fotos: [],
  },
  {
    id: "corrente-cartier",
    nome: "Corrente Cartier",
    categoria: "colar",
    material: "Ouro 18k",
    peso: "",
    preco: null,
    descricao: "Elos Cartier com fecho reforçado. Disponível em diversos comprimentos.",
    selos: [],
    fotos: [],
  },
  {
    id: "brinco-gota-classico",
    nome: "Brinco Gota Clássico",
    categoria: "brinco",
    material: "Ouro 18k",
    peso: "",
    preco: null,
    descricao: "Par de brincos em gota com tarraxa segura. Elegância discreta.",
    selos: [],
    noivos: true,
    fotos: [],
  },
  {
    id: "argola-media-polida",
    nome: "Argola Média Polida",
    categoria: "brinco",
    material: "Ouro 18k",
    peso: "",
    preco: null,
    descricao: "Argola de tubo polido com fecho click. Um básico indispensável.",
    selos: ["Mais vendido"],
    fotos: [],
  },
  {
    id: "pulseira-elos-portugueses",
    nome: "Pulseira Elos Portugueses",
    categoria: "pulseira",
    material: "Ouro 18k",
    peso: "",
    preco: null,
    descricao: "Elos portugueses de brilho intenso, com fecho gaveta e trava de segurança.",
    selos: [],
    fotos: [],
  },
  {
    id: "pulseira-riviera",
    nome: "Pulseira Riviera",
    categoria: "pulseira",
    material: "Ouro 18k com zircônias",
    peso: "",
    preco: null,
    descricao: "Riviera cravejada ao redor de todo o pulso. Brilho para ocasiões especiais.",
    selos: [],
    fotos: [],
  },
  {
    id: "pingente-coracao",
    nome: "Pingente Coração",
    categoria: "pingente",
    material: "Ouro 18k",
    peso: "",
    preco: null,
    descricao: "Coração vazado de linhas suaves. Um presente que nunca sai de moda.",
    selos: [],
    fotos: [],
  },
];
