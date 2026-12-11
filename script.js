/* Promozê v3 — busca e filtros só no cliente.
   Sem innerHTML, sem dados externos, sem envio de dados.
   O texto digitado nunca vira código: só comparamos texto e
   escondemos/mostramos os cards que já estão no HTML. */
(function () {
  "use strict";
  var busca = document.getElementById("busca");
  var botoes = Array.prototype.slice.call(document.querySelectorAll(".chip"));
  var semResultado = document.getElementById("sem-resultado");
  var categoriaAtiva = "todas";

  function cards() {
    return Array.prototype.slice.call(document.querySelectorAll("#grade .card"));
  }

  function normalizar(s) {
    return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }

  function filtrar() {
    var termo = normalizar(busca.value.trim());
    var visiveis = 0;
    cards().forEach(function (card) {
      var categoriaOk = categoriaAtiva === "todas" || card.getAttribute("data-categoria") === categoriaAtiva;
      var texto = normalizar((card.getAttribute("data-nome") || "") + " " + card.textContent);
      var mostrar = categoriaOk && (!termo || texto.indexOf(termo) !== -1);
      card.hidden = !mostrar;
      if (mostrar) visiveis++;
    });
    semResultado.hidden = visiveis !== 0;
  }

  busca.addEventListener("input", filtrar);

  botoes.forEach(function (botao) {
    botao.addEventListener("click", function () {
      botoes.forEach(function (b) { b.setAttribute("aria-pressed", "false"); });
      botao.setAttribute("aria-pressed", "true");
      categoriaAtiva = botao.getAttribute("data-categoria");
      filtrar();
    });
  });
})();
