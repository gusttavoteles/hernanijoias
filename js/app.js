/* =============================================================
   HERNANI JOIAS · LÓGICA DO CATÁLOGO
   - Monta a grade a partir de data/produtos.js
   - Filtro por categoria + busca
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

  var $ = function (sel) { return document.querySelector(sel); };
  var estado = { categoria: "todas", busca: "" };

  /* ---------- utilidades ---------- */
  function normalizar(txt) {
    return String(txt || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  }
  function formatarPreco(p) {
    if (typeof p !== "number") return "Sob consulta";
    return p.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  }
  function fotosDe(prod) {
    if (prod.fotos && prod.fotos.length) {
      return prod.fotos.map(function (src) { return { src: src, ilustrativa: false }; });
    }
    var ph = PLACEHOLDER[prod.categoria] || PLACEHOLDER_PADRAO;
    var lista = [];
    for (var i = 0; i < QTD_ILUSTRATIVAS; i++) lista.push({ src: ph, ilustrativa: true });
    return lista;
  }
  function linkContato(prod) {
    var msg = "Olá! Vi no catálogo da " + (CONFIG.loja || "loja") + " e tenho interesse no modelo: " +
      prod.nome + " (" + prod.id + ").";
    if (CONFIG.whatsapp) {
      return "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(msg);
    }
    return "https://ig.me/m/" + (CONFIG.instagram || "hernanijoias");
  }
  // Se uma foto não existir (caminho errado), mostra a ilustração da categoria
  function comFallback(img, prod) {
    img.onerror = function () {
      img.onerror = null;
      img.src = PLACEHOLDER[prod.categoria] || PLACEHOLDER_PADRAO;
    };
  }

  /* ---------- filtros ---------- */
  function montarFiltros() {
    var usadas = {};
    PRODUTOS.forEach(function (p) { usadas[p.categoria] = true; });
    var opcoes = [["todas", "Todas"]];
    Object.keys(CATEGORIAS).forEach(function (k) { if (usadas[k]) opcoes.push([k, CATEGORIAS[k]]); });

    var box = $("#filtros");
    box.innerHTML = "";
    opcoes.forEach(function (o) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "chip";
      b.textContent = o[1];
      b.dataset.cat = o[0];
      b.setAttribute("aria-pressed", String(o[0] === estado.categoria));
      b.addEventListener("click", function () {
        estado.categoria = o[0];
        box.querySelectorAll(".chip").forEach(function (c) {
          c.setAttribute("aria-pressed", String(c.dataset.cat === estado.categoria));
        });
        renderizar();
      });
      box.appendChild(b);
    });
  }

  /* ---------- grade ---------- */
  function renderizar() {
    var termo = normalizar(estado.busca);
    var lista = PRODUTOS.filter(function (p) {
      var okCat = estado.categoria === "todas" || p.categoria === estado.categoria;
      var okBusca = !termo || normalizar(p.nome + " " + p.material + " " + (CATEGORIAS[p.categoria] || "")).indexOf(termo) !== -1;
      return okCat && okBusca;
    });

    var grade = $("#grade");
    grade.innerHTML = "";
    lista.forEach(function (p, i) {
      var fotos = fotosDe(p);
      var li = document.createElement("li");
      var card = document.createElement("button");
      card.type = "button";
      card.className = "card";
      card.style.animationDelay = Math.min(i * 40, 400) + "ms";
      card.setAttribute("aria-label", "Ver fotos de " + p.nome);

      var media = document.createElement("div");
      media.className = "card__media";
      var img = document.createElement("img");
      img.loading = "lazy";
      img.decoding = "async";
      img.alt = fotos[0].ilustrativa ? "Imagem ilustrativa de " + p.nome : p.nome;
      comFallback(img, p);
      img.src = fotos[0].src;
      media.appendChild(img);

      if (p.selos && p.selos.length) {
        var tag = document.createElement("span");
        tag.className = "card__tag";
        tag.textContent = p.selos[0];
        media.appendChild(tag);
      }
      var qtd = document.createElement("span");
      qtd.className = "card__photos";
      qtd.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="12" cy="12" r="3.5"/></svg>';
      qtd.appendChild(document.createTextNode(fotos.length + (fotos.length === 1 ? " foto" : " fotos")));
      media.appendChild(qtd);

      var body = document.createElement("div");
      body.className = "card__body";
      [["card__cat", CATEGORIAS[p.categoria] || p.categoria],
       ["card__name", p.nome],
       ["card__mat", p.material],
       ["card__price", formatarPreco(p.preco)]].forEach(function (par) {
        var el = document.createElement("span");
        el.className = par[0];
        el.textContent = par[1];
        body.appendChild(el);
      });

      card.appendChild(media);
      card.appendChild(body);
      card.addEventListener("click", function () { abrir(p, 0, card); });
      li.appendChild(card);
      grade.appendChild(li);
    });

    $("#vazio").hidden = lista.length > 0;
    $("#contagem").textContent = lista.length + (lista.length === 1 ? " modelo" : " modelos");
  }

  /* ---------- galeria ---------- */
  var lb = {
    el: $("#lightbox"), img: $("#lb-img"), thumbs: $("#lb-thumbs"),
    prev: $("#lb-prev"), next: $("#lb-next"), counter: $("#lb-counter"), badge: $("#lb-badge"),
    prod: null, fotos: [], idx: 0, origem: null,
  };

  function abrir(prod, idx, origem) {
    lb.prod = prod;
    lb.fotos = fotosDe(prod);
    lb.origem = origem || null;

    $("#lb-cat").textContent = CATEGORIAS[prod.categoria] || prod.categoria;
    $("#lb-nome").textContent = prod.nome;
    $("#lb-material").textContent = prod.material + (prod.peso ? " · " + prod.peso : "");
    $("#lb-preco").textContent = formatarPreco(prod.preco);
    $("#lb-desc").textContent = prod.descricao || "";
    $("#lb-contato").href = linkContato(prod);
    $("#lb-contato").textContent = CONFIG.whatsapp ? "Tenho interesse · WhatsApp" : "Tenho interesse · Instagram";

    lb.thumbs.innerHTML = "";
    lb.fotos.forEach(function (f, i) {
      var t = document.createElement("button");
      t.type = "button";
      t.className = "thumb";
      t.setAttribute("role", "tab");
      t.setAttribute("aria-label", "Foto " + (i + 1) + " de " + lb.fotos.length);
      var ti = document.createElement("img");
      ti.alt = "";
      comFallback(ti, prod);
      ti.src = f.src;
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
    lb.thumbs.querySelectorAll(".thumb").forEach(function (t, j) {
      t.setAttribute("aria-selected", String(j === lb.idx));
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
  lb.el.querySelectorAll("[data-fechar]").forEach(function (b) { b.addEventListener("click", fechar); });

  document.addEventListener("keydown", function (e) {
    if (lb.el.hidden) return;
    if (e.key === "Escape") fechar();
    else if (e.key === "ArrowLeft") mostrar(lb.idx - 1);
    else if (e.key === "ArrowRight") mostrar(lb.idx + 1);
    else if (e.key === "Tab") {
      // mantém o foco dentro da galeria
      var foc = lb.el.querySelectorAll("button:not([hidden]), a[href]");
      var vis = Array.prototype.filter.call(foc, function (x) { return x.offsetParent !== null; });
      if (!vis.length) return;
      var prim = vis[0], ult = vis[vis.length - 1];
      if (e.shiftKey && document.activeElement === prim) { e.preventDefault(); ult.focus(); }
      else if (!e.shiftKey && document.activeElement === ult) { e.preventDefault(); prim.focus(); }
    }
  });

  // deslizar (swipe) no celular
  var toqueX = null, toqueY = null;
  var stage = $("#lb-stage");
  stage.addEventListener("touchstart", function (e) {
    toqueX = e.touches[0].clientX; toqueY = e.touches[0].clientY;
  }, { passive: true });
  stage.addEventListener("touchend", function (e) {
    if (toqueX === null) return;
    var dx = e.changedTouches[0].clientX - toqueX;
    var dy = e.changedTouches[0].clientY - toqueY;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) mostrar(lb.idx + (dx < 0 ? 1 : -1));
    toqueX = toqueY = null;
  });

  /* ---------- busca ---------- */
  var timer;
  $("#busca").addEventListener("input", function (e) {
    clearTimeout(timer);
    timer = setTimeout(function () { estado.busca = e.target.value; renderizar(); }, 120);
  });

  /* ---------- contato no topo ---------- */
  var contatoTopo = document.querySelector("[data-contato]");
  if (contatoTopo && CONFIG.whatsapp) contatoTopo.href = "https://wa.me/" + CONFIG.whatsapp;

  /* ---------- link direto para um modelo ---------- */
  function abrirPeloHash() {
    var m = location.hash.match(/^#modelo=(.+)$/);
    if (!m) return;
    var id = decodeURIComponent(m[1]);
    var p = PRODUTOS.filter(function (x) { return x.id === id; })[0];
    if (p) abrir(p, 0);
  }

  montarFiltros();
  renderizar();
  abrirPeloHash();
})();
