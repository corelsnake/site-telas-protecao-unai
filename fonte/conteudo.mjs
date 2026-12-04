// ============================================================
//  CONTEÚDO DO SITE: é aqui que você troca textos, número e fotos.
//  Depois de editar, rode:  node gerar.mjs
// ============================================================

export const config = {
  nome: 'Telas de Proteção Unaí',
  url: 'https://telasdeprotecaounai.com.br', // troque quando o domínio estiver definido
  cidade: 'Unaí',
  uf: 'MG',
  estado: 'Minas Gerais',
  // WhatsApp: só números, com 55 + DDD. (Número de exemplo: TROCAR)
  whatsapp: '5538900000000',
  whatsappExibir: '(38) 9 0000-0000',
  instagram: '', // ex.: 'https://instagram.com/seuperfil' (deixe vazio para não mostrar)
  // true  = prévia: usa as fotos provisórias (de referência) onde ainda não há foto real
  // false = versão final: só usa as suas fotos de assets/fotos/
  modoPrevia: true,
  dataAtualizacao: '2026-12-04',
  // Avaliações reais, quando existirem. Ex.: [{ nome: 'Maria', bairro: 'Centro', texto: '...' }]
  avaliacoes: [],
};

export const msgPadrao =
  'Olá! Vi o site e quero um orçamento para instalar rede de proteção em Unaí. Posso enviar uma foto do local?';

