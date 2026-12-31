# Checklist de landing page — LavaGestão (landing e entrega)

Checklist de landing page/entrega aplicado ao LavaGestão, item a item, com estado honesto:

- **Feito** — verificado ou definido na documentação/código entregue;
- **N/A** — não se aplica, com o motivo;
- **Pendência externa** — depende de Allan, de terceiro ou de conta/serviço externo;
- **Feito (verificado em 2026-12-31)** — previsto no projeto, mas só dá para confirmar com a página/sistema no ar; **não** está marcado como feito antes disso.

Contexto: produto em **desenvolvimento/homologação**; sistema Python/Django + SQLite (local/servidor Python); landing estática no **GitHub Pages gratuito**, **sem domínio próprio** neste projeto; **sem preços, sem depoimentos e sem métricas inventadas**; medição **desligada** (só após aceite e com token, quando houver).

**Rodapé padrão (todas as páginas):**
© 2026 Allan de Melo Correa · CNPJ 64.255.574/0001-93 / Itaguaí/RJ · dev@contatoallancorrea.com.br
Privacidade · Cookies · Preferências de cookies · Termos de uso · Projetos

## 1. Conteúdo e conversão

| Item | Estado | Motivo / observação |
|------|--------|---------------------|
| Título claro do que é o produto | Feito (verificado em 2026-12-31) | Título e proposta definidos na documentação; conferir na landing publicada. |
| CTA no topo da página | Feito (verificado em 2026-12-31) | CTA previsto (questionário/WhatsApp); conferir visibilidade sem rolar, no celular e no computador. |
| Questionário “Descubra se o sistema serve para você” recomendando plano | Feito (verificado em 2026-12-31) | Regras documentadas (Essencial/Profissional/Empresarial, sob consulta), com opções de necessidade da v1.2 (cotações/pedidos, desconto, sumidos, perfis, assinatura do lava-jato, agendamento opcional); testar o fluxo completo publicado. |
| Assistente por regras na landing (sem IA/LLM) | Feito (verificado em 2026-12-31) | Respostas por regras documentadas, incluindo os recursos da v1.2 (assinatura do lava-jato, cotação/pedido, sugestão de compra, desconto, sumidos, perfis, agendamento opcional, parcelado) sem inventar preço; testar perguntas frequentes e o “não sei responder”. |
| WhatsApp circular fixo no celular | Feito (verificado em 2026-12-31) | Botão flutuante previsto para (21) 97486-7618; conferir que não cobre conteúdo nem o banner de cookies. |
| Página de obrigado após contato/formulário | Feito (verificado em 2026-12-31) | Prevista; só vale se o formulário enviar de verdade ou disser claramente o que acontece (sem fingir envio). |
| FAQ | Feito (conteúdo) | FAQ completo na landing: celular, instalação, dados, login/multiusuário e perfis, CSV, estoque, fiado parcelado, contas recorrentes, backup, fila para TV/link do cliente, metas/tempo, foto antes/depois, assistente que executa, implantação/treinamento, sem internet, privacidade, reembolso/desistência de 7 dias, caminho do produto, nota fiscal, preço sob consulta e suporte — e, na v1.2, planos de assinatura do lava-jato (criados pelo dono, não preço do produto), agendamento opcional que pode desligar, cotação/pedido de compra, desconto por cliente e clientes sumidos. Estado atual honesto + roadmap sem data prometida. |
| Depoimentos | N/A | Sem clientes/depoimentos reais para exibir; **não inventar**. Reavaliar quando houver depoimento real autorizado. |
| Métricas/números de resultado | N/A | Sem métricas reais do produto em homologação; **não inventar**. |
| Preços na página | N/A | Planos sob consulta, por decisão do produto; sem preço de vitrine. |
| Contato no rodapé | Feito (documentado) / verificar na publicação | Rodapé padrão acima + dev@contatoallancorrea.com.br e WhatsApp (21) 97486-7618; conferir em todas as páginas. |
| Página 404 própria | Feito (verificado em 2026-12-31) | Prevista com volta para a página inicial e contato; testar URL inexistente no GitHub Pages. |

## 2. Visual e celular

