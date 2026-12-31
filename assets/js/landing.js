/*
 * LavaGestão — interações da landing:
 * 1) Questionário "Descubra se o sistema serve para você" (recomendação de plano)
 * 2) Formulário de contato honesto: abre o e-mail/WhatsApp da pessoa com a
 *    mensagem pronta; nada é enviado por este site.
 */
(function () {
  "use strict";

  var WHATSAPP = "5521974867618";
  var EMAIL = "dev@contatoallancorrea.com.br";

  /* ---------------- Questionário ---------------- */
  var form = document.getElementById("questionario");
  if (form) {
    var erro = document.getElementById("questionario-erro");
    var resultado = document.getElementById("questionario-resultado");

    var COBERTURA = {
      "Funcionários e comissões": ["Profissional", "Empresarial"],
      "Vendas a prazo / fiado": ["Essencial", "Profissional", "Empresarial"],
      "Estoque de produtos": ["Profissional", "Empresarial"],
      "Contas a pagar e fornecedores": ["Profissional", "Empresarial"],
      "Agenda de horários": ["Essencial", "Profissional", "Empresarial"],
      "Relatórios e resultado (DRE)": ["Empresarial"],
      "Emitir nota fiscal": []
    };

    /* Recursos novos ainda em homologação: existem no sistema, mas o plano
       em que entram ainda será confirmado pelo Allan — não prometemos plano. */
    var EM_HOMOLOGACAO = [
      "Fila em TV e link do cliente com QR code",
      "Metas e tempo por lavagem",
      "Foto antes/depois do veículo"
    ];

    form.addEventListener("submit", function (evento) {
      evento.preventDefault();
      var tipo = form.querySelector('input[name="tipo"]:checked');
      var carros = form.querySelector('input[name="carros"]:checked');
      var necessidades = Array.prototype.map.call(
        form.querySelectorAll('input[name="necessidades"]:checked'),
        function (input) { return input.value; }
      );

      if (!tipo || !carros) {
        erro.hidden = false;
        resultado.hidden = true;
        erro.scrollIntoView({ behavior: "smooth", block: "center" });
        return;
      }
      erro.hidden = true;

      var pontos = 0;
      if (tipo.value.indexOf("equipe") !== -1) pontos += 1;
      if (tipo.value.indexOf("Mais de um") !== -1) pontos += 3;
      if (carros.value.indexOf("11 a 30") !== -1) pontos += 1;
      if (carros.value.indexOf("Mais de 30") !== -1) pontos += 2;
      necessidades.forEach(function (item) {
        if (item === "Relatórios e resultado (DRE)") pontos += 3;
        else if (item === "Funcionários e comissões" ||
                 item === "Estoque de produtos" ||
                 item === "Contas a pagar e fornecedores") pontos += 1;
      });

      var plano = pontos >= 4 ? "Empresarial" : pontos >= 1 ? "Profissional" : "Essencial";

      var emHomologacao = necessidades.filter(function (item) {
        return EM_HOMOLOGACAO.indexOf(item) !== -1;
      });
      var cobertos = necessidades.filter(function (item) {
        return EM_HOMOLOGACAO.indexOf(item) === -1 &&
          COBERTURA[item] && COBERTURA[item].indexOf(plano) !== -1;
      });
      var naoCobertos = necessidades.filter(function (item) {
        return EM_HOMOLOGACAO.indexOf(item) === -1 &&
          (!COBERTURA[item] || COBERTURA[item].indexOf(plano) === -1);
      });

      function lista(itens) {
        return "<ul>" + itens.map(function (item) {
          return "<li>" + item + "</li>";
        }).join("") + "</ul>";
      }

      var html = "<h3>Plano recomendado: " + plano + "</h3>" +
        "<p>Você marcou: <strong>" + tipo.value + "</strong>, <strong>" +
        carros.value.toLowerCase() + "</strong>" +
        (necessidades.length ? " e precisa de: " + necessidades.join(", ").toLowerCase() + "." : ".") +
        "</p>";

      if (cobertos.length) {
        html += "<p><strong>O plano " + plano + " cobre:</strong></p>" + lista(cobertos);
      }
      if (emHomologacao.length) {
        html += "<p><strong>Recursos novos, em homologação:</strong></p>" +
          lista(emHomologacao.map(function (item) {
            return item + " — já está sendo homologado no sistema; em qual plano entra, o Allan confirma com você.";
          }));
      }
      if (naoCobertos.length) {
        html += "<p><strong>Não cobre (sendo honesto):</strong></p>" + lista(naoCobertos.map(function (item) {
          return item === "Emitir nota fiscal"
            ? "Emitir nota fiscal — o LavaGestão não emite nota fiscal nesta versão, em nenhum plano."
            : item + " — disponível em plano superior; fale com o Allan para avaliar.";
        }));
      }
      html += "<p>O preço é sob consulta: o Allan informa o valor total antes de " +
        "qualquer contratação. Envie este resumo e receba a proposta:</p>";

      var resumo = "Olá! Fiz o questionário do LavaGestão.\n" +
        "Perfil: " + tipo.value + "\n" +
        "Volume: " + carros.value + "\n" +
        "Necessidades: " + (necessidades.length ? necessidades.join(", ") : "operação básica") + "\n" +
        "Plano recomendado: " + plano + "\n" +
        "Quero saber o valor e como funciona a implantação.";

      html += '<div class="resultado-acoes">' +
        '<a class="btn btn-primario" target="_blank" rel="noopener noreferrer" href="https://wa.me/' +
        WHATSAPP + "?text=" + encodeURIComponent(resumo) + '">Enviar resumo no WhatsApp</a>' +
        '<a class="btn btn-secundario" href="mailto:' + EMAIL +
        "?subject=" + encodeURIComponent("LavaGestão — plano " + plano + " (questionário)") +
        "&body=" + encodeURIComponent(resumo) + '">Enviar resumo por e-mail</a>' +
        "</div>";

      resultado.innerHTML = html;
      resultado.hidden = false;
      resultado.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }

  /* ---------------- Formulário de contato ---------------- */
  var formContato = document.getElementById("form-contato");
  if (formContato) {
    var inicio = Date.now();
    var TEMPO_MINIMO_MS = 3000;
    var erroContato = document.getElementById("form-erro");
    var nota = document.getElementById("form-nota");
    var canalEscolhido = "email";

    formContato.querySelectorAll("[data-canal]").forEach(function (botao) {
      botao.addEventListener("click", function () {
        canalEscolhido = botao.getAttribute("data-canal");
      });
    });

    formContato.addEventListener("submit", function (evento) {
      evento.preventDefault();

      function falhar(mensagem) {
        erroContato.textContent = mensagem;
        erroContato.hidden = false;
        nota.hidden = true;
      }

      /* Honeypot: campo invisível que só robôs preenchem. */
      if (document.getElementById("contato-site").value.trim() !== "") {
        falhar("Não foi possível preparar a mensagem. Tente novamente.");
        return;
      }
      if (Date.now() - inicio < TEMPO_MINIMO_MS) {
        falhar("Aguarde alguns segundos e tente de novo — isso ajuda a barrar envios automáticos.");
        return;
      }

      var nome = document.getElementById("contato-nome").value.trim();
      var email = document.getElementById("contato-email").value.trim();
      var mensagem = document.getElementById("contato-mensagem").value.trim();
      var aceite = document.getElementById("contato-aceite").checked;

      if (!nome || !email || !mensagem) {
        falhar("Preencha nome, e-mail e mensagem para continuar.");
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        falhar("Confira o e-mail informado: ele parece incompleto.");
        return;
      }
      if (!aceite) {
        falhar("É preciso aceitar a política de privacidade para enviar o contato.");
        return;
      }

      erroContato.hidden = true;
      var agora = new Date();
      var registroAceite = agora.toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo" }) +
        " (horário de Brasília)";
      var texto = "Olá! Meu nome é " + nome + " (" + email + ").\n\n" +
        mensagem + "\n\n" +
        "— Enviado pelo formulário do site do LavaGestão.\n" +
        "Aceite da política de privacidade registrado em " + registroAceite + ".";

      if (canalEscolhido === "whatsapp") {
        window.open("https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(texto),
          "_blank", "noopener");
      } else {
        window.location.href = "mailto:" + EMAIL +
          "?subject=" + encodeURIComponent("LavaGestão — contato de " + nome) +
          "&body=" + encodeURIComponent(texto);
      }
      nota.hidden = false;
    });
  }
})();