// ------------------------------------------------------------
//  SERVIÇOS (cada um vira uma página própria, para o Google)
// ------------------------------------------------------------
export const servicos = [
  {
    slug: 'rede-de-protecao-sacada-varanda-unai',
    menu: 'Sacadas e varandas',
    resumo: 'Rede no vão da sacada do apartamento, com a vista aberta.',
    h1: 'Rede de proteção para sacadas e varandas em Unaí, MG',
    title: 'Rede de proteção para sacada e varanda em Unaí, MG',
    desc: 'Instalação de rede de proteção em sacadas e varandas de apartamentos em Unaí, MG. Para crianças, gatos e cães. Peça o orçamento pelo WhatsApp.',
    tipoServico: 'Instalação de rede de proteção para sacadas e varandas',
    fotoCard: 'sacada-aberta.jpg',
    fotoAberta: { arquivo: 'sacada-aberta.jpg', ph: 'Sacada de apartamento com a rede instalada', alt: 'Rede de proteção instalada em sacada de apartamento em Unaí, MG' },
    fotoDetalhe: { arquivo: 'sacada-acabamento.jpg', ph: 'Detalhe do acabamento da rede na sacada', alt: 'Detalhe do acabamento da rede de proteção na sacada' },
    intro: [
      'Instalamos rede de proteção em sacadas e varandas de apartamentos em Unaí, para quem tem criança pequena, gato ou cachorro em casa.',
      'A rede fecha o vão da sacada e deixa a vista aberta. Você manda uma foto do local pelo WhatsApp e recebe o orçamento sem sair de casa.',
    ],
    quando: [
      'Sua sacada tem vão aberto e você tem criança pequena em casa.',
      'Seu gato gosta de ficar na sacada e você quer liberar o espaço para ele com mais segurança.',
      'Você quer que o cachorro use a varanda sem risco de pular ou ficar preso entre as barras.',
      'Seu prédio tem regras de fachada e você quer uma malha e uma cor discretas.',
    ],
    tenhaEmMaos: [
      'Uma foto da sacada, de frente e de lado.',
      'Largura e altura aproximadas do vão. Não precisa ser exato.',
      'Quem vai usar o espaço: criança, gato, cachorro.',
    ],
    faq: [
      ['Preciso de autorização do condomínio?', 'Vale conferir o regulamento ou perguntar ao síndico antes, porque alguns prédios têm regras sobre fachada e cor. Se quiser, mande a foto e conversamos sobre a opção mais discreta.'],
      ['A rede atrapalha a vista?', 'A malha é vazada, então a vista continua aberta. O quanto a rede aparece depende da cor e da abertura da malha. Mande uma foto da sacada e indicamos a opção mais discreta para o seu caso.'],
      ['Dá para fazer o orçamento por foto?', 'Em muitos casos, sim: uma foto do local com as medidas aproximadas já ajuda bastante. Quando for preciso, combinamos a medição.'],
    ],
    msg: 'Oi! Vi a página de rede para sacadas no site. Queria um orçamento para a minha sacada. Posso mandar uma foto?',
    cta: 'Pedir orçamento para minha sacada',
    relacionados: ['tela-de-protecao-janela-unai', 'rede-de-protecao-gatos-unai', 'protecao-para-criancas-unai'],
  },
  {
    slug: 'tela-de-protecao-janela-unai',
    menu: 'Janelas',
    resumo: 'Telas para manter a janela aberta com crianças e pets em casa.',
    h1: 'Tela de proteção para janelas em Unaí, MG',
    title: 'Tela de proteção para janela em Unaí, MG',
    desc: 'Instalação de tela de proteção em janelas de casas e apartamentos em Unaí, MG, para crianças, gatos e cães. Orçamento pelo WhatsApp.',
    tipoServico: 'Instalação de tela de proteção para janelas',
    fotoCard: 'janela-aberta.jpg',
    fotoAberta: { arquivo: 'janela-aberta.jpg', ph: 'Janela com a tela de proteção instalada', alt: 'Tela de proteção instalada em janela de apartamento em Unaí, MG' },
    fotoDetalhe: { arquivo: 'janela-acabamento.jpg', ph: 'Detalhe da fixação da tela na janela', alt: 'Detalhe da fixação da tela de proteção na janela' },
    intro: [
      'Instalamos telas de proteção em janelas de casas e apartamentos em Unaí. Servem para quem tem criança, gato ou cachorro e quer manter a janela aberta para ventilar com mais tranquilidade.',
      'Cada janela é diferente, por isso o orçamento começa por uma foto do local, enviada pelo WhatsApp.',
    ],
    quando: [
      'O quarto da criança tem janela baixa ou com acesso por cama e móveis.',
      'Seu gato sobe no parapeito e fica olhando a rua.',
      'A janela da lavanderia ou da área de serviço fica aberta o dia todo.',
      'Você quer ventilar a casa sem deixar o pet sozinho com o vão aberto.',
    ],
    tenhaEmMaos: [
      'Uma foto da janela, de dentro do cômodo.',
      'Largura e altura aproximadas do vão.',
      'Se a janela é de correr, de abrir ou basculante.',
    ],
    faq: [
      ['Tela de janela e rede de proteção são a mesma coisa?', 'No dia a dia as pessoas usam os dois nomes. Aqui chamamos de tela ou rede o mesmo serviço: proteger o vão da janela com malha de polietileno.'],
      ['É tela mosquiteira?', 'Não. A tela de proteção é feita para evitar quedas e fugas. A mosquiteira serve para insetos. Se você precisa das duas, converse com a gente antes de pedir o orçamento.'],
      ['Dá para abrir e fechar a janela normalmente?', 'Depende do tipo de janela e de como a tela é fixada. Mande uma foto para vermos o seu caso.'],
    ],
    msg: 'Oi! Vi a página de tela para janelas no site. Queria um orçamento para a minha janela. Posso mandar uma foto?',
    cta: 'Pedir orçamento para minha janela',
    relacionados: ['rede-de-protecao-sacada-varanda-unai', 'rede-de-protecao-gatos-unai', 'protecao-para-criancas-unai'],
  },
  {
    slug: 'protecao-para-criancas-unai',
    menu: 'Proteção para crianças',
    resumo: 'Janelas e sacadas fechadas para a criança circular com mais segurança.',
    h1: 'Proteção para crianças em janelas e sacadas, em Unaí, MG',
    title: 'Rede de proteção para crianças em Unaí, MG',
    desc: 'Rede de proteção para crianças em janelas, sacadas e varandas em Unaí, MG. Instalação em casas e apartamentos. Orçamento pelo WhatsApp.',
    tipoServico: 'Instalação de rede de proteção para crianças',
    fotoCard: 'crianca-janela.jpg',
    fotoAberta: { arquivo: 'crianca-janela.jpg', ph: 'Janela de quarto infantil com a rede instalada', alt: 'Rede de proteção instalada na janela de um quarto infantil em Unaí, MG' },
    fotoDetalhe: { arquivo: 'crianca-acabamento.jpg', ph: 'Detalhe do acabamento da rede', alt: 'Detalhe do acabamento da rede de proteção para crianças' },
    intro: [
      'Instalamos rede de proteção em janelas, sacadas e varandas para famílias com criança pequena em Unaí. A rede reduz o risco de queda e o espaço volta a ser usado pela família.',
      'A rede não substitui a atenção de um adulto. Ela é uma camada a mais de segurança, para o dia a dia ficar mais tranquilo.',
    ],
    quando: [
      'O bebê está perto de começar a engatinhar e a casa tem janelas e sacadas abertas.',
      'A criança sobe em sofás, camas e móveis que ficam perto da janela.',
      'Vocês acabaram de se mudar para um apartamento em andar alto.',
      'A casa recebe visitas com crianças com frequência.',
    ],
    tenhaEmMaos: [
      'Fotos dos ambientes que mais preocupam: quarto, sala, sacada.',
      'Largura e altura aproximadas dos vãos.',
      'A idade da criança, se quiser contar.',
    ],
    faq: [
      ['A rede substitui a supervisão de um adulto?', 'Não. A rede ajuda a reduzir o risco de queda, mas criança pequena deve sempre estar com um adulto por perto.'],
      ['Quais lugares da casa devo proteger?', 'Janelas e sacadas de andares altos costumam ser as prioridades. Mande fotos dos ambientes que mais te preocupam e passamos o orçamento de cada um.'],
      ['Quando é melhor instalar?', 'Muitas famílias instalam antes de o bebê começar a se movimentar sozinho pela casa, para não depender de lembrar de fechar tudo toda vez.'],
    ],
    msg: 'Oi! Vi a página de proteção para crianças no site. Queria um orçamento para proteger janelas e sacadas aqui em casa. Posso mandar fotos?',
    cta: 'Pedir orçamento de proteção infantil',
    relacionados: ['rede-de-protecao-sacada-varanda-unai', 'tela-de-protecao-janela-unai', 'rede-de-protecao-gatos-unai'],
  },
  {
    slug: 'rede-de-protecao-gatos-unai',
    menu: 'Redes para gatos',
    resumo: 'Para o gato aproveitar a janela e a varanda sem cair nem fugir.',
    h1: 'Rede de proteção para gatos em Unaí, MG',
    title: 'Rede de proteção para gatos em Unaí, MG',
    desc: 'Rede de proteção para gatos em janelas, sacadas e varandas em Unaí, MG. Casas e apartamentos. Peça o orçamento pelo WhatsApp.',
    tipoServico: 'Instalação de rede de proteção para gatos',
    fotoCard: 'gato-janela.jpg',
    fotoAberta: { arquivo: 'gato-janela.jpg', ph: 'Janela ou varanda com rede para gatos instalada', alt: 'Rede de proteção para gatos instalada em janela em Unaí, MG' },
    fotoDetalhe: { arquivo: 'gato-acabamento.jpg', ph: 'Detalhe da fixação da rede para gatos', alt: 'Detalhe da fixação da rede de proteção para gatos' },
    intro: [
      'Instalamos redes para gatos em janelas, sacadas e varandas de apartamentos e casas em Unaí. Quedas de lugares altos são um risco conhecido para gatos, e a rede deixa o seu aproveitar o espaço sem escapar.',
      'Se o seu gato é muito ativo, conte isso na mensagem. Isso ajuda a indicar a malha e a fixação certas.',
    ],
    quando: [
      'Você mora em apartamento e o gato quer ficar na janela ou na sacada.',
      'O gato sai pela varanda ou pelo muro e você quer evitar fugas.',
      'Você quer deixar a janela aberta sem se preocupar a cada barulho.',
      'Chegou um gato novo e a casa ainda tem vãos abertos.',
    ],
    tenhaEmMaos: [
      'Uma foto da janela, sacada ou área que o gato usa.',
      'Largura e altura aproximadas.',
      'Se o gato é filhote, adulto ou muito agitado.',
    ],
    faq: [
      ['A rede aguenta gato que pula e se pendura?', 'A rede é instalada esticada e fixa, para o vão ficar fechado. Se o seu gato é muito ativo, conte isso na mensagem para escolhermos a malha e a fixação adequadas.'],
      ['Posso deixar a janela aberta?', 'Esse é o objetivo da rede: manter a janela aberta com o vão protegido, para o ar circular e o gato não sair.'],
      ['Serve para casa também?', 'Sim. Em casas, instalamos em janelas, varandas e no fechamento de áreas externas, como a lateral do quintal.'],
    ],
    msg: 'Oi! Vi a página de rede para gatos no site. Queria um orçamento para proteger a janela/sacada do meu gato. Posso mandar uma foto?',
    cta: 'Pedir orçamento de rede para gatos',
    relacionados: ['tela-de-protecao-janela-unai', 'rede-de-protecao-sacada-varanda-unai', 'fechamento-quintal-caes-gatos-unai'],
  },
  {
    slug: 'fechamento-quintal-caes-gatos-unai',
    menu: 'Quintais e áreas externas',
    resumo: 'Fechamento do entorno da casa para cães e gatos não saírem.',
    h1: 'Fechamento de quintais e áreas externas para cães e gatos em Unaí, MG',
    title: 'Fechamento de quintal para cães e gatos em Unaí, MG',
    desc: 'Fechamento de quintais e áreas externas com rede de proteção para cães e gatos em Unaí, MG. Veja trabalhos e peça orçamento pelo WhatsApp.',
    tipoServico: 'Fechamento de quintais e áreas externas com rede de proteção',
    fotoCard: 'quintal-lateral.jpg',
    fotoAberta: { arquivo: 'quintal-lateral.jpg', ph: 'Lateral de quintal fechada com rede de proteção', alt: 'Fechamento da lateral do quintal com rede de proteção para cães e gatos em Unaí, MG' },
    fotoDetalhe: { arquivo: 'quintal-acabamento.jpg', ph: 'Detalhe da fixação da rede no quintal', alt: 'Detalhe da fixação da rede de proteção no fechamento do quintal' },
    intro: [
      'Fechamos laterais, entornos e áreas externas de casas em Unaí para que cães e gatos não saiam. Serve para quintal, área de lazer, varanda externa e jardim.',
      'Cada terreno tem uma altura de muro, um tipo de estrutura e um tamanho de área. Por isso o orçamento parte de uma foto do local.',
    ],
    quando: [
      'O cachorro pula o muro ou passa por algum vão.',
      'O gato sai pela lateral da casa ou pelo telhado da área de serviço.',
      'O muro é baixo e você quer aumentar a proteção sem obra.',
      'A área externa é aberta e você quer que os bichos usem o espaço com segurança.',
    ],
    tenhaEmMaos: [
      'Fotos da área que precisa ser fechada.',
      'Comprimento e altura aproximados de cada trecho.',
      'O porte e o comportamento do cachorro ou do gato.',
    ],
    faq: [
      ['Dá para fechar só um lado do quintal?', 'Sim. Mande uma foto da área e as medidas aproximadas, e dizemos o que precisa ser fechado.'],
      ['Serve para cachorro grande?', 'Conte o porte e o comportamento do cachorro. Isso muda a malha e a fixação indicadas para o seu caso.'],
      ['Precisa furar o muro?', 'Depende da estrutura do local e do tipo de fixação. Com uma foto da área, explicamos como ficaria.'],
    ],
    msg: 'Oi! Vi a página de fechamento de quintal no site. Queria um orçamento para fechar a área aqui de casa. Posso mandar fotos?',
    cta: 'Pedir orçamento para o quintal',
    relacionados: ['rede-de-protecao-piscina-unai', 'rede-de-protecao-gatos-unai', 'rede-de-protecao-sacada-varanda-unai'],
  },
  {
    slug: 'rede-de-protecao-piscina-unai',
    menu: 'Piscinas',
    resumo: 'Rede de proteção para a piscina de casas e áreas de lazer, pensada para crianças e pets.',
    h1: 'Rede de proteção para piscinas em Unaí, MG',
    title: 'Rede de proteção para piscina em Unaí, MG',
    desc: 'Rede de proteção para piscinas em Unaí, MG, para reduzir o risco de queda de crianças e animais. Casas e áreas de lazer. Orçamento pelo WhatsApp.',
    tipoServico: 'Instalação de rede de proteção para piscinas',
    fotoCard: 'piscina.jpg',
    fotoAberta: { arquivo: 'piscina.jpg', ph: 'Piscina com a rede de proteção instalada', alt: 'Rede de proteção instalada em piscina em Unaí, MG' },
    fotoDetalhe: { arquivo: 'piscina-acabamento.jpg', ph: 'Detalhe da fixação da rede na borda da piscina', alt: 'Detalhe da fixação da rede de proteção na borda da piscina' },
    intro: [
      'Instalamos rede de proteção para piscinas em Unaí. Ela ajuda a reduzir o risco de queda na água de crianças pequenas e de animais, em casas e áreas de lazer.',
      'A rede não substitui a atenção de um adulto. O formato da instalação depende da piscina e do espaço ao redor, por isso o orçamento parte de uma foto do local.',
    ],
    quando: [
      'Você tem piscina em casa e recebe crianças com frequência.',
      'Seu cachorro ou gato circula pela área da piscina.',
      'A piscina fica em área aberta, sem nenhuma barreira ao redor.',
      'Você quer uma camada a mais de segurança para os dias em que a casa está cheia.',
    ],
    tenhaEmMaos: [
      'Uma foto da piscina e do espaço ao redor.',
      'Comprimento e largura aproximados, e o formato da piscina.',
      'Quem circula pela área: criança, cachorro, gato.',
    ],
    faq: [
      ['A rede substitui a supervisão de um adulto?', 'Não. A rede ajuda a reduzir o risco, mas criança pequena deve sempre estar com um adulto por perto, principalmente perto da água.'],
      ['Serve para piscina de qualquer formato?', 'O formato e o espaço ao redor mudam a forma de instalar. Mande uma foto e as medidas aproximadas para vermos o seu caso.'],
      ['Dá para fazer o orçamento por foto?', 'Em muitos casos, sim: uma foto da área com as medidas aproximadas já ajuda bastante. Quando for preciso, combinamos a medição.'],
    ],
    msg: 'Oi! Vi a página de rede para piscinas no site. Queria um orçamento para a piscina aqui de casa. Posso mandar fotos?',
    cta: 'Pedir orçamento para a piscina',
    relacionados: ['fechamento-quintal-caes-gatos-unai', 'protecao-para-criancas-unai', 'rede-de-protecao-gatos-unai'],
  },
];

