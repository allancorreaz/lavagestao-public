# LavaGestão — gestão completa para o seu lava-jato

```text
╔══════════════════════════════════════════════════════════════╗
║  LAVAGESTÃO                                                  ║
║  Agenda, ordens de serviço, estoque e financeiro            ║
║  do seu lava-jato em um só lugar.                            ║
║                                                              ║
║  Status: em desenvolvimento / homologação                    ║
║  Allan de Melo Correa · dev@contatoallancorrea.com.br · WhatsApp (21) 97486-7618     ║
╚══════════════════════════════════════════════════════════════╝
```

- **Conheça o LavaGestão:** [ver a apresentação](https://allancorreaz.github.io/lavagestao-public/)
- **Teste o sistema (demonstração):** [abrir o sistema](https://lavagestao.vercel.app/)

![Dashboard do LavaGestão no computador](assets/imagens/dashboard-desktop.webp)

![Dashboard do LavaGestão no celular](assets/imagens/dashboard-celular.webp)

![Fila de lavagens do LavaGestão em tela cheia para TV](assets/imagens/fila-tv.webp)

![Página pública do cliente acompanhando a fila pelo celular via QR code](assets/imagens/fila-cliente-celular.webp)

![Assistente por regras do LavaGestão executando um comando no celular, com botão Parar visível](assets/imagens/assistente-celular.webp)

![Clientes sumidos do LavaGestão no celular, com WhatsApp de mensagem pronta](assets/imagens/sumidos-celular.webp)

![Sugestão de compra por necessidade do LavaGestão no celular](assets/imagens/compras-celular.webp)

![Planos de assinatura do lava-jato no celular, exemplo de demonstração criado pelo dono](assets/imagens/planos-celular.webp)

![Perfis de acesso do LavaGestão no celular, perfil local de demonstração](assets/imagens/perfis-celular.webp)

> As capturas acima são do sistema real em homologação, com dados de demonstração. A galeria completa, com legendas, está na [página inicial](https://allancorreaz.github.io/lavagestao-public/#telas).

## O que é o LavaGestão

O LavaGestão é o sistema de gestão de lava-jato do **Allan de Melo Correa**. Ele foi feito para acabar com o caderno, a planilha solta e o "depois eu lanço": agenda e fila de atendimento, ordens de serviço, clientes e veículos, estoque de produtos, contas a receber e a pagar, caixa do dia, comissões da equipe e relatórios — tudo conectado, no celular, no tablet ou no computador.

Por dentro, é um sistema **Python (Django + SQLite)**, com regras de negócio, importação de planilhas, relatórios, automações e assistente escritos em Python e cobertos por testes automatizados. A interface é responsiva (de 320 px a 1440 px), com menus recolhíveis e identidade visual grafite + verde, pensada para leitura rápida mesmo no movimento do pátio.

> **Status atual: em desenvolvimento / homologação.** Esta página é a apresentação pública do produto. O sistema roda em ambiente assistido (local/servidor Python) com dados de demonstração claramente marcados; a versão multiusuário na nuvem, com login por empresa, está no caminho futuro do produto — sem promessa de data. O GitHub Pages hospeda esta landing estática; ele não executa o sistema Django, e não fingimos o contrário.

## Descubra se o sistema serve para você

Na landing há um **questionário rápido — “Descubra se o sistema serve para você”**: algumas perguntas sobre o porte e a rotina do seu lava-jato (quantos carros por dia, tamanho da equipe, como controla estoque e contas hoje) e ele **recomenda o plano** mais adequado — Essencial, Profissional ou Empresarial. Sem cadastro forçado e sem preço escondido atrás de formulário: condições são sob consulta, direto com o Allan.

## Assistente por regras (sem IA)

O LavaGestão tem um **assistente por regras**, na landing e dentro do sistema:

- **Na landing:** responde as dúvidas frequentes sobre módulos, planos e funcionamento.
- **No sistema:** aceita comandos e perguntas respondidos com os **dados reais** da sua operação — contas vencendo, estoque baixo, faturamento do período e afins — e executa comandos mostrando na tela o que está fazendo (destaque pulsante, narração e botão **PARAR**), recurso em homologação.

É lógica determinística, não inteligência artificial generativa: **sem LLM**, sem resposta inventada e sem enviar seus dados para fora. Se ele não souber responder, ele diz que não sabe e aponta o caminho (módulo ou contato).

## Recursos novos em homologação (v1.2)

Junto com a base do sistema, estão sendo homologados:

- **Venda a prazo sem duplicar** — gera Contas a receber parcelado e vinculado à ordem.
- **Desconto padrão por cliente** — com limite de desconto por perfil de acesso e relatório de descontos.
- **Cotações e pedidos de compra** — marca, fornecedor e histórico de preço; recebimento parcial/total com entrada no estoque e uma conta a pagar. O **assistente de compra por necessidade** sugere o que e quanto comprar.
- **Clientes sumidos e aniversariantes** — quem não volta aparece na lista, com WhatsApp já com a mensagem pronta.
- **Perfis de acesso** — dono, gerente, recepção e lavador, com permissões conferidas no servidor. Nesta versão é **perfil local de demonstração**, ainda sem login multiusuário na nuvem.
- **Planos de assinatura do seu lava-jato** — criados por você, dono: nome, preço e lavagens definidos por você (não é preço do LavaGestão). Mensalidade automática em Contas a receber sem duplicar, saldo de lavagens, inadimplência podendo bloquear o saldo, assinantes e receita recorrente (MRR).
- **Agendamento opcional** — liga/desliga; pedido de horário pelo link público só se você liberar.
- **Assistente com comandos novos**, tutoriais e sugestões rápidas (chips) conforme a tela. Rodapé sempre no fim da página.

- **Fila para TV** — botão **Transmitir para TV** abre a fila em tela cheia para a televisão da recepção ou do pátio, com botão de voltar sempre visível.
- **Link do cliente com QR code** — cada lavagem tem um link público para o cliente acompanhar a posição na fila e o andamento pelo celular.
- **Metas semanal e mensal** — meta definida por você, com progresso acompanhado no painel.
- **Tempo por lavagem** — tempo previsto com contagem regressiva na fila e alerta visual de atraso.
- **Foto antes/depois (opcional)** — registro do veículo na entrada e na entrega, ligado à ordem de serviço.
- **Assistente que informa e executa** — dentro do sistema, o assistente por regras responde com os dados da operação e executa comandos mostrando na tela o que está fazendo: destaque pulsante, narração do passo e botão **PARAR** sempre visível.

Em qual plano cada recurso entra será confirmado pelo Allan antes de qualquer contratação — nada aqui é promessa de plano.

## Automações sob o seu controle

As tarefas repetitivas viram **automações por regras que você liga ou desliga** uma a uma, cada execução **registrada** para conferência. Exemplos: ordem a prazo gera conta a receber; concluir a ordem baixa o estoque pela ficha técnica; compra de fornecedor gera conta a pagar e entrada no estoque; contas fixas recorrem todo mês; estoque baixo gera alerta.

## Módulos

| Módulo | Para que serve |
|--------|----------------|
| **Dashboard** | O resumo do dia: atendimentos, faturamento, contas vencendo e estoque baixo. |
| **Agenda / Fila** | Fila de atendimento do dia por box; agendamento de horários opcional (liga/desliga), com pedido pelo link público só se o dono liberar. |
| **Ordens de serviço** | Da abertura à conclusão: serviços, responsável, desconto e forma de pagamento. |
| **Clientes** | Cadastro completo, desconto padrão, assinatura e tela de clientes sumidos/aniversariantes. |
| **Veículos** | Placa, modelo, marca, cor e tipo, ligados ao dono. |
| **Serviços e pacotes** | Seu catálogo com preço, duração e os produtos que cada serviço consome. |
| **Estoque de produtos** | Saldo, entradas e saídas, alerta de mínimo e custo de produto por lavagem. |
| **Fornecedores e compras** | Cotações e pedidos com marca/fornecedor/histórico de preço; recebimento vira entrada no estoque e uma conta a pagar. Sugestão de compra por necessidade. |
| **Contas a receber** | Parcelas da venda a prazo sem duplicar, mensalidade de assinantes, baixa parcial, inadimplência e lembrete pelo WhatsApp. |
| **Contas a pagar** | Aluguel, água, luz, internet, produtos, funcionários e DAS, com recorrência mensal. |
| **Caixa / fluxo** | Pix, cartão e dinheiro, com fechamento do dia. |
| **Funcionários e comissões** | Equipe e percentual de comissão de cada um. |
| **Relatórios** | Por período, serviço e funcionário, DRE simples, descontos, assinantes/MRR e exportação em CSV. |
| **Configurações** | Empresa, horários, boxes, automações e backup completo dos dados. |
| **Ajuda / FAQ interno** | Orientações de uso dentro do próprio sistema. |
| **Planos de assinatura do lava-jato** | Planos que você cria e vende aos seus clientes, com mensalidade, saldo de lavagens e MRR. |
| **Perfis de acesso** | Dono, gerente, recepção e lavador com permissões no servidor (perfil local de demonstração). |

## Como funciona

1. **Agende ou receba o carro** — pela agenda/fila, informando cliente, veículo, serviço e box.
2. **Abra a ordem de serviço** — escolha os serviços e o responsável; o valor é montado a partir do catálogo.
3. **Conclua a lavagem** — o sistema baixa do estoque os produtos da ficha técnica de cada serviço (shampoo, cera, pretinho etc. nas quantidades cadastradas).
4. **Receba** — à vista no caixa (Pix, cartão ou dinheiro) ou a prazo: ordem a prazo gera Contas a receber parcelado e vinculado, sem duplicar, com lembrete por WhatsApp.
5. **Acompanhe** — dashboard e relatórios mostram faturamento, despesas, comissões e o que está vencendo, sem depender de planilha.

E para começar sem digitar tudo de novo: o LavaGestão **importa CSV** (clientes, veículos, serviços, produtos, contas e mais) e **exporta** backup completo em JSON e relatórios em CSV. Seus dados não ficam presos.

## Planos

Condições e valores **sob consulta** — faça o questionário na landing ou fale com o Allan para o plano certo para o tamanho da sua operação:

| Plano | Indicado para |
|-------|---------------|
| **Essencial** | Lava-jato que está saindo do caderno e quer organizar agenda, ordens e caixa. |
| **Profissional** | Operação com equipe, estoque controlado e financeiro completo (receber/pagar). |
| **Empresarial** | Quem precisa de relatórios avançados, comissões e acompanhamento gerencial próximo. |

> Sem preço de vitrine: o valor depende do porte e do acompanhamento contratado. Chame no WhatsApp (21) 97486-7618 ou escreva para dev@contatoallancorrea.com.br. Os recursos novos da v1.2 estão em homologação, com alocação por plano a confirmar. E não confunda: os planos de assinatura que você vende aos clientes do seu lava-jato são criados por você, com nome e preço seus — não são preço do LavaGestão.

## Perguntas frequentes

**1. Como conheço o sistema?**
Pela landing pública e falando com o Allan: ele apresenta o sistema em homologação assistida, com dados de demonstração marcados, e o questionário da página já recomenda o plano para o seu porte.

**2. Os dados de demonstração são reais?**
Não. São dados de exemplo, claramente marcados como demonstração, para conhecer os módulos. Dá para restaurar a demonstração ou limpar tudo nas Configurações.

**3. Onde ficam os meus dados?**
Nesta versão, em banco SQLite no computador/servidor onde o sistema roda, com exportação de backup (JSON) e por módulo (CSV). A versão na nuvem, multiusuário e com login por empresa, é o caminho futuro do produto.

**4. Consigo importar minha planilha atual?**
Sim. Cada módulo aceita importação CSV com cabeçalho (clientes, veículos, serviços, produtos, fornecedores, funcionários, agenda, ordens, receber, pagar, caixa e compras), com validação e erro apontado por linha.

**5. Como o estoque é baixado?**
Cada serviço tem uma ficha técnica com os produtos e quantidades que consome. Ao concluir a ordem de serviço, o sistema baixa esses produtos do estoque e você enxerga o custo de produto por lavagem. Saldo baixo gera alerta.

**6. E cliente que paga depois?**
Ordem a prazo gera conta a receber automaticamente, com parcelas, baixa parcial quando ele paga um pedaço e controle de inadimplência. O lembrete de cobrança abre direto no WhatsApp do cliente.

**7. O assistente é inteligência artificial?**
Não. É um assistente **por regras**, sem LLM: respostas determinísticas a partir das suas perguntas e, dentro do sistema, dos seus dados reais. Ele não inventa resposta nem envia dados para fora.

**8. As automações posso desligar?**
Sim. Cada automação é ligável/desligável individualmente nas Configurações, e cada execução fica registrada para você conferir o que o sistema fez sozinho.

**9. Quanto custa?**
Os planos Essencial, Profissional e Empresarial são sob consulta, conforme o porte da operação. Faça o questionário na landing ou fale com o Allan pelo WhatsApp (21) 97486-7618 ou dev@contatoallancorrea.com.br.

**10. Já emite nota fiscal?**
Ainda não. NF-e/NFS-e e integração de pagamentos estão no caminho futuro do produto, depois da homologação da base do sistema. Preferimos entregar cada etapa testada a prometer o que ainda não funciona.

**11. Os planos de assinatura são do LavaGestão ou do meu lava-jato?**
Do seu lava-jato: você cria os planos e define nome, preço e lavagens do mês. O sistema lança a mensalidade em Contas a receber sem duplicar, controla o saldo de lavagens, pode bloquear o saldo de quem ficar inadimplente e mostra assinantes e receita recorrente (MRR).

**12. Posso desligar o agendamento?**
Pode: o agendamento é opcional (liga/desliga) e a rotina pode ficar só na fila de chegada. Ligado, e só se você liberar, o cliente pede horário pelo link público.

**13. Como funcionam cotação, pedido de compra e desconto por cliente?**
A cotação compara marca e fornecedor pelo histórico de preço e vira pedido; o recebimento parcial/total entra no estoque e gera uma conta a pagar. O desconto padrão por cliente é aplicado na ordem, com limite por perfil e relatório. Clientes sumidos aparecem com WhatsApp pronto, e os perfis dono/gerente/recepção/lavador têm permissões no servidor (perfil local de demonstração nesta versão).

**14. Posso desistir e pedir reembolso?**
Hoje o LavaGestão está em homologação, com planos sob consulta — nenhum pagamento é solicitado pelo site. Para uma contratação paga futura, já está nos termos de uso: desistência em até **7 dias corridos** em contratação fora do estabelecimento (art. 49 do Código de Defesa do Consumidor), pedindo por dev@contatoallancorrea.com.br ou pelo WhatsApp (21) 97486-7618, com devolução dos valores pagos pelo mesmo meio de pagamento. Antes de encerrar, você exporta seus dados (backup completo e CSV por módulo); depois da exportação, eles são excluídos, restando apenas os registros que a lei obriga a guardar. Depois dos 7 dias, o cancelamento pode ser pedido a qualquer momento, sem multa de fidelidade nesta estrutura prevista, com acesso até o fim do período já pago.

## Sobre este repositório

Este é o repositório **público de apresentação** do LavaGestão: a landing page, o questionário de recomendação de plano e o assistente por regras da página. O **código-fonte completo** do sistema (Django/Python) fica no repositório privado do Allan. Nada aqui expõe dados de clientes, preços internos ou segredos.

O estado da entrega, item a item, está em [checklist de entrega](CHECKLIST.md).

## Contato

**Allan de Melo Correa** — desenvolvedor full-stack

- E-mail: dev@contatoallancorrea.com.br
- WhatsApp: (21) 97486-7618
- Apresentação: [ver a página do LavaGestão](https://allancorreaz.github.io/lavagestao-public/)
- Sistema (demonstração): [abrir o sistema](https://lavagestao.vercel.app/)

---

© 2026 Allan de Melo Correa · CNPJ 64.255.574/0001-93 / Itaguaí/RJ · dev@contatoallancorrea.com.br
Privacidade · Cookies · Preferências de cookies · Termos de uso · Projetos
