(function () {
  "use strict";
  var D = window.APBM;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var pessoa = function (id) { return D.personagens.filter(function (p) { return p.id === id; })[0]; };
  var dois = function (n) { return (n < 10 ? "0" : "") + n; };
  var seta = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14m-6-6l6 6-6 6"/></svg>';
  var play = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>';

  function thumb(ep) {
    return '<div class="thumb ' + ep.cor + '"><span class="thumb-picto" style="background-image:url(\'assets/picto-' + ep.picto + '.svg\')"></span>' +
      '<span class="thumb-num">' + dois(ep.n) + '</span></div>';
  }

  /* ---------- Página inicial ---------- */
  var elAtos = $("[data-atos]");
  if (elAtos) {
    elAtos.innerHTML = [1, 2, 3].map(function (n) {
      return '<li class="ato revela"><span class="ato-num">Ato ' + n + '</span><h3>' + D.atos[n].nome + '</h3><p>' + D.atos[n].resumo + '</p></li>';
    }).join("");
  }

  var elEps = $("[data-episodios]");
  if (elEps) {
    elEps.innerHTML = D.episodios.map(function (ep) {
      var p = pessoa(ep.pessoa);
      return '<li data-atos="' + ep.atos.join(",") + '"><a class="ep" href="episodio.html#ep-' + ep.n + '">' +
        thumb(ep) +
        '<div class="ep-titulo"><h3>' + ep.titulo + '</h3><p>' + ep.resumo + '</p></div>' +
        '<div class="ep-meta"><strong>' + p.nome + '</strong>' + p.papel + '<br><span class="status">Em produção · ~60 min</span></div>' +
        '<span class="ep-seta" aria-hidden="true">' + seta + '</span></a></li>';
    }).join("");

    $$("[data-filtros] .filtro").forEach(function (b) {
      b.addEventListener("click", function () {
        $$("[data-filtros] .filtro").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
        var ato = b.getAttribute("data-ato");
        $$("li", elEps).forEach(function (li) {
          var ok = ato === "todos" || li.getAttribute("data-atos").split(",").indexOf(ato) > -1;
          li.hidden = !ok;
        });
      });
    });
  }

  var elPes = $("[data-personagens]");
  if (elPes) {
    elPes.innerHTML = D.personagens.map(function (p) {
      var ep = D.episodios.filter(function (e) { return e.pessoa === p.id; })[0];
      return '<article class="pessoa' + (p.protagonista ? " protagonista" : "") + '">' +
        '<div class="avatar" aria-hidden="true">' + p.iniciais + '</div>' +
        (p.protagonista ? '<span class="selo-prot">Protagonista</span>' : "") +
        '<h4>' + p.nome + '</h4><p class="papel">' + p.papel + '</p><p>' + p.bio + '</p>' +
        (ep ? '<a class="ep-ref" href="episodio.html#ep-' + ep.n + '">Videocast ' + dois(ep.n) + ' →</a>' : "") +
        '</article>';
    }).join("");
  }

  var elAcervo = $("[data-acervo]");
  if (elAcervo) {
    elAcervo.innerHTML = D.acervo.map(function (a) {
      return '<li class="revela' + (a.destaque ? " destaque" : "") + '"><span class="ano">' + a.ano + '</span>' +
        '<h3>' + a.obra + '</h3><span class="autor">' + a.autor + '</span><p>' + a.texto + '</p></li>';
    }).join("");
  }

  var elRef = $("[data-referencias]");
  if (elRef) {
    elRef.innerHTML = D.referencias.map(function (r, i) {
      return '<li class="revela"><span class="ref-num">' + dois(i + 1) + '</span><div><h3>' + r.nome + '</h3><span class="lugar">' + r.lugar + '</span></div><p>' + r.licao + '</p></li>';
    }).join("");
  }

  /* ---------- Página do episódio ---------- */
  var elEpPage = $("[data-episodio]");
  if (elEpPage) {
    var mh = /ep-(\d+)/.exec(location.hash);
    var n = parseInt(mh ? mh[1] : new URLSearchParams(location.search).get("ep"), 10) || 1;
    window.addEventListener("hashchange", function () { if (/ep-\d+/.test(location.hash)) { location.reload(); } });
    if (n < 1 || n > D.episodios.length) n = 1;
    var ep = D.episodios[n - 1];
    var p = pessoa(ep.pessoa);
    document.title = "Videocast " + dois(n) + " · " + ep.titulo + " · APBM";
    $("[data-ep-rotulo]").textContent = "Videocast " + dois(n) + " de 10 · " + ep.atos.map(function (a) { return D.atos[a].nome; }).join(" · ");
    $("[data-ep-titulo]").textContent = ep.titulo;
    $("[data-ep-resumo]").textContent = ep.resumo;
    $("[data-ep-pergunta]").textContent = "“" + ep.pergunta + "”";
    $("[data-ep-picto]").style.backgroundImage = "url('assets/picto-" + ep.picto + ".svg')";
    $("[data-ep-pessoa]").innerHTML =
      '<div class="pessoa-mini"><div class="avatar" aria-hidden="true">' + p.iniciais + '</div><div><strong>' + p.nome + '</strong><br>' + p.papel + '</div></div>' +
      '<p class="nota" style="margin:12px 0 0">' + p.bio + '</p>';
    var prev = D.episodios[n - 2], next = D.episodios[n];
    $("[data-ep-nav]").innerHTML =
      (prev ? '<a href="episodio.html#ep-' + prev.n + '"><small>← Episódio anterior</small><h3>' + dois(prev.n) + ' · ' + prev.titulo + '</h3></a>' : '<a href="index.html#videocasts"><small>← Todos os episódios</small><h3>Voltar à lista</h3></a>') +
      (next ? '<a class="prox" href="episodio.html#ep-' + next.n + '"><small>Próximo episódio →</small><h3>' + dois(next.n) + ' · ' + next.titulo + '</h3></a>' : '<a class="prox" href="index.html#documentario"><small>Assista também →</small><h3>O documentário</h3></a>');
    $("[data-ep-outros]").innerHTML = D.episodios.filter(function (e) { return e.n !== n; }).slice(0, 4).map(function (e) {
      return '<a class="mini-ep" href="episodio.html#ep-' + e.n + '">' + thumb(e) + '<span>' + e.titulo + '</span></a>';
    }).join("");
  }

  /* ---------- Interações ---------- */
  var menuBtn = $(".menu-btn"), nav = $("#nav");
  if (menuBtn) {
    menuBtn.addEventListener("click", function () {
      var aberto = nav.classList.toggle("aberto");
      menuBtn.setAttribute("aria-expanded", aberto ? "true" : "false");
    });
    $$("a", nav).forEach(function (a) { a.addEventListener("click", function () { nav.classList.remove("aberto"); menuBtn.setAttribute("aria-expanded", "false"); }); });
  }

  $$("[data-player]").forEach(function (pl) {
    var b = $(".player-btn", pl);
    b.addEventListener("click", function () {
      pl.classList.add("aberto");
      setTimeout(function () { pl.classList.remove("aberto"); }, 3200);
    });
  });

  $$("[data-form]").forEach(function (f) {
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!f.checkValidity()) { f.reportValidity(); return; }
      f.classList.add("enviado");
    });
  });

  $$('a[aria-disabled="true"]').forEach(function (a) {
    a.addEventListener("click", function (e) { e.preventDefault(); });
    a.title = "Disponível no lançamento";
  });

  // Destaque do menu conforme a seção visível
  var secoes = $$("main section[id]");
  var links = $$(".nav a[href^='#']");
  if ("IntersectionObserver" in window) {
    var ioNav = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) {
        if (en.isIntersecting) {
          links.forEach(function (l) { l.classList.toggle("ativo", l.getAttribute("href") === "#" + en.target.id && !l.classList.contains("btn")); });
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    secoes.forEach(function (s) { ioNav.observe(s); });

    var io = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("visivel"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    $$(".revela").forEach(function (el) { io.observe(el); });
  } else {
    $$(".revela").forEach(function (el) { el.classList.add("visivel"); });
  }
})();
