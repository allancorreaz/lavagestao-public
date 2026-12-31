/*
 * LavaGestão — banner de privacidade ("Sua privacidade, suas escolhas")
 *
 * Nesta versão do site NÃO há nenhuma ferramenta de medição/analytics:
 * nada é carregado antes, durante ou depois da escolha. O banner existe
 * para registrar a preferência da pessoa de forma transparente; a opção
 * "Estatística" fica apenas guardada caso um dia uma medição seja adotada,
 * e mesmo assim ela só passaria a valer após nova informação nesta página.
 *
 * A escolha é salva em localStorage com data e versão do texto.
 * O link/botão "Preferências de cookies" (rodapé) reabre o banner.
 */
(function () {
  "use strict";

  var CHAVE = "lavagestao-consentimento-cookies";
  var VERSAO = "1.0";

  function lerEscolha() {
    try {
      var bruto = window.localStorage.getItem(CHAVE);
      if (!bruto) return null;
      var dados = JSON.parse(bruto);
      if (!dados || dados.versao !== VERSAO) return null;
      return dados;
    } catch (e) {
      return null;
    }
  }

  function salvarEscolha(estatistica) {
    var dados = {
      essenciais: true,
      estatistica: !!estatistica,
      versao: VERSAO,
      data: new Date().toISOString()
    };
    try {
      window.localStorage.setItem(CHAVE, JSON.stringify(dados));
    } catch (e) {
      /* Navegador sem localStorage disponível: a escolha vale só nesta visita. */
    }
    return dados;
  }

  function criarBanner() {
    var banner = document.createElement("section");
    banner.className = "cookies-banner";
    banner.id = "cookies-banner";
    banner.setAttribute("role", "dialog");
    banner.setAttribute("aria-modal", "false");
    banner.setAttribute("aria-labelledby", "cookies-titulo");
    banner.setAttribute("aria-describedby", "cookies-descricao");
    banner.hidden = true;

    banner.innerHTML =
      '<h2 id="cookies-titulo">Sua privacidade, suas escolhas</h2>' +
      '<p id="cookies-descricao">Usamos apenas o armazenamento essencial do seu ' +
      "navegador para o site e o sistema funcionarem (por exemplo, guardar os " +
      "dados que você cadastra e lembrar esta escolha). Não usamos cookies de " +
      "publicidade nem de rastreamento, e nesta versão nenhuma ferramenta de " +
      'medição de audiência é carregada. Saiba mais na <a href="cookies.html">' +
      "política de cookies</a>.</p>" +
      '<div class="cookies-acoes">' +
      '<button type="button" class="btn btn-secundario" data-cookies-acao="aceitar">Aceitar</button>' +
      '<button type="button" class="btn btn-secundario" data-cookies-acao="recusar">Recusar</button>' +
      '<button type="button" class="btn btn-secundario" data-cookies-acao="personalizar" ' +
      'aria-expanded="false" aria-controls="cookies-personalizar">Personalizar</button>' +
      "</div>" +
      '<div class="cookies-personalizar" id="cookies-personalizar" hidden>' +
      '<div class="cookie-categoria">' +
      "<div><h3>Essenciais</h3>" +
      "<p>Necessários para o site e o sistema funcionarem: guardar seus dados " +
      "no navegador e lembrar suas preferências. Sem eles, o LavaGestão não " +
      "consegue salvar o que você cadastra.</p></div>" +
      '<span class="cookie-sempre">Sempre ativos</span>' +
      "</div>" +
      '<div class="cookie-categoria">' +
      "<div><h3>Estatística</h3>" +
      "<p>Serviria para medir visitas de forma agregada. <strong>Nesta versão " +
      "nenhuma medição é carregada</strong>, aceite você ou não: esta opção só " +
      "registra a sua preferência para o futuro.</p></div>" +
      '<label class="interruptor">' +
      '<input type="checkbox" id="cookies-estatistica" ' +
      'aria-label="Permitir cookies de estatística (nenhuma medição é carregada nesta versão)">' +
      '<span class="trilho" aria-hidden="true"></span>' +
      "</label>" +
      "</div>" +
      '<button type="button" class="btn btn-primario cookies-salvar" ' +
      'data-cookies-acao="salvar">Salvar minhas escolhas</button>' +
      "</div>";

    document.body.appendChild(banner);
    return banner;
  }

  function iniciar() {
    var banner = criarBanner();
    var painel = banner.querySelector("#cookies-personalizar");
    var botaoPersonalizar = banner.querySelector('[data-cookies-acao="personalizar"]');
    var interruptorEstatistica = banner.querySelector("#cookies-estatistica");
    var ultimoFoco = null;

    function abrir(moverFoco) {
      var escolha = lerEscolha();
      interruptorEstatistica.checked = !!(escolha && escolha.estatistica);
      painel.hidden = true;
      botaoPersonalizar.setAttribute("aria-expanded", "false");
      ultimoFoco = document.activeElement;
      banner.hidden = false;
      /* Na abertura automática não roubamos o foco de quem está lendo a página;
         só ao reabrir por "Preferências de cookies" o foco vai para o banner. */
      if (moverFoco) {
        var primeiro = banner.querySelector('[data-cookies-acao="aceitar"]');
        if (primeiro) primeiro.focus();
      }
    }

    function fechar() {
      banner.hidden = true;
      if (ultimoFoco && typeof ultimoFoco.focus === "function") {
        ultimoFoco.focus();
      }
    }

    banner.addEventListener("click", function (evento) {
      var botao = evento.target.closest("[data-cookies-acao]");
      if (!botao) return;
      var acao = botao.getAttribute("data-cookies-acao");

      if (acao === "aceitar") {
        salvarEscolha(true);
        fechar();
      } else if (acao === "recusar") {
        salvarEscolha(false);
        fechar();
      } else if (acao === "personalizar") {
        var abrirPainel = painel.hidden;
        painel.hidden = !abrirPainel;
        botaoPersonalizar.setAttribute("aria-expanded", String(abrirPainel));
        if (abrirPainel) interruptorEstatistica.focus();
      } else if (acao === "salvar") {
        salvarEscolha(interruptorEstatistica.checked);
        fechar();
      }
    });

    /* "Preferências de cookies" no rodapé (ou qualquer elemento com o atributo) reabre o banner. */
    document.addEventListener("click", function (evento) {
      var gatilho = evento.target.closest("[data-abrir-preferencias-cookies]");
      if (!gatilho) return;
      evento.preventDefault();
      abrir(true);
    });

    /* Sem escolha registrada nesta versão do texto: mostra o banner. */
    if (!lerEscolha()) {
      abrir();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciar);
  } else {
    iniciar();
  }
})();
