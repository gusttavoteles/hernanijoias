/* =============================================================
   HERNANI JOIAS · LÓGICA DO CATÁLOGO (v2)
   - Monta menu, filtros e grade a partir de data/produtos.js
   - Filtros: categoria, coleção Noivos, Novidades, Favoritos e busca
   - Ordenação: relevância, novidades, nome, preço
   - Favoritos salvos no próprio navegador (localStorage)
   - Galeria (lightbox) com todas as fotos do modelo:
     setas, miniaturas, teclado (← → Esc) e deslizar no celular
   - Link direto para um modelo: index.html#modelo=<id>
   ============================================================= */
(function () {
  "use strict";

  var CONFIG = window.HJ_CONFIG || {};
  var CATEGORIAS = window.HJ_CATEGORIAS || {};
  var PRODUTOS = window.HJ_PRODUTOS || [];

  // Quantas imagens ilustrativas mostrar quando o modelo ainda não tem fotos
  var QTD_ILUSTRATIVAS = 3;
  var PLACEHOLDER = {
    anel: "img/placeholders/anel.svg",
    alianca: "img/placeholders/anel.svg",
    colar: "img/placeholders/colar.svg",
    brinco: "img/placeholders/brinco.svg",
    pulseira: "img/placeholders/pulseira.svg",
    pingente: "img/placeholders/pingente.svg",
  };
  var PLACEHOLDER_PADRAO = "img/placeholders/anel.svg";
  var CHAVE_FAVORITOS = "hj-favoritos";

  var $ = function (sel) { return document.querySelector(sel); };
  var $$ = function (sel, raiz) { return Array.prototype.slice.call((raiz || document).querySelectorAll(sel)); };

  var estado = { categoria: "todas", noivos: false, novidades: false, favoritos: false, busca: "", ordem: "relevancia" };

  /* ---------- favoritos ---------- */
  var favoritos = {};
  try { (JSON.parse(localStorage.getItem(CHAVE_FAVORITOS)) || []).forEach(function (id) { favoritos[id] = true; }); } catch (e) { /* sem localStorage */ }
  function salvarFavoritos() {
    try { localStorage.setItem(CHAVE_FAVORITOS, JSON.stringify(Object.keys(favoritos))); } catch (e) { /* ignora */ }
    var n = Object.keys(favoritos).length;
    var badge = $("#qtd-favoritos");
    badge.textContent = n;
    badge.hidden = n === 0;
  }
  function alternarFavorito(id) {
    if (favoritos[id]) delete favoritos[id]; else favoritos[id] = true;
    salvarFavoritos();
    $$('.card__fav[data-id="' + id + '"]').forEach(function (b) { marcarFav(b, id); });
    if (lb.prod && lb.prod.id === id) marcarFavLightbox();
    if (estado.favoritos) renderizar();
  }
  function marcarFav(btn, id) {
    var on = !!favoritos[id];
    btn.setAttribute("aria-pressed", String(on));
    btn.setAttribute("aria-label", (on ? "Remover dos favoritos: " : "Adicionar aos favoritos: ") + btn.dataset.nome);
  }

  /* ---------- utilidades ---------- */
  function normalizar(txt) {
    return String(txt || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  }
  function formatarPreco(p) {
    if (typeof p !== "number") return "Sob consulta";
    return p.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  }
  function ehNovidade(p) { return (p.selos || []).indexOf("Novidade") !== -1; }
  function fotosDe(prod) {
    if (prod.fotos && prod.fotos.length) {
      return prod.fotos.map(function (src) { return { src: src, ilustrativa: false }; });
    }
    var ph = PLACEHOLDER[prod.categoria] || PLACEHOLDER_PADRAO;
    var lista = [];
    for (var i = 0; i < QTD_ILUSTRATIVAS; i++) lista.push({ src: ph, ilustrativa: true });
    return lista;
  }
  var ICONE_WA = '<svg class="ico-wa" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.2c0-.1-.2-.2-.4-.3z"/></svg>';
  function linkContato(prod) {
    var msg = "Olá! Vi no catálogo da " + (CONFIG.loja || "loja") + " e gostaria de fazer um pedido: " +
      prod.nome + " (" + prod.id + "). Pode me informar a disponibilidade?";
    if (CONFIG.whatsapp) return "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(msg);
    return "https://ig.me/m/" + (CONFIG.instagram || "hernanijoias");
  }
  // Se uma foto não existir (caminho errado), mostra a ilustração da categoria
  function comFallback(img, prod) {
    img.onerror = function () { img.onerror = null; img.src = PLACEHOLDER[prod.categoria] || PLACEHOLDER_PADRAO; };
  }
  // Miniatura leve (WebP, 640 px) criada por ferramentas/gerar-miniaturas.py.
  // Se ela ainda não existir, usa a foto original e, por fim, a ilustração.
  function miniatura(src) {
    return /^img\/produtos\/.+\.(jpe?g|png)$/i.test(src) ? src.replace(/\.(jpe?g|png)$/i, ".card.webp") : src;
  }
  function comMiniatura(img, src, prod) {
    var mini = miniatura(src);
    if (mini === src) { comFallback(img, prod); img.src = src; return; }
    img.onerror = function () { comFallback(img, prod); img.src = src; };
    img.src = mini;
  }
  function irParaCatalogo() {
    $("#catalogo").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  /* ---------- menu de categorias (topo) ---------- */
  var categoriasUsadas = Object.keys(CATEGORIAS).filter(function (k) {
    return PRODUTOS.some(function (p) { return p.categoria === k; });
  });

  function montarMenu() {
    var ul = $("#menu-categorias");
    var itens = [{ id: "todas", nome: "Todas as peças" }]
      .concat(categoriasUsadas.map(function (k) { return { id: k, nome: CATEGORIAS[k] }; }));
    itens.forEach(function (it) {
      var li = document.createElement("li");
      var b = document.createElement("button");
      b.type = "button";
      b.className = "nav__link" + (it.destaque ? " nav__link--destaque" : "");
      b.textContent = it.nome;
      b.dataset.menu = it.id;
      b.addEventListener("click", function () {
        if (it.id === "noivos") aplicar({ categoria: "todas", noivos: true, novidades: false, favoritos: false });
        else aplicar({ categoria: it.id, noivos: false, novidades: false, favoritos: false });
        irParaCatalogo();
      });
      li.appendChild(b);
      ul.appendChild(li);
    });
  }

  /* ---------- filtros laterais ---------- */
  function montarFiltros() {
    var box = $("#filtro-categorias");
    var opcoes = [["todas", "Todas"]].concat(categoriasUsadas.map(function (k) { return [k, CATEGORIAS[k]]; }));
    opcoes.forEach(function (o) {
      var qtd = o[0] === "todas" ? PRODUTOS.length : PRODUTOS.filter(function (p) { return p.categoria === o[0]; }).length;
      var label = document.createElement("label");
      label.className = "check";
      label.innerHTML = '<input type="radio" name="categoria"><span></span><small></small>';
      var input = label.querySelector("input");
      input.value = o[0];
      label.querySelector("span").textContent = o[1];
      label.querySelector("small").textContent = qtd;
      input.addEventListener("change", function () { aplicar({ categoria: o[0] }); });
      box.appendChild(label);
    });
    $("#filtro-noivos").addEventListener("change", function (e) { aplicar({ noivos: e.target.checked }); });
    $("#filtro-novidades").addEventListener("change", function (e) { aplicar({ novidades: e.target.checked }); });
    $("#filtro-favoritos").addEventListener("change", function (e) { aplicar({ favoritos: e.target.checked }); });
    $("#limpar-filtros").addEventListener("click", limpar);
    $("#limpar-vazio").addEventListener("click", limpar);
    // Enquanto nenhuma peça tiver preço, as opções de preço não fazem sentido
    if (!PRODUTOS.some(function (p) { return typeof p.preco === "number"; })) {
      $$('#ordenar option[value="menor"], #ordenar option[value="maior"]').forEach(function (o) { o.remove(); });
    }
    $("#ordenar").addEventListener("change", function (e) { aplicar({ ordem: e.target.value }); });

    // gaveta de filtros no celular
    var painel = $("#filtros"), fundo = $("#filtros-fundo");
    function abrirGaveta() { painel.classList.add("is-open"); fundo.hidden = false; document.body.classList.add("no-scroll"); $("#fechar-filtros").focus(); }
    function fecharGaveta() { painel.classList.remove("is-open"); fundo.hidden = true; document.body.classList.remove("no-scroll"); }
    $("#abrir-filtros").addEventListener("click", abrirGaveta);
    $("#fechar-filtros").addEventListener("click", fecharGaveta);
    $("#aplicar-filtros").addEventListener("click", fecharGaveta);
    fundo.addEventListener("click", fecharGaveta);
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && painel.classList.contains("is-open")) fecharGaveta(); });
  }

  function limpar() {
    $("#busca").value = "";
    aplicar({ categoria: "todas", noivos: false, novidades: false, favoritos: false, busca: "" });
  }

  function aplicar(mudancas) {
    Object.keys(mudancas).forEach(function (k) { estado[k] = mudancas[k]; });
    sincronizarControles();
    renderizar();
  }

  function sincronizarControles() {
    $$('input[name="categoria"]').forEach(function (i) { i.checked = i.value === estado.categoria; });
    $("#filtro-noivos").checked = estado.noivos;
    $("#filtro-novidades").checked = estado.novidades;
    $("#filtro-favoritos").checked = estado.favoritos;
    $("#ordenar").value = estado.ordem;
    $("#ver-favoritos").setAttribute("aria-pressed", String(estado.favoritos));
    var ativo = estado.favoritos ? "" : estado.noivos && estado.categoria === "todas" ? "noivos" : estado.noivos ? "" : estado.categoria;
    $$(".nav__link").forEach(function (b) { b.setAttribute("aria-current", String(b.dataset.menu === ativo)); });
  }

  function tituloAtual() {
    if (estado.favoritos) return "Meus favoritos";
    var cat = estado.categoria !== "todas" ? CATEGORIAS[estado.categoria] : "";
    if (estado.noivos) return cat ? cat + " · Noivos" : "Coleção Noivos";
    if (estado.novidades) return cat ? cat + " · Novidades" : "Novidades";
    return cat || "Todas as peças";
  }

  /* ---------- grade ---------- */
  function filtrarEOrdenar() {
    var termo = normalizar(estado.busca);
    var lista = PRODUTOS.map(function (p, i) { return { p: p, i: i }; }).filter(function (x) {
      var p = x.p;
      if (estado.categoria !== "todas" && p.categoria !== estado.categoria) return false;
      if (estado.noivos && !p.noivos) return false;
      if (estado.novidades && !ehNovidade(p)) return false;
      if (estado.favoritos && !favoritos[p.id]) return false;
      if (termo && normalizar(p.nome + " " + p.material + " " + (CATEGORIAS[p.categoria] || "") + " " + (p.descricao || "")).indexOf(termo) === -1) return false;
      return true;
    });
    var semPreco = function (v) { return typeof v === "number" ? v : null; };
    lista.sort(function (a, b) {
      switch (estado.ordem) {
        case "novidades": return (ehNovidade(b.p) - ehNovidade(a.p)) || (b.i - a.i);
        case "nome": return a.p.nome.localeCompare(b.p.nome, "pt-BR");
        case "menor":
        case "maior":
          var pa = semPreco(a.p.preco), pb = semPreco(b.p.preco);
          if (pa === null && pb === null) return a.i - b.i;
          if (pa === null) return 1;   // "Sob consulta" vai para o fim
          if (pb === null) return -1;
          return estado.ordem === "menor" ? pa - pb : pb - pa;
        default: return a.i - b.i;
      }
    });
    return lista.map(function (x) { return x.p; });
  }

  function criarCard(p, i) {
    var fotos = fotosDe(p);
    var li = document.createElement("li");
    var card = document.createElement("article");
    card.className = "card";
    card.style.animationDelay = Math.min(i * 40, 400) + "ms";

    var abrirBtn = document.createElement("button");
    abrirBtn.type = "button";
    abrirBtn.className = "card__open";
    abrirBtn.setAttribute("aria-label", "Ver fotos de " + p.nome);

    var media = document.createElement("div");
    media.className = "card__media";
    var img = document.createElement("img");
    img.loading = "lazy"; img.decoding = "async";
    img.alt = fotos[0].ilustrativa ? "Imagem ilustrativa de " + p.nome : p.nome;
    img.width = 640; img.height = 800;
    comMiniatura(img, fotos[0].src, p);
    media.appendChild(img);
    // segunda foto aparece ao passar o mouse (só quando há fotos reais)
    if (!fotos[0].ilustrativa && fotos[1]) {
      var img2 = document.createElement("img");
      img2.className = "card__img2"; img2.loading = "lazy"; img2.decoding = "async"; img2.alt = "";
      img2.width = 640; img2.height = 800;
      comMiniatura(img2, fotos[1].src, p);
      media.appendChild(img2);
    }
    if (p.selos && p.selos.length) {
      var tag = document.createElement("span");
      tag.className = "card__tag";
      tag.textContent = p.selos[0];
      media.appendChild(tag);
    }
    var qtd = document.createElement("span");
    qtd.className = "card__photos";
    qtd.textContent = "Ver " + fotos.length + (fotos.length === 1 ? " foto" : " fotos");
    media.appendChild(qtd);

    var body = document.createElement("div");
    body.className = "card__body";
    [["card__name", p.nome], ["card__mat", p.material + " · Sob medida"], ["card__price", formatarPreco(p.preco)]].forEach(function (par) {
      var el = document.createElement("span");
      el.className = par[0];
      el.textContent = par[1];
      body.appendChild(el);
    });

    abrirBtn.appendChild(media);
    abrirBtn.appendChild(body);
    abrirBtn.addEventListener("click", function () { abrir(p, 0, abrirBtn); });

    var fav = document.createElement("button");
    fav.type = "button";
    fav.className = "card__fav";
    fav.dataset.id = p.id;
    fav.dataset.nome = p.nome;
    fav.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-9-8.6C1.6 8.3 3.5 5 6.7 5c2 0 3.3 1.1 4.3 2.5C12 6.1 13.3 5 15.3 5c3.2 0 5.1 3.3 3.7 6.4-2 4.2-7 8.6-7 8.6z"/></svg>';
    marcarFav(fav, p.id);
    fav.addEventListener("click", function () { alternarFavorito(p.id); });

    // Botão de pedido: abre o WhatsApp da loja com o nome do modelo
    var pedido = document.createElement("a");
    pedido.className = "btn btn--wa btn--sm btn--block card__pedido";
    pedido.href = linkContato(p);
    pedido.target = "_blank"; pedido.rel = "noopener";
    pedido.setAttribute("aria-label", "Fazer pedido de " + p.nome + " pelo WhatsApp");
    pedido.innerHTML = ICONE_WA + "<span>Fazer pedido</span>";

    card.appendChild(abrirBtn);
    card.appendChild(pedido);
    card.appendChild(fav);
    li.appendChild(card);
    return li;
  }

  function renderizar() {
    var lista = filtrarEOrdenar();
    var grade = $("#grade");
    grade.innerHTML = "";
    lista.forEach(function (p, i) { grade.appendChild(criarCard(p, i)); });
    var titulo = tituloAtual();
    $("#titulo-lista").textContent = titulo;
    $("#trilha-atual").textContent = titulo;
    $("#vazio").hidden = lista.length > 0;
    $("#contagem").textContent = lista.length + (lista.length === 1 ? " produto" : " produtos");
  }

  /* ---------- galeria ---------- */
  var lb = {
    el: $("#lightbox"), img: $("#lb-img"), thumbs: $("#lb-thumbs"),
    prev: $("#lb-prev"), next: $("#lb-next"), counter: $("#lb-counter"), badge: $("#lb-badge"),
    prod: null, fotos: [], idx: 0, origem: null,
  };

  function marcarFavLightbox() {
    var on = !!favoritos[lb.prod.id];
    var b = $("#lb-favorito");
    b.setAttribute("aria-pressed", String(on));
    b.textContent = on ? "Nos seus favoritos ♥" : "Adicionar aos favoritos";
  }

  function abrir(prod, idx, origem) {
    lb.prod = prod;
    lb.fotos = fotosDe(prod);
    lb.origem = origem || null;

    $("#lb-cat").textContent = (CATEGORIAS[prod.categoria] || prod.categoria) + (prod.noivos ? " · Noivos" : "");
    $("#lb-nome").textContent = prod.nome;
    $("#lb-material").textContent = prod.material + (prod.peso ? " · " + prod.peso : "");
    $("#lb-preco").textContent = formatarPreco(prod.preco);
    $("#lb-desc").textContent = prod.descricao || "";
    $("#lb-contato").href = linkContato(prod);
    $("#lb-contato").innerHTML = CONFIG.whatsapp ? ICONE_WA + "<span>Fazer pedido no WhatsApp</span>" : "Tenho interesse · Instagram";
    marcarFavLightbox();

    lb.thumbs.innerHTML = "";
    lb.fotos.forEach(function (f, i) {
      var t = document.createElement("button");
      t.type = "button";
      t.className = "thumb";
      t.setAttribute("aria-label", "Foto " + (i + 1) + " de " + lb.fotos.length);
      var ti = document.createElement("img");
      ti.alt = "";
      comMiniatura(ti, f.src, prod);
      t.appendChild(ti);
      t.addEventListener("click", function () { mostrar(i); });
      lb.thumbs.appendChild(t);
    });
    var varias = lb.fotos.length > 1;
    lb.prev.hidden = lb.next.hidden = !varias;
    lb.thumbs.hidden = !varias;

    lb.el.hidden = false;
    document.body.classList.add("no-scroll");
    mostrar(idx || 0);
    $(".lightbox__close").focus();
    if (location.hash !== "#modelo=" + prod.id) history.replaceState(null, "", "#modelo=" + prod.id);
  }

  function mostrar(i) {
    var n = lb.fotos.length;
    lb.idx = (i + n) % n;
    var f = lb.fotos[lb.idx];
    lb.img.classList.add("is-loading");
    lb.img.onload = function () { lb.img.classList.remove("is-loading"); };
    comFallback(lb.img, lb.prod);
    lb.img.src = f.src;
    lb.img.alt = (f.ilustrativa ? "Imagem ilustrativa de " : "") + lb.prod.nome + ", foto " + (lb.idx + 1) + " de " + n;
    lb.badge.hidden = !f.ilustrativa;
    lb.counter.textContent = (lb.idx + 1) + " / " + n;
    $$(".thumb", lb.thumbs).forEach(function (t, j) {
      t.setAttribute("aria-current", String(j === lb.idx));
      if (j === lb.idx && t.scrollIntoView) t.scrollIntoView({ block: "nearest", inline: "center" });
    });
  }

  function fechar() {
    if (lb.el.hidden) return;
    lb.el.hidden = true;
    document.body.classList.remove("no-scroll");
    history.replaceState(null, "", location.pathname + location.search);
    if (lb.origem) lb.origem.focus();
  }

  lb.prev.addEventListener("click", function () { mostrar(lb.idx - 1); });
  lb.next.addEventListener("click", function () { mostrar(lb.idx + 1); });
  $$("[data-fechar]", lb.el).forEach(function (b) { b.addEventListener("click", fechar); });
  $("#lb-favorito").addEventListener("click", function () { alternarFavorito(lb.prod.id); });

  document.addEventListener("keydown", function (e) {
    if (lb.el.hidden) return;
    if (e.key === "Escape") fechar();
    else if (e.key === "ArrowLeft") mostrar(lb.idx - 1);
    else if (e.key === "ArrowRight") mostrar(lb.idx + 1);
    else if (e.key === "Tab") {
      // mantém o foco dentro da galeria
      var vis = $$("button:not([hidden]), a[href]", lb.el).filter(function (x) { return x.offsetParent !== null; });
      if (!vis.length) return;
      var prim = vis[0], ult = vis[vis.length - 1];
      if (e.shiftKey && document.activeElement === prim) { e.preventDefault(); ult.focus(); }
      else if (!e.shiftKey && document.activeElement === ult) { e.preventDefault(); prim.focus(); }
    }
  });

  // deslizar (swipe) no celular
  var toqueX = null, toqueY = null;
  var stage = $("#lb-stage");
  stage.addEventListener("touchstart", function (e) { toqueX = e.touches[0].clientX; toqueY = e.touches[0].clientY; }, { passive: true });
  stage.addEventListener("touchend", function (e) {
    if (toqueX === null) return;
    var dx = e.changedTouches[0].clientX - toqueX;
    var dy = e.changedTouches[0].clientY - toqueY;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) mostrar(lb.idx + (dx < 0 ? 1 : -1));
    toqueX = toqueY = null;
  });

  /* ---------- busca (lupa do topo) ---------- */
  var botaoBusca = $("#abrir-busca"), barraBusca = $("#barra-busca");
  botaoBusca.addEventListener("click", function () {
    var abrirBusca = barraBusca.hidden;
    barraBusca.hidden = !abrirBusca;
    botaoBusca.setAttribute("aria-expanded", String(abrirBusca));
    if (abrirBusca) $("#busca").focus();
  });
  var timer;
  $("#busca").addEventListener("input", function (e) {
    clearTimeout(timer);
    // a busca procura em todo o catálogo, sem os filtros anteriores
    timer = setTimeout(function () {
      var m = { busca: e.target.value };
      if (e.target.value) { m.categoria = "todas"; m.noivos = false; m.novidades = false; m.favoritos = false; }
      aplicar(m);
    }, 150);
  });
  $("#busca").addEventListener("keydown", function (e) { if (e.key === "Enter") irParaCatalogo(); });

  /* ---------- favoritos no topo ---------- */
  $("#ver-favoritos").addEventListener("click", function () {
    aplicar({ favoritos: !estado.favoritos });
    irParaCatalogo();
  });

  /* ---------- banner e atalhos de noivos ---------- */
  $$("[data-colecao='noivos']").forEach(function (b) {
    b.addEventListener("click", function () {
      aplicar({ categoria: "todas", noivos: true, novidades: false, favoritos: false });
      irParaCatalogo();
    });
  });
  $$(".tile[data-categoria]").forEach(function (t) {
    t.addEventListener("click", function () {
      aplicar({ categoria: t.dataset.categoria, noivos: t.hasAttribute("data-noivos"), novidades: false, favoritos: false });
      irParaCatalogo();
    });
  });
  if (CONFIG.bannerNoivos) {
    var arte = $("#banner-arte");
    arte.classList.add("banner__art--foto");
    var bimg = arte.querySelector("img");
    bimg.onerror = function () { bimg.onerror = null; bimg.src = "img/banner/aliancas.svg"; arte.classList.remove("banner__art--foto"); };
    bimg.src = CONFIG.bannerNoivos;
    bimg.alt = "Mão com aliança e anel solitário em ouro";
  }

  /* ---------- link direto para um modelo ---------- */
  function abrirPeloHash() {
    var m = location.hash.match(/^#modelo=(.+)$/);
    if (!m) return;
    var id = decodeURIComponent(m[1]);
    var p = PRODUTOS.filter(function (x) { return x.id === id; })[0];
    if (p) abrir(p, 0);
  }

  montarMenu();
  montarFiltros();
  salvarFavoritos();
  sincronizarControles();
  renderizar();
  abrirPeloHash();
})();
