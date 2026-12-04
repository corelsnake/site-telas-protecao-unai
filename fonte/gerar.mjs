// Gerador do site estático. Uso:  node gerar.mjs [pasta-de-saida]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  config as C, msgPadrao, servicos, trabalhos, malhas, cores, passos, faqGeral, custo, fotosGerais, especificacoes, fotosProvisorias,
} from './conteudo.mjs';

const aqui = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.resolve(aqui, process.argv[2] || '../site');

// ---------- utilidades ----------
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const wa = (msg) => `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(msg)}`;
const local = `${C.cidade}, ${C.uf}`;
const porSlug = Object.fromEntries(servicos.map((s) => [s.slug, s]));

// ---------- ícones de linha (interface) ----------
const I = {
  foto: '<rect x="3.5" y="9" width="25" height="17" rx="3"/><path d="M11.5 9l1.8-3h5.4l1.8 3"/><circle cx="16" cy="17.5" r="4.8"/><path d="M24 12.5h.5" stroke-width="2"/>',
  conversa: '<path d="M16 4.5a11.5 11.5 0 0 0-9.9 17.4L4.5 27.5l5.8-1.5A11.5 11.5 0 1 0 16 4.5z"/><path d="M11 14h10M11 18.5h6.5"/>',
  malha: '<path d="M16 3.5 28.5 16 16 28.5 3.5 16z"/><path d="M9.75 9.75l12.5 12.5M22.25 9.75 9.75 22.25"/>',
  cores: '<circle cx="12" cy="12.5" r="6.5"/><circle cx="20" cy="12.5" r="6.5"/><circle cx="16" cy="19.5" r="6.5"/>',
  escudo: '<path d="M16 3.5 26 7.5v7.5c0 6.8-4.3 11.2-10 13.5C10.3 26.2 6 21.8 6 15V7.5z"/><path d="M11.5 15.8l3.2 3.2 6-6.5"/>',
  check: '<path d="M7 16.5l6 6L25 10"/>',
  seta: '<path d="M6 16h20M19 9l7 7-7 7"/>',
  chevron: '<path d="M12 7l9 9-9 9"/>',
  mais: '<path d="M16 7v18M7 16h18"/>',
  local: '<path d="M16 28s9-8.2 9-15a9 9 0 0 0-18 0c0 6.8 9 15 9 15z"/><circle cx="16" cy="13" r="3.2"/>',
};
const ico = (n, cls = '') => `<svg class="i ${cls}" viewBox="0 0 32 32" aria-hidden="true" focusable="false">${I[n]}</svg>`;

const ICONE_WA = '<svg class="ico-wa" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12.04 2a9.9 9.9 0 0 0-8.47 15.05L2 22l5.1-1.34A9.93 9.93 0 1 0 12.04 2Zm0 18.1a8.15 8.15 0 0 1-4.15-1.14l-.3-.18-3.03.8.81-2.95-.2-.31a8.17 8.17 0 1 1 6.87 3.78Zm4.48-6.12c-.25-.12-1.45-.72-1.67-.8-.22-.08-.39-.12-.55.12-.16.25-.63.8-.77.97-.14.16-.28.18-.53.06a6.7 6.7 0 0 1-3.32-2.9c-.25-.43.25-.4.72-1.33.08-.16.04-.3-.02-.43-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47c-.16 0-.43.06-.65.3-.22.25-.86.84-.86 2.05s.88 2.38 1 2.55c.12.16 1.73 2.64 4.2 3.7 1.56.67 2.17.73 2.95.62.48-.07 1.45-.59 1.65-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.47-.28Z"/></svg>';

const LOGO = '<svg class="marca-ico" viewBox="0 0 40 40" aria-hidden="true" focusable="false"><rect width="40" height="40" rx="11" fill="#73BF50"/><path d="M20 8.5 31.5 20 20 31.5 8.5 20Z M14.25 14.25l11.5 11.5 M25.75 14.25l-11.5 11.5" fill="none" stroke="#10300A" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"/></svg>';
const marca = (root) => `<a class="marca" href="${root || './'}" aria-label="${esc(C.nome)}, página inicial">${LOGO}<span class="marca-txt"><b>Telas de Proteção</b><small>${esc(C.cidade)} · ${esc(C.estado)}</small></span></a>`;