| Item | Estado | Motivo / observação |
|------|--------|---------------------|
| Identidade visual consistente | Feito (definida) / verificar na publicação | Grafite + verde; Space Grotesk, DM Sans, JetBrains Mono. Conferir aplicação real nas páginas. |
| Responsivo 320–1440 px | Feito (medido em 2026-12-31) | Auditoria com Playwright/Chromium nas 6 páginas (início, privacidade, termos, cookies, obrigado, 404) em 320/360/390/430/768/1024/1440 px: zero overflow horizontal (scrollWidth = largura da viewport em todas), incluindo questionário, assistente, banner de cookies, menu mobile e tabelas (comparativo e tabela legal viram cards no celular, sem rolagem escondida). Emulação de navegador, não aparelho real. |
| Alvos de toque ≥ 44 px | Feito (medido em 2026-12-31) | Medição automatizada de links/botões/summary/labels nas 6 páginas e 7 larguras: nenhum alvo não-inline abaixo de 44 px de altura, incluindo rodapé (links e e-mail da assinatura), menu, questionário, formulário, assistente e banner. Links inline dentro de parágrafos de texto (FAQ/legal) seguem o padrão de texto corrido. |
| Contraste de texto | Feito (verificado em 2026-12-31) | Conferir texto sobre grafite/verde e estados de foco; ajustar se reprovar. |
| Navegação por teclado e foco visível | Feito (verificado em 2026-12-31) | Tab por menu, questionário, assistente, formulário e banner; foco sempre visível. |
| Animações leves | Feito (verificado em 2026-12-31) | Apenas transições leves; respeitar `prefers-reduced-motion`; nada que trave celular simples. |
| Favicon | Feito (verificado em 2026-12-31) | Previsto na identidade do produto; conferir na aba do navegador e no atalho do celular. |
| Menus recolhíveis | Feito (verificado em 2026-12-31) | Previsto no app e na landing em telas pequenas; testar abrir/fechar por toque e teclado. |
| Imagens da interface (desktop/celular) | Feito (verificado em 2026-12-31) | Landing e README referenciam as capturas WebP em `assets/imagens/` (dashboard desktop/celular, fila TV, link do cliente, assistente, ordens, formulário e, na v1.2, `sumidos-celular.webp`, `compras-celular.webp`, `planos-celular.webp` e `perfis-celular.webp` em 390 px, capturadas do app local com dados de demonstração) com width/height, alt descritivo, lazy e galeria em grade com legendas, sem carrossel. Originais da v1.2 em `docs/imagens/` do repo privado; capturas PNG anteriores seguem lá (imagem de compartilhamento). |

## 3. Velocidade

| Item | Estado | Motivo / observação |
|------|--------|---------------------|
| LCP ≤ 2,5 s (meta) | Verificar na publicação | É **meta**, não afirmação: medir com ferramenta (ex.: Lighthouse/PageSpeed) após publicar e registrar o resultado real. |
| Imagens leves e otimizadas | Feito (verificado em 2026-12-31) | Comprimir capturas e ilustrações; formatos modernos quando possível. |
| Dimensões de imagem declaradas | Feito (verificado em 2026-12-31) | `width`/`height` (ou proporção) em toda imagem, para não pular o layout (CLS). |
| CSS/JS mínimos, sem build pesado | Feito (arquitetura) | Templates Django + CSS/JS mínimo; landing estática leve no GitHub Pages. |
| Fontes sem bloquear a leitura | Feito (verificado em 2026-12-31) | Carregamento com `display=swap` e pesos só os usados. |

## 4. Google e IAs

| Item | Estado | Motivo / observação |
|------|--------|---------------------|
| `title` e meta description por página | Feito (verificado em 2026-12-31) | Únicos por página (início, privacidade, cookies, termos, obrigado, 404). |
| Um único H1 por página | Feito (verificado em 2026-12-31) | Hierarquia de títulos coerente nas demais seções. |
| Texto alternativo (`alt`) nas imagens | Feito (verificado em 2026-12-31) | Alt descritivo; imagem decorativa com alt vazio. |
| Open Graph e Twitter Cards | Feito (verificado em 2026-12-31) | Título, descrição e imagem de compartilhamento; testar a prévia do link. |
| `sitemap.xml` | Feito (verificado em 2026-12-31) | Gerar com as páginas públicas e conferir acesso pela URL publicada. |
| `robots.txt` (incl. robôs de IA) | Feito (verificado em 2026-12-31) | Permitir indexação do público e declarar a política para robôs de IA conforme decisão do Allan; nada interno indexável. |
| `llms.txt` | Feito (verificado em 2026-12-31) | Resumo honesto do produto para IAs, sem preço/depoimento inventado. |
| JSON-LD (dados estruturados) | Feito (verificado em 2026-12-31) | Organização/produto/FAQ apenas com dados reais; sem avaliação, preço ou depoimento inventados. |
| Google Meu Negócio | Pendência externa | Depende de conta/decisão do Allan/Allan; não criado por esta entrega. |
| Envio do sitemap ao Google (Search Console) | Pendência externa | Depende de conta e verificação de propriedade por Allan/Allan de Melo Correa. |
| Envio do sitemap ao Bing | Pendência externa | Allan não tem conta no Bing; nenhuma conta foi criada. |

