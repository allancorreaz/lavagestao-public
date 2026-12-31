/*
 * LavaGestão — assistente por regras (sem API de IA).
 * Base de conhecimento local em JavaScript: responde sobre módulos, planos,
 * preço sob consulta, implantação, suporte e como fazer as tarefas comuns.
 * Fora da base, diz que não sabe e oferece WhatsApp/e-mail do Allan.
 */
(function () {
  "use strict";

  var WHATSAPP = "https://wa.me/5521974867618";
  var EMAIL = "dev@contatoallancorrea.com.br";

  function normalizar(texto) {
    return texto.toLowerCase()
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ").trim();
  }

  var BASE = [
    {
      chaves: ["preco", "custa", "valor", "quanto", "mensalidade", "plano custa"],
      resposta: "Os planos Essencial, Profissional e Empresarial estão com preço sob consulta durante a homologação. O Allan informa o valor total antes de qualquer contratação, sem surpresa depois. Quer que eu te passe o WhatsApp? É o (21) 97486-7618 — ou escreva para " + EMAIL + "."
    },
    {
      chaves: ["plano", "essencial", "profissional", "empresarial", "diferenca"],
      resposta: "São três planos previstos: Essencial (dashboard, agenda/fila, ordens, clientes, veículos, serviços, caixa e contas a receber); Profissional (tudo do Essencial + estoque com baixa automática, fornecedores/compras, contas a pagar, funcionários e comissões e relatórios completos); Empresarial (tudo do Profissional + boxes/usuários sob medida e relatórios avançados com DRE). Na página há um questionário rápido que recomenda o plano para a sua operação e uma tabela comparativa completa."
    },
    {
      chaves: ["modulo", "funcionalidade", "o que faz", "recursos", "tem o que"],
      resposta: "O LavaGestão tem 15 módulos: Dashboard, Agenda/Fila, Ordens de serviço, Clientes, Veículos, Serviços e pacotes, Estoque de produtos, Fornecedores e compras, Contas a receber, Contas a pagar, Caixa, Funcionários e comissões, Relatórios, Configurações e backup, e Ajuda/FAQ. Os módulos conversam: a ordem baixa o estoque, o fiado vira conta a receber e a compra entra no estoque gerando a conta a pagar."
    },
    {
      chaves: ["nota fiscal", "nfe", "nf e", "nfse", "emite nota"],
      resposta: "Sendo direto: nesta versão o LavaGestão não emite nota fiscal, em nenhum plano. Ele organiza a operação e o financeiro; a emissão de notas continua pelo seu emissor ou contador atual."
    },
    {
      chaves: ["estoque", "produto", "shampoo", "baixa"],
      resposta: "O estoque controla shampoo, cera, pretinho e demais insumos com saldo e alerta de mínimo. A baixa é automática: cada serviço tem uma ficha técnica com o que consome, e ao executar a ordem de serviço o sistema desconta os produtos. Compras registradas dão entrada no estoque e geram a conta a pagar."
    },
    {
      chaves: ["fiado", "prazo", "receber", "deve", "divida"],
      resposta: "Ao finalizar uma ordem com pagamento a prazo, o sistema gera automaticamente uma conta a receber para o cliente, com vencimento. Você acompanha quem deve, o que venceu e dá baixa quando ele paga."
    },
    {
      chaves: ["pagar", "despesa", "aluguel", "conta de luz", "recorrente"],
      resposta: "Em Contas a pagar você cadastra aluguel, água, energia e outras despesas, inclusive recorrentes mensais. Compras de fornecedores geram a conta automaticamente, e o dashboard avisa o que vence nos próximos dias."
    },
    {
      chaves: ["comissao", "funcionario", "equipe"],
      resposta: "No módulo Funcionários e comissões, cada pessoa da equipe tem um percentual por serviço, e a comissão é calculada a partir das ordens que ela executou. Esse módulo está nos planos Profissional e Empresarial."
    },
    {
      chaves: ["agenda", "agendar", "fila", "horario"],
      resposta: "A Agenda/Fila organiza horários marcados e carros que chegam sem agendar, por box e ordem de chegada. Para agendar: abra Agenda/Fila, escolha o dia e o box, selecione cliente, veículo e serviço — na hora do atendimento, a agenda vira ordem de serviço."
    },
    {
      chaves: ["ordem", "abrir ordem", "como faco", "como funciona", "passo"],
      resposta: "O fluxo é: 1) cadastre ou importe clientes e serviços; 2) agende ou monte a fila; 3) abra a ordem de serviço do veículo; 4) o estoque baixa sozinho pela ficha técnica; 5) receba no caixa ou gere conta a receber se for a prazo; 6) confira caixa e relatórios no fim do dia."
    },
    {
      chaves: ["importar", "planilha", "csv", "excel", "migrar"],
      resposta: "Todos os módulos importam CSV, com modelo baixável dentro de cada módulo e validação linha a linha: se uma linha tiver erro, o sistema aponta qual é e o motivo. Você exporta sua planilha do Excel ou Google Planilhas em CSV, ajusta pelas colunas do modelo e importa sem digitar um por um."
    },
    {
      chaves: ["celular", "instalar", "aplicativo", "app", "computador"],
      resposta: "Funciona no navegador do celular, tablet e computador, sem instalar nada. É um sistema web em Python (Django), com telas adaptadas para cada tamanho de tela."
    },
    {
      chaves: ["dados", "onde fica", "nuvem", "seguro", "privacidade", "backup"],
      resposta: "Nesta versão em homologação, os dados ficam salvos localmente no seu navegador, no seu aparelho — ainda não há sincronização entre aparelhos nem backend multiusuário em produção. Por isso há exportação de backup em Configurações: guarde uma cópia fora do navegador com frequência."
    },
    {
      chaves: ["login", "usuario", "senha", "multiusuario"],
      resposta: "Ainda não há login nesta versão: como os dados são locais no navegador, o acesso é direto no aparelho. A estrutura de planos já prevê usuários por plano para a versão com servidor, que ainda está em desenvolvimento."
    },
    {
      chaves: ["implantacao", "comecar", "contratar", "testar", "demonstracao", "homologacao"],
      resposta: "O LavaGestão está em homologação: você já pode abrir o sistema pelo botão 'Testar o sistema' aqui da página e explorar os módulos com dados de demonstração locais. Para contratar ou tirar dúvidas de implantação, fale com o Allan no WhatsApp (21) 97486-7618 ou em " + EMAIL + "."
    },
    {
      chaves: ["suporte", "ajuda", "contato", "falar", "telefone", "email", "whatsapp"],
      resposta: "O suporte é direto com o Allan: WhatsApp (21) 97486-7618 e e-mail " + EMAIL + ". Dentro do sistema também há o módulo Ajuda/FAQ com o guia de cada parte."
    },
    {
      chaves: ["caixa", "fechar caixa", "pix", "cartao"],
      resposta: "O módulo Caixa registra abertura, sangrias, reforços e o fechamento do dia, conferindo dinheiro, Pix e cartão com o que foi vendido nas ordens de serviço."
    },
    {
      chaves: ["relatorio", "dre", "faturamento", "resultado", "lucro"],
      resposta: "Os Relatórios mostram faturamento por período, serviços mais vendidos, clientes que mais voltam e o resultado do caixa. A visão de resultado (DRE) está prevista no plano Empresarial."
    },
    {
      chaves: ["oi", "ola", "bom dia", "boa tarde", "boa noite"],
      resposta: "Olá! Posso ajudar com dúvidas sobre módulos, planos, preço, implantação e como usar o LavaGestão. O que você quer saber?"
    }
  ];

  function responder(pergunta) {
    var texto = " " + normalizar(pergunta) + " ";
    var melhor = null;
    var melhorPontos = 0;
    BASE.forEach(function (item) {
      var pontos = 0;
      item.chaves.forEach(function (chave) {
        if (texto.indexOf(" " + chave) !== -1 || texto.indexOf(chave) !== -1) {
          pontos += chave.split(" ").length;
        }
      });
      if (pontos > melhorPontos) {
        melhorPontos = pontos;
        melhor = item;
      }
    });
    if (melhor) return melhor.resposta;
    return "Essa eu não sei responder com segurança — sou um assistente simples, com respostas prontas sobre o LavaGestão, e prefiro não inventar. Fale direto com o Allan no WhatsApp (21) 97486-7618 ou pelo e-mail " + EMAIL + " que eles te respondem.";
  }

  /* ---------------- Interface ---------------- */
  var botao = document.createElement("button");
  botao.type = "button";
  botao.className = "assistente-botao";
  botao.setAttribute("aria-label", "Abrir assistente do LavaGestão");
  botao.setAttribute("aria-expanded", "false");
  botao.setAttribute("aria-controls", "assistente-painel");
  botao.innerHTML =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M21 12a8 8 0 0 1-8 8H4l-1 1V12a8 8 0 0 1 8-8h2a8 8 0 0 1 8 8z"/>' +
    '<circle cx="8.5" cy="12" r=".8" fill="currentColor"/><circle cx="12.5" cy="12" r=".8" fill="currentColor"/><circle cx="16.5" cy="12" r=".8" fill="currentColor"/></svg>' +
    '<span class="assistente-rotulo">Assistente</span>';

  var painel = document.createElement("section");
  painel.className = "assistente-painel";
  painel.id = "assistente-painel";
  painel.hidden = true;
  painel.setAttribute("role", "dialog");
  painel.setAttribute("aria-label", "Assistente do LavaGestão");
  painel.innerHTML =
    '<div class="assistente-cabecalho">' +
    "<div><h2>Assistente LavaGestão</h2>" +
    "<p>Respostas automáticas por regras, sem IA externa</p></div>" +
    '<button type="button" class="assistente-icone-botao" data-assist="minimizar" aria-label="Minimizar o assistente">−</button>' +
    '<button type="button" class="assistente-icone-botao" data-assist="fechar" aria-label="Fechar o assistente">×</button>' +
    "</div>" +
    '<div class="assistente-mensagens" id="assistente-mensagens" aria-live="polite"></div>' +
    '<div class="assistente-sugestoes" aria-label="Perguntas sugeridas">' +
    "<button type=\"button\">Quanto custa?</button>" +
    "<button type=\"button\">Quais são os módulos?</button>" +
    "<button type=\"button\">Emite nota fiscal?</button>" +
    "<button type=\"button\">Como começo?</button>" +
    "</div>" +
    '<form class="assistente-form" id="assistente-form">' +
    '<label class="sr-apenas" for="assistente-entrada">Digite sua dúvida sobre o LavaGestão</label>' +
    '<input type="text" id="assistente-entrada" autocomplete="off" maxlength="300" placeholder="Digite sua dúvida…">' +
    '<button type="submit" class="btn btn-primario assistente-enviar">Enviar</button>' +
    "</form>";

  document.body.appendChild(botao);
  document.body.appendChild(painel);

  var mensagens = painel.querySelector("#assistente-mensagens");
  var entrada = painel.querySelector("#assistente-entrada");
  var saudou = false;

  function adicionarMensagem(texto, quem) {
    var bolha = document.createElement("div");
    bolha.className = "assistente-msg " + quem;
    bolha.textContent = texto;
    mensagens.appendChild(bolha);
    mensagens.scrollTop = mensagens.scrollHeight;
    return bolha;
  }

  function responderComDigitando(pergunta) {
    var digitando = document.createElement("div");
    digitando.className = "assistente-msg bot assistente-digitando";
    digitando.setAttribute("aria-label", "Assistente digitando");
    digitando.innerHTML = "<i></i><i></i><i></i>";
    mensagens.appendChild(digitando);
    mensagens.scrollTop = mensagens.scrollHeight;
    window.setTimeout(function () {
      digitando.remove();
      adicionarMensagem(responder(pergunta), "bot");
    }, 650);
  }

  function abrir() {
    painel.hidden = false;
    botao.setAttribute("aria-expanded", "true");
    if (!saudou) {
      saudou = true;
      adicionarMensagem(
        "Olá! Sou o assistente do LavaGestão. Respondo dúvidas sobre módulos, planos, preço, implantação e como usar o sistema. Se eu não souber, te passo o contato do Allan.",
        "bot"
      );
    }
    entrada.focus();
  }

  function fechar() {
    painel.hidden = true;
    botao.setAttribute("aria-expanded", "false");
    botao.focus();
  }

  botao.addEventListener("click", function () {
    if (painel.hidden) abrir(); else fechar();
  });

  painel.addEventListener("click", function (evento) {
    var acao = evento.target.closest("[data-assist]");
    if (acao) { fechar(); return; }
    var sugestao = evento.target.closest(".assistente-sugestoes button");
    if (sugestao) {
      adicionarMensagem(sugestao.textContent, "usuario");
      responderComDigitando(sugestao.textContent);
    }
  });

  painel.querySelector("#assistente-form").addEventListener("submit", function (evento) {
    evento.preventDefault();
    var pergunta = entrada.value.trim();
    if (!pergunta) return;
    entrada.value = "";
    adicionarMensagem(pergunta, "usuario");
    responderComDigitando(pergunta);
  });

  document.addEventListener("keydown", function (evento) {
    if (evento.key === "Escape" && !painel.hidden) fechar();
  });
})();