// ---------- fotos ----------
// Ordem de prioridade: foto real (assets/fotos) > foto provisória da prévia > nada.
const temReal = (arq) => fs.existsSync(path.join(aqui, 'estatico/assets/fotos', arq)) || fs.existsSync(path.join(OUT, 'assets/fotos', arq));
function midia(f, root, cls = '', prioridade = false) {
  let src = null; let estilo = '';
  if (temReal(f.arquivo) || !C.modoPrevia) {
    src = `${root}assets/fotos/${f.arquivo}`;
  } else if (fotosProvisorias[f.arquivo]) {
    const [arq, pos = '50% 50%', zoom = 1] = fotosProvisorias[f.arquivo];
    src = `${root}assets/fotos-provisorias/${arq}`;
    estilo = ` style="object-position:${pos};${zoom !== 1 ? `transform:scale(${zoom});transform-origin:${pos}` : ''}"`;
  }
  const img = src ? `<img src="${src}" alt="${esc(f.alt)}" ${prioridade ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"${estilo}${C.modoPrevia ? '' : ' onerror="this.remove()"'}>` : '';
  return `<figure class="midia ${cls}">${img}</figure>`;
}

// ---------- peças comuns ----------
const botaoWa = (msg, rotulo, evento, cls = '') => `<a class="btn btn-wa ${cls}" data-evento="${evento}" href="${wa(msg)}" rel="noopener">${ICONE_WA}<span>${esc(rotulo)}</span></a>`;
const link = (href, rotulo) => `<a class="link" href="${href}"><span>${esc(rotulo)}</span>${ico('seta')}</a>`;
const faqHtml = (lista) => `<div class="faqs">${lista.map(([q, a]) => `<details class="faq"><summary>${esc(q)}${ico('mais')}</summary><p>${esc(a)}</p></details>`).join('')}</div>`;
const lista = (itens) => `<ul class="lista">${itens.map((q) => `<li>${ico('check')}<span>${esc(q)}</span></li>`).join('')}</ul>`;

function cartaoServico(s, root) {
  return `<li><a class="sv" href="${root}${s.slug}/">
    ${midia({ arquivo: s.fotoAberta.arquivo, alt: '' }, root, 'sv-foto r-43')}
    <div class="sv-txt"><h3 class="t3">${esc(s.menu)}</h3><p>${esc(s.resumo)}</p><span class="link"><span>Ver serviço</span>${ico('seta')}</span></div>
  </a></li>`;
}

function finalCta(root, titulo, texto, msg = msgPadrao) {
  return `<section class="final">
  <div class="wrap final-in">
    <div>
      <h2 class="t2">${esc(titulo)}</h2>
      <p>${esc(texto)}</p>
    </div>
    <div class="acoes">${botaoWa(msg, 'Pedir orçamento pelo WhatsApp', 'whatsapp_final', 'btn-lg')}</div>
  </div>
</section>`;
}

function composer() {
  const chip = (tipo, nome, valor, rotulo) => `<label class="chip"><input type="${tipo}" name="${nome}" value="${esc(valor)}"><span>${esc(rotulo || valor)}</span></label>`;
  return `<form class="msg" data-wa="${C.whatsapp}" data-cidade="${esc(C.cidade)}" onsubmit="return false">
  <h3>Monte sua mensagem</h3>
  <p>Marque as opções e a mensagem fica pronta para enviar.</p>
  <fieldset><legend>O que você quer proteger?</legend><div class="chips">
    ${chip('radio', 'local', 'Sacada ou varanda')}${chip('radio', 'local', 'Janela')}${chip('radio', 'local', 'Piscina')}${chip('radio', 'local', 'Quintal ou área externa')}
  </div></fieldset>
  <fieldset><legend>Quem vai usar o espaço?</legend><div class="chips">
    ${chip('checkbox', 'quem', 'criança', 'Criança')}${chip('checkbox', 'quem', 'gato', 'Gato')}${chip('checkbox', 'quem', 'cachorro', 'Cachorro')}
  </div></fieldset>
  <fieldset><legend>Tipo de imóvel</legend><div class="chips">
    ${chip('radio', 'imovel', 'Apartamento')}${chip('radio', 'imovel', 'Casa')}
  </div></fieldset>
  <label class="campo">Bairro (opcional)<input type="text" name="bairro" autocomplete="off" placeholder="Ex.: Centro"></label>
  <div class="bolha" aria-live="polite"><small>Prévia da mensagem</small><p data-prev>${esc(msgPadrao)}</p></div>
  <a class="btn btn-wa btn-lg" data-evento="whatsapp_composer" data-wa-link href="${wa(msgPadrao)}" rel="noopener">${ICONE_WA}<span>Enviar pelo WhatsApp</span></a>
</form>`;
}