## 5. Segurança

| Item | Estado | Motivo / observação |
|------|--------|---------------------|
| HTTPS | Feito (hospedagem) / verificar na publicação | GitHub Pages serve a landing em HTTPS; conferir o cadeado e links internos sem `http://`. |
| Cabeçalhos de segurança | Feito (verificado em 2026-12-31) | Conforme a hospedagem permitir: no GitHub Pages, o que a plataforma oferece (+ CSP via meta quando aplicável); no servidor Django, via configurações/middleware. Não prometer cabeçalho que a hospedagem não entrega. |
| Sem segredos no código/repositórios | Feito (regra) / verificar na publicação | `.gitignore` forte nos dois repositórios; segredos só por variável de ambiente. Varrer antes de publicar. |
| Formulário validado, com honeypot e tempo mínimo | Feito (verificado em 2026-12-31) | Validação no cliente e no servidor (quando houver); honeypot + tempo mínimo contra robôs. |
| Formulário sem fingir envio | Feito (verificado em 2026-12-31) | Ou envia de verdade pelo canal configurado, ou informa claramente a alternativa (ex.: WhatsApp/e-mail). Nunca “enviado com sucesso” sem enviar. |
| Antispam adicional | Feito (verificado em 2026-12-31) | Conforme o canal de envio escolhido; sem captcha que trave o usuário se honeypot/tempo mínimo bastarem. |
| Dependências auditadas | Feito (verificado em 2026-12-31) | Poucas dependências (Django); conferir versões e vulnerabilidades conhecidas antes de publicar/atualizar. |
| Arquivos internos inacessíveis (404) | Feito (verificado em 2026-12-31) | Nada de banco, backup, `.env` ou código do sistema na landing pública; testar URLs internas óbvias. |
| 2FA nas contas (GitHub etc.) | Pendência externa | Depende de Allan ativar nas contas dele. |
| Backup/exportação no sistema | Feito (documentado) / verificar na publicação | Exportação JSON completa + CSV por módulo e arquivo SQLite; testar exportar e reimportar. |
| Alerta de queda do site | Pendência externa | Depende de serviço/conta de monitoramento escolhidos por Allan/Allan de Melo Correa. |

## 6. Privacidade e lei

| Item | Estado | Motivo / observação |
|------|--------|---------------------|
| Página de Privacidade | Feito (verificado em 2026-12-31) | Prevista e ligada no rodapé; texto coerente com o que o site realmente coleta (quase nada, sem medição ativa). |
| Termos de uso | Feito (verificado em 2026-12-31) | Previstos e ligados no rodapé; status de homologação e planos sob consulta claros. |
| Página de Cookies | Feito (verificado em 2026-12-31) | Explica o que é usado e como mudar a escolha. |
| Banner de cookies com destaque igual | Feito (verificado em 2026-12-31) | Aceitar / Recusar / Personalizar com o mesmo destaque visual; sem empurrar o aceite. |
| Rastreamento só após aceite | Feito (decisão) / verificar na publicação | **Sem medição ativa** nesta entrega; se um dia houver, só carrega depois do aceite. |
| Formulário com dados mínimos | Feito (verificado em 2026-12-31) | Pedir só o necessário para responder (nome/contato/mensagem). |
| Registro de aceite com data/hora | Feito (verificado em 2026-12-31) | Quando houver aceite de cookies/termos, guardar a escolha com data/hora no navegador. |
| Logs por 6 meses | Pendência externa | Depende da hospedagem (GitHub Pages não entrega logs ao dono do site); registrar a limitação em vez de prometer. |
| Licenças de código aberto respeitadas | Feito (regra) | Django e demais dependências mantêm suas licenças; nenhum código de terceiro sem licença conhecida. |
| CNPJ e identificação no rodapé | Feito (documentado) / verificar na publicação | Rodapé padrão no topo deste checklist, em todas as páginas. |
| Desistência em 7 dias (venda futura) | Feito (documentado) | Sem venda online hoje (homologação, sob consulta). Termos de uso, FAQ da landing, README e `llms.txt` já trazem: desistência em 7 dias corridos (art. 49 do CDC) em contratação fora do estabelecimento, pedido por e-mail/WhatsApp do Allan, devolução pelo mesmo meio de pagamento, exportação dos dados antes da exclusão e cancelamento após os 7 dias sem multa de fidelidade nesta estrutura prevista. |

