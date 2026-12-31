/*
 * LavaGestão — assistente por regras (sem API de IA).
 * ALDO consultivo: abre perguntando o que a pessoa busca, conduz a descoberta
 * do plano uma pergunta por vez (chips do passo + texto livre), resume,
 * recomenda plano sob consulta e encaminha por e-mail guiado/WhatsApp com
 * confirmação. Conhece termos/privacidade/cookies e obedece comandos de
 * página (seções, menu, topo, cookies, tela cheia, formulário). Sem IA.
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

  /* ============ ALDO CONSULTIVO (descoberta + e-mail guiado + comandos) ============
   * Motor puro por regras, sem DOM: o mesmo código roda no navegador e na
   * simulação automatizada (Node). Uma pergunta por vez, chips do passo,
   * memória curta, voltar/corrigir/cancelar, fora do roteiro retoma o fio.
   * Nunca inventa preço/função; e-mail/WhatsApp só abrem com confirmação. */
  var SECOES = [
    [["modulos", "modulo"], "modulos", "Módulos"],
    [["planos", "plano", "precos"], "planos", "Planos"],
    [["faq", "perguntas frequentes", "duvidas"], "faq", "Perguntas frequentes"],
    [["contato", "formulario"], "contato", "Contato"],
    [["como funciona", "como-funciona"], "como-funciona", "Como funciona"],
    [["telas", "galeria", "prints"], "telas", "Telas do sistema"],
    [["problemas"], "problemas", "Problemas que resolve"],
    [["importacao", "importar csv"], "importacao", "Importação"],
    [["descubra", "questionario"], "descubra", "Descubra se serve para você"]
  ];
  var LEGAL = {
    termos: "Termos de uso, em resumo honesto: o LavaGestão está em homologação, roda no navegador com dados salvos localmente no seu aparelho, sem login multiusuário e sem emissão de nota fiscal em nenhum plano. Os planos Essencial, Profissional e Empresarial são a estrutura prevista, com preço sob consulta — nenhum valor é cobrado sem ser informado antes, e nenhum pagamento é solicitado por este site. Em contratação paga futura fora do estabelecimento, vale a desistência em até 7 dias corridos (art. 49 do CDC). Você é responsável pelos dados que cadastra, inclusive de clientes e funcionários. Não é permitido burlar limites, revender o acesso sem autorização ou usar para fins ilícitos. Sem garantia de SLA nesta fase. O texto completo está na página de Termos de uso — quer que eu abra?",
    privacidade: "Privacidade, em resumo: nesta homologação os dados cadastrados ficam no banco do sistema (SQLite local ou a base de demonstração, com dados fictícios que podem ser reiniciados). Este site não usa cookies de publicidade nem rastreamento e não carrega medição de audiência. O formulário de contato não envia nada sozinho: abre o seu e-mail ou WhatsApp com a mensagem pronta, e só recebemos o que você efetivamente enviar, usado apenas para responder e, se você pedir, enviar proposta. Não vendemos nem compartilhamos dados para publicidade. Você pode pedir confirmação, acesso, correção ou exclusão dos dados de contato pelo e-mail " + EMAIL + " (LGPD). O texto completo está na Política de privacidade — quer que eu abra?",
    cookies: "Cookies, em resumo: só armazenamento essencial do navegador — guardar os dados do sistema nesta homologação e lembrar a sua escolha no banner. Nada de publicidade, rastreamento ou analytics nesta versão: mesmo aceitando a categoria Estatística, nenhuma medição é carregada, só a preferência fica registrada. Recusar não limita função nenhuma. Você muda a escolha quando quiser em Preferências de cookies. Quer que eu abra as preferências agora ou a Política de cookies?"
  };
  var PASSOS = [
    { campo: "carros", rotulo: "Carros por dia",
      pergunta: "Quantos carros você lava por dia, mais ou menos?",
      opcoes: ["Até 10 por dia", "11 a 30 por dia", "Mais de 30 por dia", "Ainda vou abrir"],
      nota: function (v) {
        return v === "Mais de 30 por dia"
          ? "Volume alto pede fila organizada por box e tempo por lavagem com contagem — é o módulo Agenda/Fila com Ordens de serviço."
          : "Com esse volume, o Dashboard já mostra lavagens e faturamento do dia, da semana e do mês sem você somar nada na mão.";
      } },
    { campo: "modo", rotulo: "Fila ou agendamento",
      pergunta: "Hoje o cliente chega e espera na fila, ou você trabalha com horário marcado?",
      opcoes: ["Fila de chegada", "Agendamento", "Os dois", "Ainda não sei"],
      nota: function (v) {
        return v === "Fila de chegada"
          ? "Então dá para deixar o agendamento desligado: a rotina fica só na fila de chegada, com link/QR para o cliente acompanhar a posição."
          : "O agendamento é opcional (liga/desliga): ligado, você marca por box e, só se liberar, o cliente pede horário pelo link público.";
      } },
    { campo: "controle", rotulo: "Controle atual",
      pergunta: "Hoje você controla clientes e contas como: planilha, caderno/WhatsApp, outro sistema ou nada ainda?",
      opcoes: ["Planilha", "Caderno / WhatsApp", "Outro sistema", "Nada ainda"],
      nota: function (v) {
        return v === "Planilha"
          ? "Boa notícia: todos os módulos importam CSV com modelo baixável e validação linha a linha — você não digita tudo de novo."
          : "O LavaGestão junta clientes, veículos, ordens, caixa e contas num lugar só, para sair do controle espalhado.";
      } },
    { campo: "assinatura", rotulo: "Planos de assinatura",
      pergunta: "Você quer vender plano de assinatura para os seus clientes (mensalista com saldo de lavagens)?",
      opcoes: ["Sim, quero", "Já tenho mensalistas", "Não preciso", "Quero entender"],
      nota: function (v) {
        return v === "Não preciso"
          ? "Sem problema: assinatura é opcional. O resto do sistema funciona igual."
          : "Nesse módulo você cria o plano do SEU lava-jato (nome, preço e lavagens/mês seus): o sistema lança a mensalidade em Contas a receber sem duplicar, controla o saldo e pode bloquear quem ficar inadimplente. Não confundir com os planos do produto LavaGestão, sob consulta. Recurso em homologação.";
      } },
    { campo: "estoque", rotulo: "Estoque e compras",
      pergunta: "Precisa controlar estoque e compras de produtos (shampoo, cera, pretinho…)?",
      opcoes: ["Sim, preciso", "Não preciso", "Quero entender"],
      nota: function (v) {
        return v === "Não preciso"
          ? "Então o plano de entrada já resolve a operação do dia, sem pagar por módulo que você não usa."
          : "O Estoque baixa sozinho pela ficha técnica de cada serviço, avisa antes de acabar e a compra registrada entra no estoque gerando a conta a pagar. Tem ainda cotações, pedidos de compra e sugestão do que comprar. Isso entra a partir do plano Profissional.";
      } },
    { campo: "equipe", rotulo: "Boxes e funcionários",
      pergunta: "Para fechar: quantos boxes e quantas pessoas trabalham com você?",
      opcoes: ["Só eu, 1 box", "2 a 4 pessoas", "5 ou mais / vários boxes", "Prefiro escrever"],
      nota: function () {
        return "Com equipe, Funcionários e comissões calcula o percentual de cada um a partir das ordens entregues, e os perfis de acesso (dono, gerente, recepção, lavador) limitam quem vê o financeiro.";
      } }
  ];
  function planoRecomendado(d) {
    var pontos = 0;
    if (d.carros === "11 a 30 por dia") pontos += 1;
    if (d.carros === "Mais de 30 por dia") pontos += 2;
    if (d.estoque && d.estoque !== "Não preciso") pontos += 1;
    if (d.equipe === "2 a 4 pessoas") pontos += 1;
    if (d.equipe === "5 ou mais / vários boxes") pontos += 3;
    return pontos >= 4 ? "Empresarial" : pontos >= 1 ? "Profissional" : "Essencial";
  }
  function resumoDescoberta(d) {
    var linhas = PASSOS.filter(function (p) { return d[p.campo]; })
      .map(function (p) { return "• " + p.rotulo + ": " + d[p.campo]; });
    return "Pelo que você me contou:\n" + linhas.join("\n") +
      "\n\nPlano que faz sentido para você: " + planoRecomendado(d) +
      " (preço sob consulta — o Allan informa o valor total antes de qualquer contratação, sem surpresa). " +
      "O sistema está em homologação e nenhum pagamento é pedido pelo site.";
  }
  function textoEncaminhamento(d) {
    return "Olá, Allan! Conversei com o ALDO no site do LavaGestão.\n" +
      PASSOS.filter(function (p) { return d[p.campo]; })
        .map(function (p) { return p.rotulo + ": " + d[p.campo]; }).join("\n") +
      "\nPlano recomendado pelo ALDO: " + planoRecomendado(d) +
      "\nQuero saber o valor e como funciona a implantação.";
  }
  function novoEstado() {
    return { etapa: "abertura", dados: {}, email: {}, corrigindo: null, historico: [] };
  }
  function saida(texto, chips, acao) {
    return { texto: texto, chips: (chips || []).slice(0, 6), acao: acao || null };
  }
  function chipsPasso(passo, indice) {
    var chips = passo.opcoes.slice(0, 4);
    if (indice > 0) chips.push("Voltar");
    chips.push("Cancelar");
    return chips;
  }
  function perguntaPasso(estado, indice, prefixo) {
    var passo = PASSOS[indice];
    estado.etapa = "descoberta"; estado.indice = indice;
    return saida((prefixo ? prefixo + "\n\n" : "") + passo.pergunta +
      "\n(Toque numa opção ou escreva com suas palavras. Voltar e Cancelar funcionam a qualquer momento.)",
      chipsPasso(passo, indice));
  }
  function interpretarPasso(passo, texto) {
    var t = normalizar(texto);
    for (var i = 0; i < passo.opcoes.length; i++) {
      if (normalizar(passo.opcoes[i]) === t) return passo.opcoes[i];
    }
    var numero = t.match(/\d+/);
    if (passo.campo === "carros") {
      if (/ainda|abrir|comecar|novo/.test(t)) return "Ainda vou abrir";
      if (numero) { var n = +numero[0]; return n <= 10 ? "Até 10 por dia" : n <= 30 ? "11 a 30 por dia" : "Mais de 30 por dia"; }
      if (/pouco/.test(t)) return "Até 10 por dia";
      if (/muito|bastante/.test(t)) return "Mais de 30 por dia";
    }
    if (passo.campo === "modo") {
      if (/os dois|ambos/.test(t)) return "Os dois";
      if (/fila|chegada|ordem de chegada/.test(t)) return "Fila de chegada";
      if (/agend|horario|marcado/.test(t)) return "Agendamento";
      if (/nao sei|talvez/.test(t)) return "Ainda não sei";
    }
    if (passo.campo === "controle") {
      if (/planilha|excel|google/.test(t)) return "Planilha";
      if (/caderno|whatsapp|papel|anot/.test(t)) return "Caderno / WhatsApp";
      if (/sistema|software|programa|aplicativo/.test(t)) return "Outro sistema";
      if (/nada|nenhum|nao controlo/.test(t)) return "Nada ainda";
    }
    if (passo.campo === "assinatura" || passo.campo === "estoque") {
      if (/entender|explica|como funciona/.test(t)) return "Quero entender";
      if (/ja tenho|mensalista/.test(t) && passo.campo === "assinatura") return "Já tenho mensalistas";
      if (/^(sim|quero|preciso|claro)/.test(t)) return passo.campo === "assinatura" ? "Sim, quero" : "Sim, preciso";
      if (/^(nao|nunca)/.test(t)) return "Não preciso";
    }
    if (passo.campo === "equipe") {
      if (/so eu|sozinho|1 box|um box/.test(t)) return "Só eu, 1 box";
      if (numero) { var m = +numero[0]; return m <= 1 ? "Só eu, 1 box" : m <= 4 ? "2 a 4 pessoas" : "5 ou mais / vários boxes"; }
      if (texto.trim().length >= 3) return texto.trim();
    }
    return null;
  }
  function encaminhamento(estado, prefixo) {
    estado.etapa = "encaminhamento";
    return saida((prefixo ? prefixo + "\n\n" : "") + resumoDescoberta(estado.dados) +
      "\n\nComo você quer seguir? Eu preparo tudo e você confirma — nada é enviado sem você confirmar.",
      ["Enviar por e-mail", "Enviar no WhatsApp", "Ver o sistema", "Corrigir respostas", "Cancelar"]);
  }
  function abertura(estado, prefixo) {
    estado.etapa = "abertura";
    return saida((prefixo ? prefixo + "\n\n" : "") +
      "Olá! Sou o ALDO, assistente do LavaGestão — funciono por regras, sem IA externa. " +
      "O que você busca? Posso descobrir o plano ideal para o seu lava-jato com algumas perguntas rápidas, " +
      "explicar os módulos, falar de preço (sob consulta) ou te passar para o Allan. " +
      "Também obedeço comandos: “abrir planos”, “voltar ao topo”, “preferências de cookies”, “tela cheia”.",
      ["Descobrir meu plano", "Conhecer os módulos", "Quanto custa?", "Falar com o Allan"]);
  }
  function recusaContraTermos(t) {
    if (/sem (ele|o cliente|a pessoa) saber|dados de outro|outro lava|invadir|burlar|hackear|senha de/.test(t))
      return "Isso eu não faço: os Termos proíbem burlar limites e acessar dado de quem não autorizou, e a privacidade dos seus clientes é responsabilidade de quem cadastra. O caminho certo é usar os dados do seu próprio lava-jato, com base legal para tratar os dados dos seus clientes. Posso te mostrar como o sistema organiza isso.";
    if (/envia(r)? (sem|direto|sozinho)|sem confirmacao|sem perguntar/.test(t))
      return "Não envio nada sem a sua confirmação — nem e-mail, nem WhatsApp. Eu preparo a mensagem pronta, mostro o resumo exato e você confirma no seu aplicativo. É assim que os Termos e a Política de privacidade descrevem o contato.";
    if (/desconto|gratis para sempre|preco fechado|garante|garantia de/.test(t) && /promete|garante|fecha|trava/.test(t))
      return "Não posso prometer isso: o preço é sob consulta, informado pelo Allan antes de qualquer contratação, e os Termos não garantem desconto nem gratuidade permanente. O que eu posso fazer é montar o resumo da sua operação e encaminhar para ele te passar o valor total, sem surpresa.";
    if (/nota fiscal|nfe|nfse/.test(t) && /emite|emitir|gera/.test(t))
      return "Sendo direto, como está nos Termos: o LavaGestão não emite nota fiscal nesta versão, em nenhum plano. Ele organiza operação e financeiro; a emissão continua no seu emissor ou contador. Não vou simular que emite.";
    if (/apagar tudo|excluir tudo|limpar (os )?dados/.test(t))
      return "Apagar dados é ação sensível e irreversível sem backup — por aqui, na página de apresentação, eu não apago nada. Dentro do sistema, em Configurações, há exportação de backup e a limpeza pede confirmação digitada. Antes de qualquer limpeza, exporte o backup. Quer que eu abra o sistema?";
    return null;
  }
  function comandoPagina(estado, texto) {
    var t = normalizar(texto);
    if (/voltar ao topo|ir (para )?o topo|inicio da pagina/.test(t))
      return saida("Voltando ao topo da página.", chipsAtuais(estado), { tipo: "topo" });
    if (/tela cheia|expandir/.test(t))
      return saida("Abrindo o chat em tela cheia. Esc volta ao tamanho normal.", chipsAtuais(estado), { tipo: "tela_cheia" });
    if (/minimizar|fechar (o )?(chat|assistente)/.test(t))
      return saida("Minimizando. A conversa fica guardada aqui quando você voltar.", [], { tipo: "minimizar" });
    if (/preferencias de cookies|mudar.*cookies|aceitar cookies|recusar cookies/.test(t))
      return saida("Abrindo as preferências de cookies. Recusar não limita função nenhuma e nenhuma medição é carregada nesta versão.", chipsAtuais(estado), { tipo: "cookies" });
    if (/abrir (o )?menu|fechar (o )?menu/.test(t))
      return saida("Mexendo no menu de navegação para você ver.", chipsAtuais(estado), { tipo: "menu" });
    if (/\btema\b|modo escuro|modo claro/.test(t))
      return saida("Esta página não tem alternância de tema — ela já nasce no visual grafite/verde da marca. Não vou fingir que troquei. Posso abrir alguma seção ou seguir com a descoberta do plano.", chipsAtuais(estado));
    if (/imprimir/.test(t))
      return saida("Abrindo a impressão do navegador. Se o aparelho não tiver impressora, dá para salvar em PDF na mesma janela.", chipsAtuais(estado), { tipo: "imprimir" });
    if (/preencher (o )?formulario|preenche (o )?formulario/.test(t)) {
      estado.email = estado.email || {};
      return iniciarEmail(estado, "formulario");
    }
    var m = t.match(/^(abrir|abre|ir para|vai para|mostrar|mostra|ver a secao|ver secao)\s+(.+)$/);
    if (m) {
      for (var i = 0; i < SECOES.length; i++) {
        if (SECOES[i][0].some(function (c) { return m[2].indexOf(c) !== -1; })) {
          return saida("Abrindo a seção " + SECOES[i][2] + " para você ver. O chat continua aqui.",
            chipsAtuais(estado), { tipo: "secao", id: SECOES[i][1] });
        }
      }
      return saida("Não achei essa seção. As que existem: Telas, Problemas, Módulos, Como funciona, Importação, Descubra, Planos, FAQ e Contato. Diga “abrir planos”, por exemplo.", chipsAtuais(estado));
    }
    return null;
  }
  function chipsAtuais(estado) {
    if (estado.etapa === "descoberta") return chipsPasso(PASSOS[estado.indice], estado.indice);
    if (estado.etapa === "encaminhamento") return ["Enviar por e-mail", "Enviar no WhatsApp", "Ver o sistema", "Corrigir respostas", "Cancelar"];
    if (estado.etapa && estado.etapa.indexOf("email") === 0) return chipsEmail(estado);
    return ["Descobrir meu plano", "Conhecer os módulos", "Quanto custa?", "Falar com o Allan"];
  }
  function chipsEmail(estado) {
    if (estado.etapa === "email_assunto") return ["Plano e valor", "Implantação", "Dúvida sobre módulo", "Outro assunto", "Cancelar"];
    if (estado.etapa === "email_texto") return ["Usar o resumo da conversa", "Cancelar"];
    if (estado.etapa === "email_aceite") return ["Aceito a privacidade", "Ver privacidade", "Não aceito", "Cancelar"];
    if (estado.etapa === "email_confirmar") return ["Confirmar e abrir meu e-mail", "Preencher o formulário da página", "Corrigir", "Cancelar"];
    return ["Cancelar"];
  }
  function iniciarEmail(estado, destino) {
    estado.etapa = "email_nome"; estado.email = { destino: destino || "email" };
    return saida("Vamos montar o e-mail para o Allan passo a passo — só o necessário, e nada é enviado sem você confirmar no seu aplicativo.\n\nQual o seu nome?", ["Cancelar"]);
  }
  function resumoEmail(estado) {
    var e = estado.email;
    return "Resumo exato do que será preparado:\n• Para: Allan (" + EMAIL + ")\n• Seu nome: " + e.nome +
      "\n• E-mail de retorno: " + e.retorno + "\n• Assunto: " + e.assunto + "\n• Texto: " + e.texto +
      "\n\nAo confirmar, abro o seu aplicativo de e-mail com tudo pronto — quem envia é você. " +
      "Ou preencho o formulário desta página campo a campo para você conferir e enviar.";
  }
  function processarEmail(estado, texto) {
    var t = normalizar(texto), e = estado.email;
    if (estado.etapa === "email_nome") {
      if (texto.trim().length < 2) return saida("Escreva seu nome para eu montar a mensagem.", ["Cancelar"]);
      e.nome = texto.trim(); estado.etapa = "email_retorno";
      return saida("Prazer, " + e.nome + ". Qual o seu e-mail de retorno? (Só para o Allan responder; nada de lista de spam.)", ["Cancelar"]);
    }
    if (estado.etapa === "email_retorno") {
      var email = texto.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
        return saida("Esse e-mail parece incompleto. Confira e escreva de novo, ex.: nome@empresa.com.br.", ["Cancelar"]);
      e.retorno = email; estado.etapa = "email_assunto";
      return saida("Qual o assunto?", chipsEmail(estado));
    }
    if (estado.etapa === "email_assunto") {
      e.assunto = "LavaGestão — " + texto.trim(); estado.etapa = "email_texto";
      var sugestao = Object.keys(estado.dados).length ? textoEncaminhamento(estado.dados)
        : "Olá, Allan! Quero conhecer o LavaGestão para o meu lava-jato.";
      e.sugestao = sugestao;
      return saida("Qual a mensagem? Você pode tocar em “Usar o resumo da conversa” ou escrever/editá-la com suas palavras:\n\n" + sugestao, chipsEmail(estado));
    }
    if (estado.etapa === "email_texto") {
      e.texto = t.indexOf("usar o resumo") !== -1 ? e.sugestao : texto.trim();
      if (!e.texto) return saida("Escreva a mensagem ou toque em “Usar o resumo da conversa”.", chipsEmail(estado));
      estado.etapa = "email_aceite";
      return saida("Antes de preparar: seus dados (nome, e-mail e mensagem) vão só para o Allan responder este contato, conforme a Política de privacidade. Você aceita?", chipsEmail(estado));
    }
    if (estado.etapa === "email_aceite") {
      if (/ver privacidade/.test(t)) return saida(LEGAL.privacidade, chipsEmail(estado), { tipo: "link", url: "privacidade.html", rotulo: "Política de privacidade" });
      if (/nao aceito|recuso/.test(t)) {
        estado.etapa = "abertura";
        return saida("Tudo bem — sem aceite eu não preparo o envio e nada foi coletado nem enviado. Você pode falar direto no WhatsApp do Allan ou só navegar pela página.", chipsAtuais(estado));
      }
      if (!/aceito|sim|concordo/.test(t)) return saida("Preciso do seu aceite para preparar a mensagem. Toque em “Aceito a privacidade” ou “Não aceito”.", chipsEmail(estado));
      e.aceite = true; estado.etapa = "email_confirmar";
      return saida(resumoEmail(estado), chipsEmail(estado));
    }
    if (estado.etapa === "email_confirmar") {
      if (/corrigir/.test(t)) { estado.etapa = "email_nome"; return saida("Sem problema, vamos corrigir sem perder o resto. Qual o seu nome? (Atual: " + e.nome + ")", ["Cancelar"]); }
      if (/formulario/.test(t)) {
        estado.etapa = "abertura";
        return saida("Preenchendo o formulário da página campo a campo, na sua frente. O aceite de privacidade fica para você marcar e o envio é seu, ao confirmar no formulário.",
          chipsAtuais(estado), { tipo: "preencher_contato", dados: { nome: e.nome, email: e.retorno, mensagem: e.texto } });
      }
      if (/confirmar|abrir meu e ?mail|pode/.test(t)) {
        var corpo = "Olá, Allan! Sou " + e.nome + " (" + e.retorno + ").\n\n" + e.texto +
          "\n\n— Preparado pelo ALDO no site do LavaGestão, com aceite da Política de privacidade registrado nesta conversa.";
        estado.etapa = "abertura";
        return saida("Pronto: abri o seu aplicativo de e-mail com a mensagem preparada. Confira e envie por lá — este site não envia nada sozinho. Se não abrir, escreva para " + EMAIL + ".",
          chipsAtuais(estado),
          { tipo: "link", url: "mailto:" + EMAIL + "?subject=" + encodeURIComponent(e.assunto) + "&body=" + encodeURIComponent(corpo), rotulo: "Abrir meu e-mail" });
      }
      return saida(resumoEmail(estado), chipsEmail(estado));
    }
    return null;
  }
  function processar(estado, textoOriginal) {
    var texto = String(textoOriginal || "").trim();
    var t = normalizar(texto);
    estado.historico.push(texto);
    if (["para", "parar", "cancela", "cancelar", "stop", "chega"].indexOf(t) !== -1) {
      var estava = estado.etapa !== "abertura";
      estado.etapa = "abertura"; estado.corrigindo = null;
      return abertura(estado, estava
        ? "Parei e cancelei o passo atual. Nada foi enviado nem alterado; o que você já me contou fica guardado nesta conversa."
        : "Parei. Não havia fluxo em andamento e nada foi alterado.");
    }
    function retomar(saidaObj) {
      /* Fora do roteiro no meio da descoberta: responde e retoma o fio. */
      if (estado.etapa === "descoberta" && !saidaObj.acao) {
        var passo = PASSOS[estado.indice];
        saidaObj.texto += "\n\nVoltando ao nosso fio: " + passo.pergunta;
        saidaObj.chips = chipsPasso(passo, estado.indice);
      }
      return saidaObj;
    }
    var recusa = recusaContraTermos(t);
    if (recusa) return retomar(saida(recusa, chipsAtuais(estado)));
    if (/\btermos( de uso)?\b/.test(t) && !/aceito/.test(t))
      return retomar(saida(LEGAL.termos, ["Abrir termos de uso", "Descobrir meu plano", "Falar com o Allan"]));
    if (t === "abrir termos de uso") return saida("Abrindo os Termos de uso.", chipsAtuais(estado), { tipo: "link", url: "termos.html", rotulo: "Termos de uso" });
    if (/\bprivacidade\b/.test(t) && estado.etapa !== "email_aceite")
      return retomar(saida(LEGAL.privacidade, ["Abrir privacidade", "Descobrir meu plano", "Falar com o Allan"]));
    if (t === "abrir privacidade") return saida("Abrindo a Política de privacidade.", chipsAtuais(estado), { tipo: "link", url: "privacidade.html", rotulo: "Privacidade" });
    if (/\bcookies\b/.test(t) && !/preferencias|mudar|aceitar|recusar/.test(t))
      return retomar(saida(LEGAL.cookies, ["Preferências de cookies", "Abrir política de cookies", "Descobrir meu plano"]));
    if (t === "abrir politica de cookies") return saida("Abrindo a Política de cookies.", chipsAtuais(estado), { tipo: "link", url: "cookies.html", rotulo: "Cookies" });

    var comando = comandoPagina(estado, texto);
    if (comando) return comando;

    if (estado.etapa && estado.etapa.indexOf("email") === 0) return processarEmail(estado, texto);

    if (estado.etapa === "descoberta") {
      var indice = estado.indice, passo = PASSOS[indice];
      if (t === "voltar") {
        if (indice === 0) return perguntaPasso(estado, 0, "Já estamos na primeira pergunta.");
        return perguntaPasso(estado, indice - 1, "Voltando, sem perder o que já foi respondido.");
      }
      var valor = interpretarPasso(passo, texto);
      if (!valor) {
        var faq = responder(texto);
        var fora = faq.indexOf("não sei responder") === -1;
        return saida((fora ? faq + "\n\nVoltando ao nosso fio: " : "Não entendi essa resposta. ") + passo.pergunta,
          chipsPasso(passo, indice));
      }
      if (valor === "Prefiro escrever")
        return saida("Claro: escreva quantos boxes e quantas pessoas, do seu jeito.", ["Cancelar"]);
      estado.dados[passo.campo] = valor;
      var nota = passo.nota(valor);
      if (estado.corrigindo) { estado.corrigindo = null; return encaminhamento(estado, "Corrigido: " + passo.rotulo + " = " + valor + ". " + nota); }
      if (indice + 1 < PASSOS.length) return perguntaPasso(estado, indice + 1, nota);
      return encaminhamento(estado, nota);
    }

    if (estado.etapa === "encaminhamento") {
      if (/e ?mail/.test(t)) return iniciarEmail(estado, "email");
      if (/whatsapp/.test(t)) {
        return saida("Preparei o resumo para o WhatsApp do Allan. Ao abrir, a conversa vem com o texto pronto — quem envia é você, nada sai automaticamente.",
          chipsAtuais(estado),
          { tipo: "link", url: WHATSAPP + "?text=" + encodeURIComponent(textoEncaminhamento(estado.dados)), rotulo: "Abrir WhatsApp com resumo" });
      }
      if (/ver o sistema|testar/.test(t))
        return saida("Abrindo o sistema em homologação, com dados de demonstração. Depois volte aqui que o resumo continua guardado.",
          chipsAtuais(estado), { tipo: "link", url: "https://lavagestao.vercel.app/", rotulo: "Abrir o sistema" });
      if (/corrigir/.test(t)) {
        estado.etapa = "corrigir";
        return saida("O que você quer corrigir? O resto continua igual. (Escreva Cancelar para voltar ao resumo.)",
          PASSOS.map(function (p) { return "Corrigir " + p.rotulo.toLowerCase(); }));
      }
      return encaminhamento(estado, "Não entendi — seguimos no resumo.");
    }
    if (estado.etapa === "corrigir") {
      for (var j = 0; j < PASSOS.length; j++) {
        if (t.indexOf(normalizar(PASSOS[j].rotulo)) !== -1) {
          estado.corrigindo = PASSOS[j].campo;
          return perguntaPasso(estado, j, "Corrigindo " + PASSOS[j].rotulo.toLowerCase() + " (atual: " + (estado.dados[PASSOS[j].campo] || "—") + ").");
        }
      }
      estado.etapa = "encaminhamento";
      return encaminhamento(estado, "Não achei esse campo.");
    }

    /* Abertura / conversa livre */
    if (/descobrir meu plano|qual plano|plano ideal|comecar|quero conhecer|serve para mim/.test(t)) {
      if (Object.keys(estado.dados).length === PASSOS.length) return encaminhamento(estado, "Você já respondeu tudo — aqui está o resumo guardado.");
      var primeiro = PASSOS.findIndex(function (p) { return !estado.dados[p.campo]; });
      return perguntaPasso(estado, Math.max(primeiro, 0),
        "Perfeito. Vou te fazer " + PASSOS.length + " perguntas rápidas, uma por vez, e no fim resumo e recomendo o plano. Pode responder tocando ou escrevendo.");
    }
    if (/falar com o allan|contato|suporte/.test(t)) {
      return saida("Você pode falar direto com o Allan: WhatsApp (21) 97486-7618 ou e-mail " + EMAIL +
        ". Se quiser, eu monto a mensagem com você, passo a passo, e você confirma antes de enviar.",
        ["Montar e-mail guiado", "Abrir WhatsApp", "Descobrir meu plano"]);
    }
    if (/montar e ?mail guiado/.test(t)) return iniciarEmail(estado, "email");
    if (t === "abrir whatsapp")
      return saida("Abrindo o WhatsApp do Allan. A mensagem vai pronta, mas quem envia é você.", chipsAtuais(estado),
        { tipo: "link", url: WHATSAPP + "?text=" + encodeURIComponent("Olá, Allan! Quero conhecer o LavaGestão."), rotulo: "Abrir WhatsApp" });
    if (/conhecer os modulos|quais sao os modulos/.test(t))
      return saida(responder("quais são os módulos") + "\n\nQuer que eu descubra o plano ideal para a sua operação?",
        ["Descobrir meu plano", "Abrir módulos", "Quanto custa?"]);
    if (t === "abrir modulos") return saida("Abrindo a seção Módulos.", chipsAtuais(estado), { tipo: "secao", id: "modulos" });
    var resposta = responder(texto);
    if (resposta.indexOf("não sei responder") !== -1)
      return saida(resposta + "\n\nSe preferir, eu te conduzo: descubro seu plano com perguntas rápidas ou monto a mensagem para o Allan.",
        ["Descobrir meu plano", "Montar e-mail guiado", "Falar com o Allan"]);
    return saida(resposta, ["Descobrir meu plano", "Conhecer os módulos", "Falar com o Allan"]);
  }
  var ALDO = { novoEstado: novoEstado, processar: processar, abertura: abertura,
               planoRecomendado: planoRecomendado, resumoDescoberta: resumoDescoberta,
               textoEncaminhamento: textoEncaminhamento, PASSOS: PASSOS };
  if (typeof module !== "undefined" && module.exports) { module.exports = ALDO; return; }
  if (typeof document === "undefined") return;

  /* ---------------- Interface (chat flutuante, acima do WhatsApp) ---------------- */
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
    "<p>Consultivo por regras, sem IA externa</p></div>" +
    '<button type="button" class="assistente-parar" data-assist="parar" hidden>PARAR</button>' +
    '<button type="button" class="assistente-icone-botao" data-assist="expandir" aria-label="Abrir assistente em tela cheia" aria-pressed="false" title="Tela cheia">⛶</button>' +
    '<button type="button" class="assistente-icone-botao" data-assist="minimizar" aria-label="Minimizar o assistente">−</button>' +
    '<button type="button" class="assistente-icone-botao" data-assist="fechar" aria-label="Fechar o assistente">×</button>' +
    "</div>" +
    '<div class="assistente-mensagens" id="assistente-mensagens" aria-live="polite"></div>' +
    '<div class="assistente-sugestoes" id="assistente-chips" aria-label="Opções do passo atual"></div>' +
    '<form class="assistente-form" id="assistente-form">' +
    '<label class="sr-apenas" for="assistente-entrada">Digite sua resposta ou comando para o ALDO</label>' +
    '<input type="text" id="assistente-entrada" autocomplete="off" maxlength="600" placeholder="Responda ou peça: abrir planos…">' +
    '<button type="submit" class="btn btn-primario assistente-enviar">Enviar</button>' +
    "</form>";

  document.body.appendChild(botao);
  document.body.appendChild(painel);

  var mensagens = painel.querySelector("#assistente-mensagens");
  var chipsBox = painel.querySelector("#assistente-chips");
  var entrada = painel.querySelector("#assistente-entrada");
  var pararBtn = painel.querySelector('[data-assist="parar"]');
  var estado = ALDO.novoEstado();
  var saudou = false, timers = [];

  function adicionarMensagem(texto, quem) {
    var bolha = document.createElement("div");
    bolha.className = "assistente-msg " + quem;
    bolha.style.whiteSpace = "pre-line";
    bolha.textContent = texto;
    mensagens.appendChild(bolha);
    mensagens.scrollTop = mensagens.scrollHeight;
    return bolha;
  }
  function renderChips(chips) {
    chipsBox.innerHTML = "";
    (chips || []).slice(0, 6).forEach(function (texto) {
      var b = document.createElement("button");
      b.type = "button";
      b.textContent = texto;
      b.addEventListener("click", function () { enviar(texto); });
      chipsBox.appendChild(b);
    });
    pararBtn.hidden = !(estado.etapa && estado.etapa !== "abertura");
  }
  function destacar(el) {
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "center" });
    el.classList.add("assistente-destaque");
    setTimeout(function () { el.classList.remove("assistente-destaque"); }, 2400);
  }
  function executarAcao(acao) {
    if (!acao) return;
    if (acao.tipo === "link") {
      var a = document.createElement("a");
      a.href = acao.url; a.textContent = acao.rotulo || "Abrir";
      a.className = "btn btn-primario assistente-acao-link";
      if (/^https?:/.test(acao.url)) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
      var bolha = document.createElement("div");
      bolha.className = "assistente-msg bot";
      bolha.appendChild(a);
      mensagens.appendChild(bolha);
      mensagens.scrollTop = mensagens.scrollHeight;
      a.focus();
      return;
    }
    if (acao.tipo === "secao") { fechar(); destacar(document.getElementById(acao.id)); return; }
    if (acao.tipo === "topo") { fechar(); window.scrollTo({ top: 0, behavior: "smooth" }); return; }
    if (acao.tipo === "tela_cheia") { alternarTelaCheia(true); return; }
    if (acao.tipo === "minimizar") { fechar(); return; }
    if (acao.tipo === "cookies") {
      fechar();
      var pref = document.querySelector("[data-abrir-preferencias-cookies]");
      if (pref) pref.click();
      return;
    }
    if (acao.tipo === "menu") {
      fechar();
      var menu = document.querySelector(".menu-mobile-caixa");
      if (menu) { menu.open = !menu.open; destacar(menu); }
      return;
    }
    if (acao.tipo === "imprimir") { window.print(); return; }
    if (acao.tipo === "preencher_contato") {
      fechar();
      var campos = [["contato-nome", acao.dados.nome], ["contato-email", acao.dados.email],
                    ["contato-mensagem", acao.dados.mensagem]];
      var secao = document.getElementById("contato");
      if (secao) secao.scrollIntoView({ behavior: "smooth" });
      campos.forEach(function (par, i) {
        timers.push(setTimeout(function () {
          var campo = document.getElementById(par[0]);
          if (!campo) return;
          campo.focus(); campo.value = par[1] || "";
          campo.dispatchEvent(new Event("input", { bubbles: true }));
          destacar(campo);
        }, 500 * (i + 1)));
      });
      /* Aceite de privacidade NÃO é marcado pelo ALDO: quem aceita é a pessoa. */
      return;
    }
  }
  function mostrar(saidaObj) {
    adicionarMensagem(saidaObj.texto, "bot");
    renderChips(saidaObj.chips);
    executarAcao(saidaObj.acao);
  }
  function enviar(texto) {
    texto = String(texto || "").trim();
    if (!texto) return;
    adicionarMensagem(texto, "usuario");
    var digitando = document.createElement("div");
    digitando.className = "assistente-msg bot assistente-digitando";
    digitando.setAttribute("aria-label", "ALDO digitando");
    digitando.innerHTML = "<i></i><i></i><i></i>";
    mensagens.appendChild(digitando);
    mensagens.scrollTop = mensagens.scrollHeight;
    timers.push(setTimeout(function () {
      digitando.remove();
      mostrar(ALDO.processar(estado, texto));
    }, 450));
  }
  function abrir() {
    painel.hidden = false;
    botao.setAttribute("aria-expanded", "true");
    if (!saudou) { saudou = true; mostrar(ALDO.abertura(estado)); }
    entrada.focus();
  }
  function sairTelaCheia() {
    painel.classList.remove("tela-cheia");
    var btn = painel.querySelector('[data-assist="expandir"]');
    if (btn) { btn.setAttribute("aria-pressed", "false");
      btn.setAttribute("aria-label", "Abrir assistente em tela cheia"); btn.textContent = "⛶"; }
    if (document.fullscreenElement) document.exitFullscreen().catch(function () {});
  }
  function alternarTelaCheia(forcar) {
    if (painel.classList.contains("tela-cheia") && !forcar) { sairTelaCheia(); return; }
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
    if (!acao) return;
    var tipo = acao.getAttribute("data-assist");
    if (tipo === "expandir") alternarTelaCheia(false);
    else if (tipo === "parar") enviar("parar");
    else fechar();
  });
  painel.querySelector("#assistente-form").addEventListener("submit", function (evento) {
    evento.preventDefault();
    var texto = entrada.value.trim();
    if (!texto) return;
    entrada.value = "";
    enviar(texto);
  });
  document.addEventListener("keydown", function (evento) {
    if (evento.key !== "Escape" || painel.hidden) return;
    if (estado.etapa && estado.etapa !== "abertura") enviar("parar");
    else if (painel.classList.contains("tela-cheia")) sairTelaCheia();
    else fechar();
  });
})();