// ------------------------------------------------------------
//  CORES DAS REDES (as que o instalador trabalha hoje)
// ------------------------------------------------------------
export const cores = [
  { id: 'preta', nome: 'Preto', hex: '#162123' },
  { id: 'branca', nome: 'Branco', hex: '#FFFFFF' },
  { id: 'areia', nome: 'Areia', hex: '#CDBA94' },
];

// Tabela da página "Malhas e materiais". Acrescente linhas conforme confirmar com o instalador
// (ex.: abertura de cada malha, garantia, resistência ao sol).
export const especificacoes = [
  ['Material', 'Polietileno'],
  ['Cores', 'Preto, branco e areia'],
  ['Garantia do material', 'Em geral, 7 anos'],
];

// ------------------------------------------------------------
//  TRABALHOS (textos de EXEMPLO: troque pelos serviços reais)
// ------------------------------------------------------------
export const trabalhos = [
  {
    id: 'sacada',
    titulo: 'Sacada de apartamento',
    servico: 'rede-de-protecao-sacada-varanda-unai',
    foto: { arquivo: 'trabalho1.jpg', alt: 'Sacada de apartamento em Unaí com rede de proteção instalada' },
    precisava: 'Uma família com criança pequena queria usar a sacada sem preocupação e sem perder a vista.',
    bairro: '', // com autorização do cliente, ex.: 'Bairro Centro'
  },
  {
    id: 'janela',
    titulo: 'Janela de quarto para gato',
    servico: 'rede-de-protecao-gatos-unai',
    foto: { arquivo: 'trabalho2.jpg', alt: 'Janela com rede de proteção branca para gatos instalada em Unaí' },
    precisava: 'A tutora queria manter a janela aberta o dia todo sem o gato sair.',
    bairro: '',
  },
  {
    id: 'fachada',
    titulo: 'Janelas de fachada',
    servico: 'protecao-para-criancas-unai',
    foto: { arquivo: 'trabalho3.jpg', alt: 'Janela de fachada com rede de proteção branca instalada em Unaí' },
    precisava: 'Os pais queriam ventilar os quartos sem deixar as janelas abertas sem proteção.',
    bairro: '',
  },
];