function comparador(malhaInicial = 1) {
  const m0 = malhas[malhaInicial];
  const segm = malhas.map((m, i) => `<label><input type="radio" name="malha" value="${m.id}" data-s="${m.s}" data-nome="${esc(m.nome)}" data-txt="${esc(m.texto)}"${i === malhaInicial ? ' checked' : ''}><span>${esc(m.nome.replace('Malha ', '').replace(/^./, (c) => c.toUpperCase()))}</span></label>`).join('');
  const cs = cores.map((c, i) => `<label><input type="radio" name="cor" value="${c.id}" data-hex="${c.hex}" data-nome="${esc(c.nome)}"${i === 0 ? ' checked' : ''}><i style="background:${c.hex}"></i><span>${esc(c.nome)}</span></label>`).join('');
  return {
    controles: `<fieldset class="ctrl"><legend>Abertura da malha</legend><div class="segm">${segm}</div></fieldset>
      <fieldset class="ctrl"><legend>Cor da rede</legend><div class="cores">${cs}</div></fieldset>
      <p class="malha-txt" data-malha-txt>${esc(m0.texto)}</p>`,
    demo: `<figure class="malha-demo" style="--s:${m0.s}px;--fio:${cores[0].hex}" data-malha-demo><figcaption data-malha-leg>${esc(m0.nome)}, ${esc(cores[0].nome.toLowerCase())}</figcaption></figure>`,
  };
}

