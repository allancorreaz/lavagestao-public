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
      chaves: ["plano de assinatura", "planos de assinatura", "assinatura do cliente", "assinante", "assinantes", "mensalista", "plano mensal do lava", "saldo de lavagens", "mrr", "receita recorrente"],
      resposta: "Os planos de assinatura são do SEU lava-jato, não do LavaGestão: você, dono, cria o plano e define nome, preço e quantas lavagens entram no mês. O sistema lança a mensalidade de cada assinante automaticamente em Contas a receber, sem duplicar, controla o saldo de lavagens, pode bloquear o saldo de quem ficar inadimplente e mostra assinantes e receita recorrente (MRR). Não confundir com os planos Essencial/Profissional/Empresarial do produto LavaGestão, que são sob consulta. Recurso novo, em homologação."
    },
    {
      chaves: ["cotacao", "cotacoes", "pedido de compra", "pedidos de compra", "historico de preco", "recebimento parcial", "receber mercadoria"],
      resposta: "Você monta a cotação com marca e fornecedor e compara pelo histórico de preço já pago. A cotação aprovada vira pedido de compra; no recebimento, parcial ou total, o que chegou entra no estoque e gera UMA conta a pagar, sem duplicar. Recurso novo, em homologação."
    },
    {
      chaves: ["sugestao de compra", "o que comprar", "quanto comprar", "comprar produto", "assistente de compra", "necessidade de compra"],
      resposta: "O assistente de compra por necessidade sugere o que e quanto comprar a partir do saldo e do consumo dos seus produtos. É sugestão: você confirma e isso pode virar cotação — nada é comprado sozinho. Recurso novo, em homologação."
    },
    {
      chaves: ["desconto por cliente", "desconto padrao", "desconto do cliente", "desconto fiel", "desconto frota", "limite de desconto", "relatorio de desconto"],
      resposta: "Cada cliente pode ter um desconto padrão cadastrado, aplicado na ordem de serviço. Cada perfil de acesso tem um limite de desconto que pode conceder, e há relatório de descontos do período. Recurso novo, em homologação."
    },
    {
      chaves: ["cliente sumido", "clientes sumidos", "sumiu", "sumidos", "aniversariante", "aniversariantes", "aniversario do cliente", "trazer de volta"],
      resposta: "A tela de clientes sumidos lista quem não volta há mais tempo do que o prazo que você define, com botão de WhatsApp já com a mensagem pronta para chamar de volta. Os aniversariantes do mês também aparecem. Recurso novo, em homologação."
    },
    {
      chaves: ["perfil de acesso", "perfis de acesso", "perfil", "perfis", "permissao", "permissoes", "dono gerente recepcao lavador", "quem pode ver"],
      resposta: "São quatro perfis — dono, gerente, recepção e lavador — com permissões conferidas no servidor. Com honestidade: nesta versão em homologação é um perfil local de demonstração, escolhido no aparelho; ainda não é login multiusuário na nuvem com senha por pessoa."
    },
    {
      chaves: ["desligar agendamento", "desligar o agendamento", "desligar a agenda", "agendamento opcional", "agendamento", "sem agendamento", "so fila", "pedido de horario", "cliente agendar pelo link", "agendar pelo link"],
      resposta: "O agendamento é opcional, com liga/desliga: desligado, a rotina fica só na fila de chegada. Ligado, você marca horários — e, somente se você liberar, o cliente pede horário pelo link público. Recurso novo, em homologação."
    },
    {
      chaves: ["parcelado", "parcelada", "parcelas", "a prazo parcelado", "dividir em parcelas"],
      resposta: "Venda a prazo gera Contas a receber parcelado e vinculado à ordem, sem duplicar. Você acompanha cada parcela, o vencimento e dá baixa quando o cliente paga."
    },
    {
      chaves: ["modulo dashboard", "modulo de dashboard", "o que e o dashboard", "dashboard faz", "tela inicial do sistema"],
      resposta: "O Dashboard é a tela inicial do sistema: lavagens e faturamento de hoje, da semana e do mês, caixa do dia, contas vencidas e a vencer, estoque baixo, boxes com contagem regressiva, próximos da fila e as metas semanal/mensal. Você abre e enxerga o dia inteiro de uma vez."
    },
    {
      chaves: ["modulo agenda", "modulo de agenda", "agenda faz", "como funciona a agenda"],
      resposta: "A Agenda/Fila organiza os horários por data, hora e box, com cliente, veículo, serviço, tempo estimado e status. Dela você inicia a lavagem, transmite a fila para a TV e compartilha o link do cliente."
    },
    {
      chaves: ["modulo ordens", "modulo de ordens", "ordem de servico faz", "como funciona a ordem"],
      resposta: "Ordens de serviço é o coração da operação: cliente, veículo, serviços, box, responsável, desconto, pagamento, tempo estimado com contagem, foto antes/depois opcional e avaliação. Ao entregar, baixa o estoque, lança no caixa ou gera a conta a receber e calcula a comissão."
    },
    {
      chaves: ["modulo clientes", "modulo de clientes", "clientes faz", "cadastro de cliente"],
      resposta: "Clientes guarda contato, aniversário, desconto padrão, assinatura do seu lava-jato com saldo de lavagens e histórico. Daqui saem os avisos de carro pronto e lembretes pelo WhatsApp — e a tela de clientes sumidos mostra quem não volta, com mensagem pronta."
    },
    {
      chaves: ["modulo veiculos", "modulo de veiculos", "veiculos faz", "cadastro de veiculo"],
      resposta: "Veículos guarda placa, modelo, marca, cor e tipo de cada carro, ligado ao dono. A placa acha o cliente rápido na fila; no link público ela aparece parcial, por privacidade."
    },
    {
      chaves: ["modulo servicos", "modulo de servicos", "servicos e pacotes", "ficha tecnica", "catalogo de servicos"],
      resposta: "Serviços e pacotes é o catálogo com preço, duração padrão e ficha técnica: quais produtos cada serviço consome. É isso que faz a baixa automática de estoque e o custo por lavagem."
    },
    {
      chaves: ["modulo estoque", "modulo de estoque", "estoque faz", "como funciona o estoque"],
      resposta: "O Estoque controla saldo, custo, mínimo e fornecedor de cada produto. A baixa é automática pela ficha técnica do serviço, compras dão entrada e o sistema avisa antes de acabar."
    },
    {
      chaves: ["modulo fornecedores", "modulo de fornecedores", "fornecedores e compras", "como funciona compras"],
      resposta: "Fornecedores e compras: você registra a compra uma vez e ela entra no estoque e gera a conta a pagar automaticamente. Na v1.2 entraram também cotações e pedidos de compra (marca, fornecedor e histórico de preço; recebimento parcial/total com uma conta a pagar) e a sugestão de compra por necessidade — pergunte por “cotação” ou “o que comprar”."
    },
    {
      chaves: ["modulo contas a receber", "modulo de contas a receber", "receber faz", "como funciona o fiado"],
      resposta: "Contas a receber controla o fiado: quem deve, quanto, vencimento, baixa parcial e lembrete por WhatsApp. Nasce sozinha quando a ordem fecha a prazo."
    },
    {
      chaves: ["modulo contas a pagar", "modulo de contas a pagar", "pagar faz", "despesas do lava"],
      resposta: "Contas a pagar organiza aluguel, água, luz, produtos e impostos, com recorrência mensal. Compras caem aqui sozinhas e a baixa sai do caixa."
    },
    {
      chaves: ["modulo caixa", "modulo de caixa", "caixa faz", "fechamento do dia"],
      resposta: "O Caixa registra entradas e saídas por Pix, cartão e dinheiro, com fechamento do dia. Recebimentos e pagamentos entram sozinhos."
    },
    {
      chaves: ["modulo funcionarios", "modulo de funcionarios", "funcionarios e comissoes", "comissao faz"],
      resposta: "Funcionários e comissões cadastra a equipe e o percentual de cada um; a comissão sai das lavagens entregues, sem planilha paralela."
    },
    {
      chaves: ["modulo relatorios", "modulo de relatorios", "relatorios faz", "dre simples"],
      resposta: "Relatórios mostra faturamento por período, serviço e funcionário, DRE simples, margem, tempo médio por serviço e exportação em CSV."
    },
    {
      chaves: ["modulo configuracoes", "modulo de configuracoes", "configuracoes faz", "backup do sistema"],
      resposta: "Configurações guarda empresa, boxes, metas, fila pública, automações ligáveis/desligáveis, perfis de acesso e backup completo exportável."
    },
    {
      chaves: ["todos os modulos", "quais modulos", "quais sao os modulos", "lista de modulos", "o que o sistema tem"],
      resposta: "São módulos organizados que conversam: Dashboard, Agenda/Fila (agendamento opcional), Ordens, Clientes, Veículos, Serviços, Estoque, Fornecedores/Compras, Cotações e pedidos de compra, Receber, Pagar, Caixa, Funcionários/Comissões, Relatórios, Configurações, Ajuda — e os novos da v1.2: desconto por cliente, clientes sumidos e aniversariantes, perfis de acesso e planos de assinatura do seu lava-jato. Pergunte por qualquer um, ex.: “o que faz o módulo de estoque?”."
    },
    {
      chaves: ["plano essencial", "essencial oferece", "essencial tem"],
      resposta: "Essencial: Dashboard, Agenda/Fila, Ordens, Clientes, Veículos, Serviços, Caixa, Contas a receber, importação CSV e assistente. Não inclui estoque automático, compras, contas a pagar, comissões nem relatórios completos. Preço sob consulta."
    },
    {
      chaves: ["plano profissional", "profissional oferece", "profissional tem"],
      resposta: "Profissional: tudo do Essencial + estoque com baixa automática, fornecedores/compras, contas a pagar, funcionários/comissões e relatórios completos com DRE. Preço sob consulta."
    },
    {
      chaves: ["plano empresarial", "empresarial oferece", "empresarial tem"],
      resposta: "Empresarial: tudo do Profissional + boxes/usuários sob medida, relatórios avançados e implantação acompanhada de perto. Preço sob consulta."
    },
    {
      chaves: ["comparar planos", "comparativo", "diferenca entre os planos", "qual plano"],
      resposta: "Essencial = operação do dia. Profissional = + estoque automático, compras, pagar, comissões e DRE. Empresarial = + sob medida e relatórios avançados. Fila TV, QR do cliente, metas, tempo por lavagem e os recursos novos da v1.2 (cotações/pedidos, desconto por cliente, clientes sumidos, perfis, planos de assinatura do seu lava-jato e agendamento opcional) estão em homologação, alocação por plano a confirmar. Nenhum plano emite nota fiscal nesta versão. Veja a tabela comparativa na seção Planos desta página."
    },
    {
      chaves: ["reembolso", "desistir", "desistencia", "cancelar plano", "devolucao"],
      resposta: "Desistência em até 7 dias corridos (art. 49 do CDC, compra fora do estabelecimento), com devolução integral pelo mesmo meio. Peça ao Allan por e-mail/WhatsApp e exporte seus dados antes. Depois dos 7 dias, vale o combinado, sem multa de fidelidade nesta estrutura. Hoje é homologação: nenhum pagamento é pedido pelo site."
    },
    {
      chaves: ["implantacao", "treinamento", "como comecar", "instalar no lava"],
      resposta: "Implantação assistida: configuração de empresa, boxes, serviços e preços, importação dos seus dados por CSV e treinamento da equipe. Começa em homologação, sem compromisso."
    },
    {
      chaves: ["sem internet", "offline", "internet cair"],
      resposta: "Na homologação, o sistema roda com banco local: a operação interna continua no aparelho/servidor do lava-jato mesmo se a internet cair. Link do cliente e WhatsApp precisam de internet."
    },
    {
      chaves: ["preco", "custa", "valor", "quanto", "mensalidade", "plano custa"],
      resposta: "Os planos Essencial, Profissional e Empresarial estão com preço sob consulta durante a homologação. O Allan informa o valor total antes de qualquer contratação, sem surpresa depois. Quer que eu te passe o WhatsApp? É o (21) 97486-7618 — ou escreva para " + EMAIL + "."
    },
    {
      chaves: ["plano", "essencial", "profissional", "empresarial", "diferenca"],
      resposta: "São três planos do produto LavaGestão previstos: Essencial (dashboard, agenda/fila, ordens, clientes, veículos, serviços, caixa e contas a receber); Profissional (tudo do Essencial + estoque com baixa automática, fornecedores/compras, contas a pagar, funcionários e comissões e relatórios completos); Empresarial (tudo do Profissional + boxes/usuários sob medida e relatórios avançados com DRE) — preço sob consulta. Não confundir com os planos de assinatura que VOCÊ vende aos clientes do seu lava-jato: esses você cria, com nome e preço seus. Na página há um questionário rápido que recomenda o plano para a sua operação e uma tabela comparativa completa."
    },
    {
      chaves: ["funcionalidade", "recursos", "tem o que", "o que o sistema faz"],
      resposta: "O LavaGestão tem módulos organizados: Dashboard, Agenda/Fila, Ordens de serviço, Clientes, Veículos, Serviços e pacotes, Estoque, Fornecedores e compras, Cotações e pedidos de compra, Contas a receber, Contas a pagar, Caixa, Funcionários e comissões, Relatórios, Configurações e Ajuda/FAQ. Os módulos conversam: a ordem baixa o estoque, a venda a prazo vira contas a receber parcelado sem duplicar e o recebimento do pedido entra no estoque gerando uma conta a pagar. Recursos novos em homologação: fila para TV, link do cliente com QR code, metas, tempo por lavagem, desconto por cliente, clientes sumidos, perfis de acesso, planos de assinatura do seu lava-jato e agendamento opcional."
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
      resposta: "Ao finalizar uma ordem com pagamento a prazo, o sistema gera automaticamente as parcelas em Contas a receber, vinculadas à ordem e sem duplicar. Você acompanha quem deve, o que venceu e dá baixa quando ele paga."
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
      chaves: ["tv", "transmitir", "televisao", "telao", "fila na tv", "painel da fila"],
      resposta: "Tem fila para TV, recurso novo em homologação: o botão 'Transmitir para TV' abre a fila em tela cheia, pensada para a televisão da recepção ou do pátio, mostrando os carros em espera e em lavagem. O botão de voltar fica sempre visível para sair da transmissão quando quiser."
    },
    {
      chaves: ["qr", "qr code", "link do cliente", "acompanhar", "cliente acompanhar", "posicao na fila", "status do carro"],
      resposta: "Cada lavagem tem um link público para o cliente acompanhar a posição na fila e o andamento pelo celular, acessível por QR code — é só o cliente apontar a câmera. Assim ele não precisa ligar nem mandar mensagem perguntando se o carro já entrou. Recurso novo, em homologação."
    },
    {
      chaves: ["meta", "metas", "semanal", "mensal", "progresso", "objetivo"],
      resposta: "Você pode definir uma meta semanal e uma meta mensal de lavagens e acompanhar o progresso no painel: quanto já foi feito no período e quanto falta para bater a meta. Recurso novo, em homologação."
    },
    {
      chaves: ["tempo de lavagem", "tempo por lavagem", "contagem regressiva", "atraso", "atrasado", "cronometro", "demora", "tempo previsto"],
      resposta: "Cada lavagem tem um tempo previsto, com contagem regressiva mostrada na fila. Se a lavagem passar do tempo, o sistema sinaliza o atraso para a equipe perceber o gargalo e agir antes de o cliente reclamar. Recurso novo, em homologação."
    },
    {
      chaves: ["foto", "antes e depois", "antes depois", "imagem do carro"],
      resposta: "Sim, como recurso opcional em homologação: fotos da entrada e da entrega ficam ligadas à ordem de serviço, como registro do estado do veículo e para mostrar o resultado ao cliente. Quem não quiser usar, não usa — nada trava por falta de foto."
    },
    {
      chaves: ["reembolso", "desistir", "desistencia", "cancelar", "cancelamento", "devolucao", "7 dias"],
      resposta: "Hoje o LavaGestão está em homologação, com planos sob consulta — nenhum pagamento é solicitado pelo site. Para uma contratação paga futura, já está nos termos: desistência em até 7 dias corridos em contratação fora do estabelecimento (art. 49 do CDC), pedindo pelo e-mail " + EMAIL + " ou WhatsApp (21) 97486-7618, com devolução dos valores pagos pelo mesmo meio de pagamento. Antes de encerrar, você exporta seus dados (backup e CSV); depois, eles são excluídos, restando só o que a lei obriga a guardar. Depois dos 7 dias, o cancelamento pode ser pedido a qualquer momento, sem multa de fidelidade nesta estrutura prevista."
    },
    {
      chaves: ["assistente executa", "comando", "executar", "parar", "narrar", "narracao"],
      resposta: "Dentro do sistema, o assistente por regras (sem IA externa) informa com os dados da sua operação e executa comandos mostrando na tela o que está fazendo: destaque pulsante no elemento, narração de cada passo e botão PARAR sempre visível para interromper. Está em homologação. Aqui na página, eu só respondo dúvidas."
    },
    {
      chaves: ["sem internet", "offline", "internet cair"],
      resposta: "Nesta versão em homologação o sistema é web (Python/Django): a demonstração online precisa de internet; rodando em computador ou servidor local do seu lava-jato, funciona na rede local mesmo se a internet cair. A versão na nuvem com login por empresa é caminho futuro, sem data prometida."
    },
    {
      chaves: ["treinamento", "implantar", "implantacao assistida", "aprender a usar"],
      resposta: "A implantação hoje é assistida pelo próprio Allan: ele apresenta o sistema, ajuda a importar seus dados por CSV e acompanha os primeiros dias pelo WhatsApp e e-mail. Não há curso gravado nesta versão; as condições são combinadas antes de qualquer contratação."
    },
    {
      chaves: ["agenda", "agendar", "fila", "horario"],
      resposta: "A Agenda/Fila organiza a fila de chegada por box e ordem de chegada. O agendamento de horários é opcional (liga/desliga): ligado, você marca cliente, veículo, serviço e box — e, só se liberar, o cliente pede horário pelo link público. Desligado, fica só a fila. A fila também pode ir para a TV da recepção e o cliente acompanha pelo link com QR code."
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
      resposta: "Login multiusuário na nuvem, ainda não. Existem os perfis de acesso (dono, gerente, recepção e lavador) com permissões no servidor, mas como perfil local de demonstração, escolhido no aparelho — sem senha por pessoa. A estrutura de planos já prevê usuários por plano para a versão com login."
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
    return "Essa eu não sei responder com segurança — sou um assistente simples, com respostas prontas sobre o LavaGestão, e prefiro não inventar. Fale direto com o Allan no WhatsApp (21) 97486-7618 ou pelo e-mail " + EMAIL + " que ele te responde.";
  }

  /* ---------------- Interface ---------------- */
  var botao = document.createElement("button");
  botao.type = "button";
  botao.className = "assistente-botao";
  botao.setAttribute("aria-label", "Abrir ALDO, assistente do LavaGestão");
  botao.title = "ALDO, assistente do LavaGestão";
  botao.setAttribute("aria-expanded", "false");
  botao.setAttribute("aria-controls", "assistente-painel");
  botao.innerHTML = '<img src="assets/aldo-112.webp" srcset="assets/aldo-112.webp 112w, assets/aldo-224.webp 224w" sizes="56px" alt="ALDO, assistente do Allan" width="56" height="56" style="width:100%;height:100%;object-fit:cover;border-radius:50%;display:block">';

  var painel = document.createElement("section");
  painel.className = "assistente-painel";
  painel.id = "assistente-painel";
  painel.hidden = true;
  painel.setAttribute("role", "dialog");
  painel.setAttribute("aria-label", "ALDO, assistente do LavaGestão");
  painel.innerHTML =
    '<div class="assistente-cabecalho">' +
    '<img src="assets/aldo-112.webp" alt="ALDO, assistente do Allan" width="42" height="42" style="width:42px;height:42px;border-radius:50%;object-fit:cover;flex:0 0 42px">' +
    "<div><h2>ALDO, assistente do LavaGestão</h2>" +
    "<p>Respostas automáticas por regras, sem IA externa</p></div>" +
    '<button type="button" class="assistente-icone-botao" data-assist="expandir" aria-label="Abrir assistente em tela cheia" aria-pressed="false" title="Tela cheia">⛶</button>' +
    '<button type="button" class="assistente-icone-botao" data-assist="minimizar" aria-label="Minimizar o assistente">−</button>' +
    '<button type="button" class="assistente-icone-botao" data-assist="fechar" aria-label="Fechar o assistente">×</button>' +
    "</div>" +
    '<div class="assistente-mensagens" id="assistente-mensagens" aria-live="polite"></div>' +
    '<div class="assistente-sugestoes" aria-label="Perguntas sugeridas">' +
    "<button type=\"button\">Quanto custa?</button>" +
    "<button type=\"button\">Quais são os módulos?</button>" +
    "<button type=\"button\">Plano de assinatura é do lava-jato?</button>" +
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
        "Olá! Sou o ALDO, assistente do LavaGestão — funciono por regras, sem IA externa. Respondo dúvidas sobre módulos, planos, preço, implantação e como usar o sistema. Se eu não souber, te passo o contato do Allan.",
        "bot"
      );
    }
    entrada.focus();
  }

  function sairTelaCheia() {
    painel.classList.remove("tela-cheia");
    var btn = painel.querySelector('[data-assist="expandir"]');
    if (btn) { btn.setAttribute("aria-pressed", "false");
      btn.setAttribute("aria-label", "Abrir assistente em tela cheia"); btn.textContent = "⛶"; }
    if (document.fullscreenElement) document.exitFullscreen().catch(function () {});
  }
  function alternarTelaCheia() {
    if (painel.classList.contains("tela-cheia")) { sairTelaCheia(); return; }
    painel.classList.add("tela-cheia");
    var btn = painel.querySelector('[data-assist="expandir"]');
    if (btn) { btn.setAttribute("aria-pressed", "true");
      btn.setAttribute("aria-label", "Voltar ao tamanho normal"); btn.textContent = "🗗"; }
    if (painel.requestFullscreen) painel.requestFullscreen().catch(function () {});
    entrada.focus();
  }
  document.addEventListener("fullscreenchange", function () {
    if (!document.fullscreenElement && painel.classList.contains("tela-cheia")) sairTelaCheia();
  });
  function fechar() {
    sairTelaCheia();
    painel.hidden = true;
    botao.setAttribute("aria-expanded", "false");
    botao.focus();
  }

  botao.addEventListener("click", function () {
    if (painel.hidden) abrir(); else fechar();
  });

  painel.addEventListener("click", function (evento) {
    var acao = evento.target.closest("[data-assist]");
    if (acao && acao.getAttribute("data-assist") === "expandir") { alternarTelaCheia(); return; }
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
    if (evento.key === "Escape" && painel.classList.contains("tela-cheia")) sairTelaCheia();
    else if (evento.key === "Escape" && !painel.hidden) fechar();
  });
})();