// ------------------------------------------------------------
//  MALHAS (a confirmar com o instalador: textos e medidas)
// ------------------------------------------------------------
export const malhas = [
  { id: 'fina', nome: 'Malha fina', s: 12, texto: 'Mais fechada: indicada quando o objetivo é impedir a passagem de pets pequenos e filhotes.' },
  { id: 'media', nome: 'Malha média', s: 22, texto: 'Equilíbrio entre proteção e vista aberta, comum em sacadas e janelas.' },
  { id: 'larga', nome: 'Malha larga', s: 38, texto: 'Mais aberta: costuma servir para áreas externas amplas, conforme o porte do animal.' },
];

// ------------------------------------------------------------
//  COMO PEDIR O ORÇAMENTO
// ------------------------------------------------------------
export const passos = [
  ['Mande uma foto do local', 'Pelo WhatsApp, com a largura e a altura aproximadas do vão. Não precisa de medida exata.'],
  ['Receba o orçamento', 'Respondemos com a malha indicada e o valor para o seu caso.'],
  ['Combine a data', 'Se for preciso, marcamos a medição antes da instalação.'],
  ['Instalação e conferência', 'Instalamos e conferimos o acabamento com você.'],
];

// ------------------------------------------------------------
//  DÚVIDAS GERAIS (página /duvidas/ e FAQPage para o Google)
// ------------------------------------------------------------
export const faqGeral = [
  ['Vocês fazem orçamento por foto?', 'Em muitos casos, sim. Mande pelo WhatsApp uma foto do local com a largura e a altura aproximadas do vão. Quando for preciso, combinamos a medição antes de fechar.'],
  ['Quanto custa instalar rede de proteção?', 'O valor depende do tamanho do vão e do tipo de malha, então o orçamento sai caso a caso. O jeito mais rápido é mandar uma foto do local pelo WhatsApp. Veja também a página sobre o que muda o valor.'],
  ['Qual é a garantia?', 'Em geral, o material tem garantia de 7 anos. Os detalhes do que a garantia cobre são combinados junto com o orçamento.'],
  ['Qual a diferença entre rede e tela de proteção?', 'No dia a dia, os dois nomes são usados para o mesmo serviço: fechar o vão de janelas, sacadas e áreas externas com malha de polietileno para evitar quedas e fugas.'],
  ['Vocês instalam rede de proteção para piscina?', 'Sim. Mande uma foto da piscina e do espaço ao redor, com as medidas aproximadas, e passamos o orçamento. A rede ajuda a reduzir o risco, mas não substitui a supervisão de um adulto.'],
  ['Quais cores de rede vocês têm?', 'Trabalhamos com redes de polietileno nas cores preto, branco e areia. Mande uma foto do local e indicamos a que combina melhor.'],
  ['Atendem casas e apartamentos?','Sim. Instalamos em sacadas, varandas e janelas de apartamentos, e também em janelas, varandas e quintais de casas, em Unaí, MG.'],
  ['Preciso de autorização do condomínio?', 'Vale conferir o regulamento ou perguntar ao síndico antes, porque alguns prédios têm regras sobre fachada e cor. Se quiser, mande a foto e conversamos sobre a opção mais discreta.'],
  ['A rede substitui a supervisão de um adulto?', 'Não. A rede ajuda a reduzir o risco de queda, mas criança pequena deve sempre estar com um adulto por perto.'],
  ['Qual malha devo escolher?', 'Depende de quem vai usar o espaço e do local. Pets pequenos pedem aberturas menores. Mande uma foto e o porte do animal, e indicamos a opção mais adequada.'],
  ['Precisa furar a parede?', 'Depende do local e do tipo de fixação. Com uma foto, explicamos como ficaria no seu caso.'],
  ['É a mesma coisa que tela mosquiteira?', 'Não. A tela de proteção é feita para evitar quedas e fugas. A mosquiteira serve para insetos.'],
  ['Vocês atendem fora de Unaí?', 'O atendimento é em Unaí, MG. Se você está em outra cidade, pergunte pelo WhatsApp.'],
];