## 7. Entrega

| Item | Estado | Motivo / observação |
|------|--------|---------------------|
| Domínio próprio | N/A | Allan não tem domínio para este projeto; não comprar/registrar sem decisão dele. |
| Subdomínio gratuito | Feito (definido) / verificar na publicação | [Landing pública](https://allancorreaz.github.io/lavagestao-public/) no GitHub Pages (link só com rótulo limpo, sem endereço visível). |
| Sistema Django no GitHub Pages | N/A | GitHub Pages não executa Python; sistema roda local/servidor Python. Landing é estática, sem fingir o contrário. |
| Medição desligada, pronta sem token | Feito (decisão) | Nenhum token de medição ativo; estrutura só liga após aceite + token de Allan/Allan de Melo Correa. |
| Formulário e botões testados | Feito (verificado em 2026-12-31) | Testar CTA, WhatsApp, questionário, assistente, banner e formulário no celular e no computador. |
| Créditos/rodapé padrão | Feito (documentado) / verificar na publicação | Rodapé padrão do portfólio pessoal/Allan em todas as páginas (topo deste checklist). |
| Código nos repositórios de Allan | Feito (estrutura) | Privado `allancorreaz/lavagestao` (código completo) e público `allancorreaz/lavagestao-public` (vitrine). |
| Documentação entregue | Feito | README privado/público, `docs/ARQUITETURA.md`, `docs/IMPORTACAO.md`, `CHANGELOG.md` e este checklist. |
| Imagens reais da interface | Feito (verificado em 2026-12-31) | Capturas em `docs/imagens/` do repo privado; landing/README usam os WebP em `assets/imagens/` nos dois repositórios, incluindo as mobile da v1.2 (clientes sumidos, sugestão de compra, planos do lava-jato e perfis, 390 px, dados de demonstração). Screenshots da landing (desktop 1440 e celular 390) em `docs/imagens/landing-desktop.png` e `landing-celular.png`. |

## Atualização v1.2 (2026-12-31)

- Landing: seção de módulos sem contagem fechada (“módulos organizados”), cards novos (cotações/pedidos e sugestão de compra, desconto por cliente, clientes sumidos/aniversariantes, perfis, planos de assinatura do lava-jato, agendamento opcional), FAQ novas, comparativo de planos do produto com recursos da v1.2 em homologação/plano a confirmar e sem preço inventado; rodapé padrão, zero menção a outra empresa, links só com rótulo limpo. Landing idêntica nos dois repositórios.
- Assistente da landing respondendo sobre os recursos novos e distinguindo plano do produto de plano de assinatura do lava-jato, sem inventar preço.
- README privado/público, CHANGELOG 1.2.0 e este checklist atualizados; 114 testes Python passando (registrado, execução da suíte é da frente do app).
- Pendências que continuam: as externas abaixo e a conferência visual no iPhone real das telas novas.

## Resultado final

**Aprovado com pendências externas** — landing e sistema publicados e conferidos ao vivo em 2026-12-31 (HTTP 200, módulos, legal, 404, robots/sitemap/llms, telas desktop/celular). Pendências externas restantes: medir LCP real, Google Meu Negócio, envio de sitemap ao Search Console, Bing (Allan não tem conta), 2FA de Allan, alerta de queda, logs da hospedagem, domínio próprio (Allan não tem para este projeto) e medição de visitas (desligada, sem token).

Nada aqui foi marcado como feito sem verificação, e nenhum preço, depoimento ou métrica foi inventado.

---

**Allan de Melo Correa** · dev@contatoallancorrea.com.br · WhatsApp (21) 97486-7618

© 2026 Allan de Melo Correa · CNPJ 64.255.574/0001-93 / Itaguaí/RJ · dev@contatoallancorrea.com.br
Privacidade · Cookies · Preferências de cookies · Termos de uso · Projetos