// ---------- layout ----------
function layout({ profundidade, caminho, title, desc, corpo, jsonld = [], classe = '', indexar = true, atual = '' }) {
  const root = profundidade ? '../'.repeat(profundidade) : '';
  const canonical = `${C.url}/${caminho}`;
  const titulo = title.length + C.nome.length + 3 <= 66 ? `${title} | ${C.nome}` : title;
  const msg = wa(msgPadrao);
  const ld = jsonld.map((o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`).join('\n');
  const sub = servicos.map((s) => `<li><a href="${root}${s.slug}/">${esc(s.menu)}</a></li>`).join('');
  const cur = (k) => (atual === k ? ' aria-current="page"' : '');
  return `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(titulo)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${canonical}">
${indexar ? '' : '<meta name="robots" content="noindex">\n'}<meta name="theme-color" content="#194E0C">
<meta property="og:type" content="website">
<meta property="og:locale" content="pt_BR">
<meta property="og:site_name" content="${esc(C.nome)}">
<meta property="og:title" content="${esc(titulo)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${C.url}/assets/og.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${root}favicon.svg" type="image/svg+xml">
${C.modoPrevia ? '' : `<link rel="preload" href="${root}assets/fonts/outfit-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
`}<link rel="stylesheet" href="${root}assets/css/fontes.css">
<link rel="stylesheet" href="${root}assets/css/site.css">
<script>document.documentElement.classList.add('js')</script>
${ld}
</head>
<body class="${classe}">
<a class="pular" href="#conteudo">Ir para o conteúdo</a>
<div class="util">
  <div class="wrap util-in">
    <p class="util-local">${ico('local')}Atendimento em ${esc(local)}, para casas e apartamentos</p>
    <p>${ICONE_WA.replace('ico-wa', 'ico-wa i')}Orçamento pelo WhatsApp <a href="${msg}" data-evento="whatsapp_util" rel="noopener">${esc(C.whatsappExibir)}</a></p>
  </div>
</div>
<header class="topo">
  <div class="wrap topo-in">
    ${marca(root)}
    <button class="menu-btn" type="button" aria-expanded="false" aria-controls="nav-principal"><i></i>Menu</button>
    <nav id="nav-principal" class="nav" aria-label="Principal">
      <ul>
        <li class="tem-sub"><a href="${root || './'}#servicos"${cur('servicos')}>Serviços${ico('chevron', 'seta-baixo')}</a><ul class="sub">${sub}</ul></li>
        <li><a href="${root}trabalhos/"${cur('trabalhos')}>Trabalhos</a></li>
        <li><a href="${root}malhas-e-materiais/"${cur('malhas')}>Malhas e cores</a></li>
        <li><a href="${root}quanto-custa-rede-de-protecao-unai/"${cur('custo')}>Quanto custa</a></li>
        <li><a href="${root}duvidas/"${cur('duvidas')}>Dúvidas</a></li>
      </ul>
    </nav>
    <a class="btn btn-wa btn-sm btn-topo" data-evento="whatsapp_topo" href="${msg}" rel="noopener">${ICONE_WA}<span>Pedir orçamento</span></a>
  </div>
</header>
<main id="conteudo">
${corpo}
</main>
<footer class="rodape">
  <div class="wrap rodape-in">
    <div class="rodape-marca">
      ${marca(root)}
      <p>Instalação de redes e telas de proteção em ${esc(local)}: sacadas, janelas, piscinas e quintais, em casas e apartamentos.</p>
    </div>
    <div>
      <h2 class="rodape-t">Canais de atendimento</h2>
      <a class="rodape-wa" href="${msg}" data-evento="whatsapp_rodape" rel="noopener">WhatsApp ${esc(C.whatsappExibir)}</a>
      <p>Mande uma foto do local e tire suas dúvidas antes de pedir o orçamento.</p>
      ${C.instagram ? `<a href="${esc(C.instagram)}" rel="noopener">Instagram</a>` : ''}
    </div>
    <div><h2 class="rodape-t">Serviços</h2><ul>${sub}</ul></div>
    <div><h2 class="rodape-t">Informações</h2><ul>
      <li><a href="${root}trabalhos/">Trabalhos realizados</a></li>
      <li><a href="${root}malhas-e-materiais/">Malhas e cores</a></li>
      <li><a href="${root}quanto-custa-rede-de-protecao-unai/">Quanto custa</a></li>
      <li><a href="${root}duvidas/">Dúvidas frequentes</a></li>
    </ul></div>
  </div>
  <div class="rodape-fim"><div class="wrap"><p>© 2026 ${esc(C.nome)}. Todos os direitos reservados.</p><p>Atendimento em ${esc(local)}.</p></div></div>
</footer>
<a class="cta-fixo btn btn-wa btn-lg" data-evento="whatsapp_fixo" href="${msg}" rel="noopener">${ICONE_WA}<span>Pedir orçamento pelo WhatsApp</span></a>
<script src="${root}assets/js/site.js" defer></script>
</body>
</html>
`;
}

const negocio = () => ({
  '@context': 'https://schema.org',
  '@type': 'HomeAndConstructionBusiness',
  name: C.nome,
  url: C.url,
  telephone: `+${C.whatsapp}`,
  description: `Instalação de redes e telas de proteção em ${local}: sacadas, janelas, piscinas, quintais e áreas externas.`,
  areaServed: { '@type': 'City', name: C.cidade, containedInPlace: { '@type': 'AdministrativeArea', name: C.estado } },
  knowsAbout: ['rede de proteção', 'tela de proteção', 'rede para gatos', 'proteção para crianças', 'rede de proteção para piscina'],
});
const migalhas = (itens) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: itens.map(([nome, url], i) => ({ '@type': 'ListItem', position: i + 1, name: nome, item: url })),
});
const faqLd = (lista) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: lista.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
});
const servicoLd = (s) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: s.h1,
  serviceType: s.tipoServico,
  provider: { '@type': 'HomeAndConstructionBusiness', name: C.nome, url: C.url },
  areaServed: { '@type': 'City', name: C.cidade },
  url: `${C.url}/${s.slug}/`,
});


// ---------- páginas ----------
const paginas = [];

// HOME
{
  const root = '';
  const cards = servicos.map((s) => cartaoServico(s, root)).join('\n');
  const passosHtml = passos.map(([t, p]) => `<li><h3>${esc(t)}</h3><p>${esc(p)}</p></li>`).join('');
  const comp = comparador(1);
  const galeria = trabalhos.map((t) => {
    const sv = porSlug[t.servico];
    return `<a class="gl" href="trabalhos/#${t.id}">${midia(t.foto, root)}<figcaption><span><small>${esc(sv.menu)}</small><b>${esc(t.titulo)}</b></span>${ico('seta')}</figcaption></a>`;
  }).join('\n');

  const corpo = `
<section class="hero">
  <div class="wrap hero-in">
    <div class="hero-txt">
      <h1><span class="t1">Proteção para a sua casa, sem perder a vista</span><span class="rotulo">Redes e telas de proteção em ${esc(local)}</span></h1>
      <p class="lead">Instalamos redes e telas de proteção em sacadas, janelas, piscinas e quintais, para crianças, gatos e cães. Mande uma foto do local e receba o orçamento pelo WhatsApp.</p>
      <div class="acoes">
        ${botaoWa(msgPadrao, 'Pedir orçamento pelo WhatsApp', 'whatsapp_hero', 'btn-lg')}
        ${link('trabalhos/', 'Ver trabalhos')}
      </div>
      <ul class="selos">
        <li>${ico('check')}Orçamento por foto</li>
        <li>${ico('check')}Garantia de 7 anos no material</li>
        <li>${ico('check')}Casas e apartamentos</li>
      </ul>
    </div>
    <div class="hero-vis">
      ${midia(fotosGerais.hero, root, 'r-45 hero-foto', true)}
      ${midia(fotosGerais.heroMini, root, 'r-11 hero-mini', true)}
      <div class="hero-cartao">
        <b>Cores da rede</b>
        <ul class="amostras">${cores.map((c) => `<li><i style="background:${c.hex}"></i>${esc(c.nome)}</li>`).join('')}</ul>
      </div>
    </div>
  </div>
</section>

<section class="sec sec-comp" aria-labelledby="t-comp">
  <div class="wrap">
    <div class="sec-cab sec-cab-c">
      <h2 class="t2" id="t-comp">Com você do orçamento à instalação</h2>
    </div>
    <ul class="comp">
      <li>${ico('foto')}<h3>Orçamento por foto</h3><p>Mande a foto do local e as medidas aproximadas.</p></li>
      <li>${ico('conversa')}<h3>Atendimento no WhatsApp</h3><p>Você fala direto com quem faz a instalação.</p></li>
      <li>${ico('malha')}<h3>Redes de polietileno</h3><p>Malha indicada para cada local e para quem usa.</p></li>
      <li>${ico('escudo')}<h3>Garantia de 7 anos</h3><p>No material, com os detalhes no orçamento.</p></li>
    </ul>
  </div>
</section>

<section class="sec sec-servicos" id="servicos" aria-labelledby="t-serv">
  <div class="wrap">
    <div class="sec-cab sec-cab-lado">
      <div>
        <span class="rotulo">Serviços</span>
        <h2 class="t2" id="t-serv">O que você quer proteger?</h2>
      </div>
      <p class="lead">Cada serviço tem uma página com fotos, dúvidas e o que separar antes de pedir o orçamento.</p>
    </div>
    <ul class="servicos">${cards}</ul>
  </div>
</section>

<section class="sec sec-nevoa" id="trabalhos" aria-labelledby="t-trab">
  <div class="wrap">
    <div class="sec-cab sec-cab-lado">
      <div>
        <span class="rotulo">Trabalhos realizados</span>
        <h2 class="t2" id="t-trab">Instalações feitas em ${esc(C.cidade)}</h2>
      </div>
      ${link('trabalhos/', 'Ver todos os trabalhos')}
    </div>
    <div class="galeria">${galeria}</div>
  </div>
</section>

<section class="sec" id="malhas" aria-labelledby="t-malha">
  <div class="wrap malhas">
    <div>
      <span class="rotulo">Malhas e cores</span>
      <h2 class="t2" id="t-malha">Escolha a malha e a cor que combinam com o seu espaço</h2>
      ${comp.controles}
      ${link('malhas-e-materiais/', 'Ver malhas e materiais')}
    </div>
    ${comp.demo}
  </div>
</section>

<section class="sec sec-nevoa" id="como-pedir" aria-labelledby="t-pedir">
  <div class="wrap pedir">
    <div>
      <span class="rotulo">Como pedir</span>
      <h2 class="t2" id="t-pedir">Seu orçamento em quatro passos</h2>
      <p class="lead">Tudo pelo WhatsApp, sem precisar de visita para começar.</p>
      <ol class="passos">${passosHtml}</ol>
    </div>
    ${composer()}
  </div>
</section>

<section class="sec" id="duvidas" aria-labelledby="t-duv">
  <div class="wrap duvidas">
    <div class="duvidas-lado">
      <span class="rotulo">Dúvidas</span>
      <h2 class="t2" id="t-duv">Perguntas frequentes</h2>
      <p class="lead">O que mais perguntam antes de pedir o orçamento.</p>
      ${link('duvidas/', 'Ver todas as dúvidas')}
    </div>
    ${faqHtml(faqGeral.slice(0, 6))}
  </div>
</section>

${finalCta(root, 'Mande uma foto do local e receba seu orçamento', `Atendimento pelo WhatsApp para casas e apartamentos em ${local}.`)}`;
  paginas.push({
    profundidade: 0, caminho: '',
    title: `Redes e telas de proteção em ${local}`,
    desc: `Instalação de redes e telas de proteção em ${local}: sacadas, janelas, piscinas, quintais e áreas externas, para crianças, gatos e cães. Orçamento pelo WhatsApp.`,
    corpo, classe: 'home',
    jsonld: [negocio(), faqLd(faqGeral.slice(0, 6))],
  });
}

// cabeçalho das páginas internas
const migalha = (root, nome) => `<nav class="migalha" aria-label="Você está em"><a href="${root}">Início</a>${ico('chevron')}<span>${esc(nome)}</span></nav>`;
const topoSimples = (root, nome, h1, intros, extra = '') => `<div class="pg-topo pg-topo-simples"><div class="wrap">
  ${migalha(root, nome)}
  <h1 class="t1">${esc(h1)}</h1>
  ${intros.map((p) => `<p class="pg-intro">${esc(p)}</p>`).join('')}
  ${extra}
</div></div>`;

// SERVIÇOS
for (const s of servicos) {
  const root = '../';
  const rel = s.relacionados.map((r) => cartaoServico(porSlug[r], root)).join('');
  const corpo = `
<div class="pg-topo">
  <div class="wrap">
    ${migalha(root, s.menu)}
    <div class="pg-hero">
      <div>
        <span class="rotulo">${esc(s.menu)}</span>
        <h1 class="t1">${esc(s.h1)}</h1>
        ${s.intro.map((p) => `<p class="pg-intro">${esc(p)}</p>`).join('')}
        <div class="acoes">
          ${botaoWa(s.msg, s.cta, 'whatsapp_servico', 'btn-lg')}
          ${link(`${root}trabalhos/`, 'Ver trabalhos')}
        </div>
      </div>
      ${midia(s.fotoAberta, root, 'r-45 pg-foto', true)}
    </div>
  </div>
</div>

<section class="sec">
  <div class="wrap duas">
    <div>
      <h2 class="t2">Quando faz sentido</h2>
      <p class="lead">Situações em que a rede costuma ser a solução.</p>
      ${lista(s.quando)}
    </div>
    <div class="caixa">
      <h2>Tenha em mãos para o orçamento</h2>
      ${lista(s.tenhaEmMaos)}
      ${botaoWa(s.msg, 'Enviar pelo WhatsApp', 'whatsapp_servico_caixa')}
    </div>
  </div>
</section>

<section class="sec sec-nevoa">
  <div class="wrap duvidas">
    <div class="duvidas-lado">
      <span class="rotulo">Dúvidas</span>
      <h2 class="t2">Perguntas sobre este serviço</h2>
      <p class="lead">Não achou sua resposta? Pergunte pelo WhatsApp.</p>
      ${link(`${root}duvidas/`, 'Ver todas as dúvidas')}
    </div>
    ${faqHtml(s.faq)}
  </div>
</section>

<section class="sec">
  <div class="wrap">
    <div class="sec-cab"><h2 class="t2">Outros serviços em ${esc(C.cidade)}</h2></div>
    <ul class="servicos">${rel}</ul>
  </div>
</section>

${finalCta(root, 'Mande uma foto e receba seu orçamento', `Atendimento pelo WhatsApp em ${local}.`, s.msg)}`;
  paginas.push({
    profundidade: 1, caminho: `${s.slug}/`, title: s.title, desc: s.desc, corpo, classe: 'servico', atual: 'servicos',
    jsonld: [negocio(), servicoLd(s), faqLd(s.faq), migalhas([['Início', `${C.url}/`], [s.menu, `${C.url}/${s.slug}/`]])],
  });
}

// TRABALHOS
{
  const root = '../';
  const itens = trabalhos.map((t) => {
    const sv = porSlug[t.servico];
    return `<article class="trabalho" id="${t.id}">
  <div class="trabalho-vis">${midia(t.foto, root, 'r-43')}</div>
  <div>
    <span class="rotulo">${esc(sv.menu)}${t.bairro ? ` · ${esc(t.bairro)}` : ''}</span>
    <h2>${esc(t.titulo)}</h2>
    <p>${esc(t.precisava)}</p>
    <div class="acoes">${botaoWa(sv.msg, 'Quero algo parecido', 'whatsapp_trabalho')}${link(`${root}${sv.slug}/`, 'Ver o serviço')}</div>
  </div>
</article>`;
  }).join('\n');
  const avals = C.avaliacoes.length ? `<section class="sec sec-nevoa"><div class="wrap"><div class="sec-cab"><h2 class="t2">O que dizem os clientes</h2></div><ul class="avals">${C.avaliacoes.map((a) => `<li><p>${esc(a.texto)}</p><b>${esc(a.nome)}${a.bairro ? `, ${esc(a.bairro)}` : ''}</b></li>`).join('')}</ul></div></section>` : '';
  const corpo = `
${topoSimples(root, 'Trabalhos', `Trabalhos de redes e telas de proteção em ${local}`, ['Algumas instalações feitas em casas e apartamentos, com o que cada morador precisava.'])}
<section class="sec"><div class="wrap trabalhos">${itens}</div></section>
${avals}
${finalCta(root, 'Quer algo parecido na sua casa?', 'Mande uma foto do local pelo WhatsApp e receba o orçamento.')}`;
  paginas.push({
    profundidade: 1, caminho: 'trabalhos/', atual: 'trabalhos',
    title: `Trabalhos de redes e telas de proteção em ${local}`,
    desc: `Veja instalações de redes e telas de proteção feitas em ${local}: sacadas, janelas e áreas externas, com o que cada morador precisava.`,
    corpo, classe: 'trabalhos-pg',
    jsonld: [negocio(), migalhas([['Início', `${C.url}/`], ['Trabalhos', `${C.url}/trabalhos/`]])],
  });
}

// MALHAS E MATERIAIS
{
  const root = '../';
  const comp = comparador(1);
  const linhas = especificacoes.map(([k, v]) => `<tr><th scope="row">${esc(k)}</th><td>${esc(v)}</td></tr>`).join('');
  const corpo = `
${topoSimples(root, 'Malhas e cores', 'Malhas e cores das redes de proteção', ['As redes são de polietileno, nas cores preto, branco e areia. A abertura da malha muda conforme o local e quem vai usar o espaço.'])}
<section class="sec"><div class="wrap malhas">
  <div>
    <span class="rotulo">Compare</span>
    <h2 class="t2">Veja a diferença entre as malhas</h2>
    ${comp.controles}
  </div>
  ${comp.demo}
</div></section>
<section class="sec sec-nevoa"><div class="wrap duas">
  <div>
    <h2 class="t2">Especificações</h2>
    <p class="lead">Informações do material usado nas instalações.</p>
    <table class="tabela"><tbody>${linhas}</tbody></table>
  </div>
  <div class="caixa">
    <h2>Como escolher a malha</h2>
    <p>A abertura define o que passa e o que não passa pela rede. Pets pequenos e filhotes pedem aberturas menores. Para áreas externas amplas, aberturas maiores podem bastar, conforme o porte do animal.</p>
    <p>Na dúvida, mande uma foto do local e conte quem vai usar o espaço.</p>
    ${botaoWa(msgPadrao, 'Pedir indicação pelo WhatsApp', 'whatsapp_malhas')}
  </div>
</div></section>
${finalCta(root, 'Não sabe qual malha escolher?', 'Mande uma foto do local e indicamos a malha e a cor para o seu caso.')}`;
  paginas.push({
    profundidade: 1, caminho: 'malhas-e-materiais/', atual: 'malhas',
    title: 'Malhas e cores das redes de proteção',
    desc: `Conheça as malhas de polietileno e as cores (preto, branco e areia) das redes e telas de proteção instaladas em ${local}.`,
    corpo, classe: 'malhas-pg',
    jsonld: [negocio(), migalhas([['Início', `${C.url}/`], ['Malhas e cores', `${C.url}/malhas-e-materiais/`]])],
  });
}

// DÚVIDAS
{
  const root = '../';
  const corpo = `
${topoSimples(root, 'Dúvidas', `Dúvidas sobre redes e telas de proteção em ${local}`, ['Respostas rápidas para o que mais perguntam antes de pedir o orçamento.'])}
<section class="sec"><div class="wrap estreito">
  ${faqHtml(faqGeral)}
  <div class="caixa"><h2>Ficou com outra dúvida?</h2><p>Pergunte pelo WhatsApp. Se puder, mande uma foto do local.</p>${botaoWa(msgPadrao, 'Falar pelo WhatsApp', 'whatsapp_duvidas')}</div>
</div></section>`;
  paginas.push({
    profundidade: 1, caminho: 'duvidas/', atual: 'duvidas',
    title: `Dúvidas sobre redes e telas de proteção em ${local}`,
    desc: `Respostas sobre orçamento por foto, malhas, cores, garantia, condomínio e atendimento de redes e telas de proteção em ${local}.`,
    corpo, classe: 'duvidas-pg',
    jsonld: [negocio(), faqLd(faqGeral), migalhas([['Início', `${C.url}/`], ['Dúvidas', `${C.url}/duvidas/`]])],
  });
}

// QUANTO CUSTA
{
  const root = '../';
  const passosHtml = passos.map(([t, p]) => `<li><h3>${esc(t)}</h3><p>${esc(p)}</p></li>`).join('');
  const corpo = `
${topoSimples(root, 'Quanto custa', custo.h1, custo.intro, `<div class="acoes">${botaoWa(custo.msg, 'Pedir orçamento pelo WhatsApp', 'whatsapp_custo', 'btn-lg')}</div>`)}
<section class="sec"><div class="wrap">
  <div class="sec-cab"><span class="rotulo">Valor</span><h2 class="t2">O que muda o valor</h2></div>
  <dl class="muda">${custo.muda.map(([t, d]) => `<div><dt>${esc(t)}</dt><dd>${esc(d)}</dd></div>`).join('')}</dl>
</div></section>
<section class="sec sec-nevoa"><div class="wrap pedir">
  <div>
    <span class="rotulo">Como pedir</span>
    <h2 class="t2">Para pedir o orçamento</h2>
    ${lista(custo.pedir)}
    <ol class="passos passos-sep">${passosHtml}</ol>
  </div>
  ${composer()}
</div></section>`;
  paginas.push({
    profundidade: 1, caminho: `${custo.slug}/`, title: custo.title, desc: custo.desc, corpo, classe: 'custo-pg', atual: 'custo',
    jsonld: [negocio(), migalhas([['Início', `${C.url}/`], ['Quanto custa', `${C.url}/${custo.slug}/`]])],
  });
}

// ---------- escrita ----------
// limpa só o que o gerador cria: nunca apaga as fotos (assets/fotos), o .git nem outros arquivos seus (ex.: CNAME)
fs.mkdirSync(OUT, { recursive: true });
for (const nome of fs.readdirSync(OUT)) {
  const alvo = path.join(OUT, nome);
  if (nome === 'assets') {
    for (const sub of fs.readdirSync(alvo)) if (sub !== 'fotos') fs.rmSync(path.join(alvo, sub), { recursive: true, force: true });
  } else if (['404.html', 'index.html', 'sitemap.xml', 'robots.txt', '_headers', 'favicon.svg'].includes(nome)
    || paginasSlugs().includes(nome)) {
    fs.rmSync(alvo, { recursive: true, force: true });
  }
}
function paginasSlugs() { return paginas.map((p) => p.caminho.split('/')[0]).filter(Boolean); }
fs.cpSync(path.join(aqui, 'estatico'), OUT, { recursive: true });
fs.mkdirSync(path.join(OUT, 'assets/fotos'), { recursive: true });

if (!C.modoPrevia) fs.rmSync(path.join(OUT, 'assets/fotos-provisorias'), { recursive: true, force: true });

// lista das fotos esperadas
{
  const todas = new Map();
  const add = (f, ph) => f && todas.set(f.arquivo, ph || f.ph || f.alt);
  add(fotosGerais.hero); add(fotosGerais.heroMini);
  servicos.forEach((s) => add(s.fotoAberta));
  trabalhos.forEach((t) => add(t.foto, `Trabalho: ${t.titulo}`));
  const linhas = [...todas].map(([a, ph]) => `${a}  ->  ${ph}`).join('\n');
  fs.writeFileSync(path.join(OUT, 'assets/fotos/LEIA-ME.txt'),
    `Coloque aqui as fotos reais, com EXATAMENTE estes nomes (JPG, de preferência 1600 px de largura e até 300 KB cada).\nAssim que o arquivo existir, ele substitui a foto provisória da prévia.\n\n${linhas}\n`);
}

// fonte: na prévia vai embutida (o navegador bloqueia fontes de arquivo ao abrir o HTML com dois cliques);
// na versão final (modoPrevia = false) fica como arquivo separado, que carrega mais rápido.
{
  const arq = 'outfit-latin-wght-normal.woff2';
  const src = C.modoPrevia
    ? `url(data:font/woff2;base64,${fs.readFileSync(path.join(OUT, 'assets/fonts', arq)).toString('base64')})`
    : `url("../fonts/${arq}")`;
  fs.writeFileSync(path.join(OUT, 'assets/css/fontes.css'),
    `@font-face{font-family:"Outfit";src:${src} format("woff2");font-weight:100 900;font-style:normal;font-display:swap}\n`);
  if (C.modoPrevia) fs.rmSync(path.join(OUT, 'assets/fonts'), { recursive: true, force: true });
}

for (const p of paginas) {
  const dir = path.join(OUT, p.caminho);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), layout(p));
}

// 404
fs.writeFileSync(path.join(OUT, '404.html'), layout({
  profundidade: 0, caminho: '404.html', title: 'Página não encontrada', indexar: false,
  desc: 'A página que você procura não existe.',
  corpo: `<section class="sec"><div class="wrap estreito"><span class="rotulo">Erro 404</span><h1 class="t1">Página não encontrada</h1><p class="pg-intro">O endereço pode ter mudado. Volte para o início ou fale direto pelo WhatsApp.</p><div class="acoes" style="margin-top:32px">${botaoWa(msgPadrao, 'Falar pelo WhatsApp', 'whatsapp_404')}<a class="btn btn-linha" href="/">Voltar ao início</a></div></div></section>`,
}));

// sitemap e robots
const urls = paginas.map((p) => `  <url><loc>${C.url}/${p.caminho}</loc><lastmod>${C.dataAtualizacao}</lastmod><priority>${p.caminho === '' ? '1.0' : '0.8'}</priority></url>`).join('\n');
fs.writeFileSync(path.join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
fs.writeFileSync(path.join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${C.url}/sitemap.xml\n`);

// cabeçalhos de cache (Cloudflare Pages)
fs.writeFileSync(path.join(OUT, '_headers'), `/assets/fonts/*\n  Cache-Control: public, max-age=31536000, immutable\n/assets/*\n  Cache-Control: public, max-age=86400\n/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n`);

console.log(`Site gerado em ${OUT} (${paginas.length} páginas)`);