// ------------------------------------------------------------
//  QUANTO CUSTA (página de alta intenção de busca, sem preço fixo)
// ------------------------------------------------------------
export const custo = {
  slug: 'quanto-custa-rede-de-protecao-unai',
  h1: 'Quanto custa instalar rede de proteção em Unaí?',
  title: 'Quanto custa instalar rede de proteção em Unaí, MG',
  desc: 'O que muda o valor da instalação de rede de proteção em Unaí, MG, e como pedir um orçamento pelo WhatsApp com uma foto do local.',
  intro: [
    'O valor depende do tamanho do vão e do tipo de malha, então o orçamento sai caso a caso. O jeito mais rápido de saber é mandar uma foto do local pelo WhatsApp.',
    'Não publicamos uma tabela de preços porque duas sacadas, ou dois quintais, quase nunca são iguais.',
  ],
  muda: [
    ['Tamanho do vão', 'Largura e altura da janela, sacada ou trecho do quintal. Quanto maior a área, maior a quantidade de material.'],
    ['Tipo de malha e cor', 'A abertura da malha de polietileno muda conforme o objetivo: pets pequenos, crianças ou áreas externas. As cores disponíveis são preto, branco e areia.'],
    ['Tipo de local', 'Janela, sacada de apartamento, piscina e fechamento de quintal pedem fixações e tempos de trabalho diferentes.'],
    ['Acesso e altura', 'Instalações em andares altos ou de acesso difícil podem mudar o tempo e a forma de trabalho.'],
  ],
  pedir: [
    'Uma foto do local, de frente e de lado.',
    'Largura e altura aproximadas.',
    'O bairro em Unaí. Não precisa do endereço completo.',
  ],
  msg: 'Oi! Vi a página de preços no site. Queria saber quanto custa instalar rede de proteção. Posso mandar uma foto do local?',
};

// ------------------------------------------------------------
//  FOTOS: nome dos arquivos que você coloca em assets/fotos/
// ------------------------------------------------------------
export const fotosGerais = {
  hero: { arquivo: 'hero-sacada.jpg', ph: 'Sacada de apartamento com a rede instalada (foto grande do topo)', alt: 'Sacada de apartamento em Unaí com rede de proteção instalada' },
  heroMini: { arquivo: 'hero-janela.jpg', ph: 'Janela com a rede instalada, de perto (foto pequena do topo)', alt: 'Janela com rede de proteção branca instalada' },
};

// Fotos de referência usadas SÓ na prévia (as 3 imagens enviadas), enquanto as reais não chegam.
// Formato: 'nome-da-foto-real.jpg': ['foto-provisoria.jpg', 'enquadramento', zoom].
// Na versão final (modoPrevia: false) elas não entram no site: só as suas fotos de assets/fotos/.
export const fotosProvisorias = {
  'hero-sacada.jpg': ['sacada.jpg', '50% 50%'],
  'hero-janela.jpg': ['janela-branca.jpg', '50% 40%'],
  'sacada-aberta.jpg': ['sacada.jpg', '45% 50%'],
  'janela-aberta.jpg': ['janela-branca.jpg', '50% 45%'],
  'crianca-janela.jpg': ['janela-fachada.jpg', '70% 45%', 1.15],
  'gato-janela.jpg': ['janela-branca.jpg', '25% 75%', 1.35],
  'quintal-lateral.jpg': ['sacada.jpg', '15% 85%', 1.3],
  'piscina.jpg': ['sacada.jpg', '85% 25%', 1.35],
  'trabalho1.jpg': ['sacada.jpg', '50% 50%'],
  'trabalho2.jpg': ['janela-branca.jpg', '50% 50%'],
  'trabalho3.jpg': ['janela-fachada.jpg', '60% 50%'],
};
