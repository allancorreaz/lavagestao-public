# Checklist de landing page — LavaGestão (landing e entrega)

Checklist de landing page/entrega aplicado ao LavaGestão, item a item, com estado honesto:

- **Feito** — verificado ou definido na documentação/código entregue;
- **N/A** — não se aplica, com o motivo;
- **Pendência externa** — depende de Allan, de terceiro ou de conta/serviço externo;
- **Verificar na publicação** — previsto no projeto, mas só dá para confirmar com a página/sistema no ar; **não** está marcado como feito antes disso.

Contexto: produto em **desenvolvimento/homologação**; sistema Python/Django + SQLite (local/servidor Python); landing estática no **GitHub Pages gratuito**, **sem domínio próprio** neste projeto; **sem preços, sem depoimentos e sem métricas inventadas**; medição **desligada** (só após aceite e com token, quando houver).

**Rodapé padrão (todas as páginas):**
© 2026 Allan de Melo Correa · CNPJ 64.255.574/0001-93 / Itaguaí/RJ · dev@contatoallancorrea.com.br
Privacidade · Cookies · Preferências de cookies · Termos de uso · Projetos

## 1. Conteúdo e conversão

| Item | Estado | Motivo / observação |
|------|--------|---------------------|
| Título claro do que é o produto | Verificar na publicação | Título e proposta definidos na documentação; conferir na landing publicada. |
| CTA no topo da página | Verificar na publicação | CTA previsto (questionário/WhatsApp); conferir visibilidade sem rolar, no celular e no computador. |
| Questionário “Descubra se o sistema serve para você” recomendando plano | Verificar na publicação | Regras documentadas (Essencial/Profissional/Empresarial, sob consulta); testar o fluxo completo publicado. |
| Assistente por regras na landing (sem IA/LLM) | Verificar na publicação | Respostas por regras documentadas; testar perguntas frequentes e o “não sei responder”. |
| WhatsApp circular fixo no celular | Verificar na publicação | Botão flutuante previsto para (21) 97486-7618; conferir que não cobre conteúdo nem o banner de cookies. |
| Página de obrigado após contato/formulário | Verificar na publicação | Prevista; só vale se o formulário enviar de verdade ou disser claramente o que acontece (sem fingir envio). |
| FAQ | Feito (conteúdo) / verificar na publicação | Perguntas e respostas escritas no README público; conferir publicação e funcionamento no celular. |
| Depoimentos | N/A | Sem clientes/depoimentos reais para exibir; **não inventar**. Reavaliar quando houver depoimento real autorizado. |
| Métricas/números de resultado | N/A | Sem métricas reais do produto em homologação; **não inventar**. |
| Preços na página | N/A | Planos sob consulta, por decisão do produto; sem preço de vitrine. |
| Contato no rodapé | Feito (documentado) / verificar na publicação | Rodapé padrão acima + dev@contatoallancorrea.com.br e WhatsApp (21) 97486-7618; conferir em todas as páginas. |
| Página 404 própria | Verificar na publicação | Prevista com volta para a página inicial e contato; testar URL inexistente no GitHub Pages. |

## 2. Visual e celular

| Item | Estado | Motivo / observação |
|------|--------|---------------------|
| Identidade visual consistente | Feito (definida) / verificar na publicação | Grafite + verde; Space Grotesk, DM Sans, JetBrains Mono. Conferir aplicação real nas páginas. |
| Responsivo 320–1440 px | Verificar na publicação | Meta do projeto; testar 320, 375, 768, 1024 e 1440 px sem rolagem horizontal. |
| Alvos de toque ≥ 44 px | Verificar na publicação | Botões, links do menu, WhatsApp flutuante e banner de cookies. |
| Contraste de texto | Verificar na publicação | Conferir texto sobre grafite/verde e estados de foco; ajustar se reprovar. |
| Navegação por teclado e foco visível | Verificar na publicação | Tab por menu, questionário, assistente, formulário e banner; foco sempre visível. |
| Animações leves | Verificar na publicação | Apenas transições leves; respeitar `prefers-reduced-motion`; nada que trave celular simples. |
| Favicon | Verificar na publicação | Previsto na identidade do produto; conferir na aba do navegador e no atalho do celular. |
| Menus recolhíveis | Verificar na publicação | Previsto no app e na landing em telas pequenas; testar abrir/fechar por toque e teclado. |
| Imagens da interface (desktop/celular) | Pendência externa | `docs/imagens/dashboard-desktop.png` e `dashboard-celular.png` serão geradas a partir da interface real; não usar imagem de exemplo como se fosse o sistema. |

## 3. Velocidade

| Item | Estado | Motivo / observação |
|------|--------|---------------------|
| LCP ≤ 2,5 s (meta) | Verificar na publicação | É **meta**, não afirmação: medir com ferramenta (ex.: Lighthouse/PageSpeed) após publicar e registrar o resultado real. |
| Imagens leves e otimizadas | Verificar na publicação | Comprimir capturas e ilustrações; formatos modernos quando possível. |
| Dimensões de imagem declaradas | Verificar na publicação | `width`/`height` (ou proporção) em toda imagem, para não pular o layout (CLS). |
| CSS/JS mínimos, sem build pesado | Feito (arquitetura) | Templates Django + CSS/JS mínimo; landing estática leve no GitHub Pages. |
| Fontes sem bloquear a leitura | Verificar na publicação | Carregamento com `display=swap` e pesos só os usados. |

## 4. Google e IAs

| Item | Estado | Motivo / observação |
|------|--------|---------------------|
| `title` e meta description por página | Verificar na publicação | Únicos por página (início, privacidade, cookies, termos, obrigado, 404). |
| Um único H1 por página | Verificar na publicação | Hierarquia de títulos coerente nas demais seções. |
| Texto alternativo (`alt`) nas imagens | Verificar na publicação | Alt descritivo; imagem decorativa com alt vazio. |
| Open Graph e Twitter Cards | Verificar na publicação | Título, descrição e imagem de compartilhamento; testar a prévia do link. |
| `sitemap.xml` | Verificar na publicação | Gerar com as páginas públicas e conferir acesso pela URL publicada. |
| `robots.txt` (incl. robôs de IA) | Verificar na publicação | Permitir indexação do público e declarar a política para robôs de IA conforme decisão do Allan; nada interno indexável. |
| `llms.txt` | Verificar na publicação | Resumo honesto do produto para IAs, sem preço/depoimento inventado. |
| JSON-LD (dados estruturados) | Verificar na publicação | Organização/produto/FAQ apenas com dados reais; sem avaliação, preço ou depoimento inventados. |
| Google Meu Negócio | Pendência externa | Depende de conta/decisão do Allan/Allan; não criado por esta entrega. |
| Envio do sitemap ao Google (Search Console) | Pendência externa | Depende de conta e verificação de propriedade por Allan/Allan de Melo Correa. |
| Envio do sitemap ao Bing | Pendência externa | Allan não tem conta no Bing; nenhuma conta foi criada. |

## 5. Segurança

| Item | Estado | Motivo / observação |
|------|--------|---------------------|
| HTTPS | Feito (hospedagem) / verificar na publicação | GitHub Pages serve a landing em HTTPS; conferir o cadeado e links internos sem `http://`. |
| Cabeçalhos de segurança | Verificar na publicação | Conforme a hospedagem permitir: no GitHub Pages, o que a plataforma oferece (+ CSP via meta quando aplicável); no servidor Django, via configurações/middleware. Não prometer cabeçalho que a hospedagem não entrega. |
| Sem segredos no código/repositórios | Feito (regra) / verificar na publicação | `.gitignore` forte nos dois repositórios; segredos só por variável de ambiente. Varrer antes de publicar. |
| Formulário validado, com honeypot e tempo mínimo | Verificar na publicação | Validação no cliente e no servidor (quando houver); honeypot + tempo mínimo contra robôs. |
| Formulário sem fingir envio | Verificar na publicação | Ou envia de verdade pelo canal configurado, ou informa claramente a alternativa (ex.: WhatsApp/e-mail). Nunca “enviado com sucesso” sem enviar. |
| Antispam adicional | Verificar na publicação | Conforme o canal de envio escolhido; sem captcha que trave o usuário se honeypot/tempo mínimo bastarem. |
| Dependências auditadas | Verificar na publicação | Poucas dependências (Django); conferir versões e vulnerabilidades conhecidas antes de publicar/atualizar. |
| Arquivos internos inacessíveis (404) | Verificar na publicação | Nada de banco, backup, `.env` ou código do sistema na landing pública; testar URLs internas óbvias. |
| 2FA nas contas (GitHub etc.) | Pendência externa | Depende de Allan ativar nas contas dele. |
| Backup/exportação no sistema | Feito (documentado) / verificar na publicação | Exportação JSON completa + CSV por módulo e arquivo SQLite; testar exportar e reimportar. |
| Alerta de queda do site | Pendência externa | Depende de serviço/conta de monitoramento escolhidos por Allan/Allan de Melo Correa. |

## 6. Privacidade e lei

| Item | Estado | Motivo / observação |
|------|--------|---------------------|
| Página de Privacidade | Verificar na publicação | Prevista e ligada no rodapé; texto coerente com o que o site realmente coleta (quase nada, sem medição ativa). |
| Termos de uso | Verificar na publicação | Previstos e ligados no rodapé; status de homologação e planos sob consulta claros. |
| Página de Cookies | Verificar na publicação | Explica o que é usado e como mudar a escolha. |
| Banner de cookies com destaque igual | Verificar na publicação | Aceitar / Recusar / Personalizar com o mesmo destaque visual; sem empurrar o aceite. |
| Rastreamento só após aceite | Feito (decisão) / verificar na publicação | **Sem medição ativa** nesta entrega; se um dia houver, só carrega depois do aceite. |
| Formulário com dados mínimos | Verificar na publicação | Pedir só o necessário para responder (nome/contato/mensagem). |
| Registro de aceite com data/hora | Verificar na publicação | Quando houver aceite de cookies/termos, guardar a escolha com data/hora no navegador. |
| Logs por 6 meses | Pendência externa | Depende da hospedagem (GitHub Pages não entrega logs ao dono do site); registrar a limitação em vez de prometer. |
| Licenças de código aberto respeitadas | Feito (regra) | Django e demais dependências mantêm suas licenças; nenhum código de terceiro sem licença conhecida. |
| CNPJ e identificação no rodapé | Feito (documentado) / verificar na publicação | Rodapé padrão no topo deste checklist, em todas as páginas. |
| Desistência em 7 dias (venda futura) | N/A por ora | Não há venda online nesta entrega; incluir nos termos quando houver contratação/venda à distância. |

## 7. Entrega

| Item | Estado | Motivo / observação |
|------|--------|---------------------|
| Domínio próprio | N/A | Allan não tem domínio para este projeto; não comprar/registrar sem decisão dele. |
| Subdomínio gratuito | Feito (definido) / verificar na publicação | Landing em https://allancorreaz.github.io/lavagestao-public/ (GitHub Pages). |
| Sistema Django no GitHub Pages | N/A | GitHub Pages não executa Python; sistema roda local/servidor Python. Landing é estática, sem fingir o contrário. |
| Medição desligada, pronta sem token | Feito (decisão) | Nenhum token de medição ativo; estrutura só liga após aceite + token de Allan/Allan de Melo Correa. |
| Formulário e botões testados | Verificar na publicação | Testar CTA, WhatsApp, questionário, assistente, banner e formulário no celular e no computador. |
| Créditos/rodapé padrão | Feito (documentado) / verificar na publicação | Rodapé padrão do portfólio pessoal/Allan em todas as páginas (topo deste checklist). |
| Código nos repositórios de Allan | Feito (estrutura) | Privado `allancorreaz/lavagestao` (código completo) e público `allancorreaz/lavagestao-public` (vitrine). |
| Documentação entregue | Feito | README privado/público, `docs/ARQUITETURA.md`, `docs/IMPORTACAO.md`, `CHANGELOG.md` e este checklist. |
| Imagens reais da interface | Pendência externa | Gerar `dashboard-desktop.png` e `dashboard-celular.png` da interface real antes de divulgar. |

## Resultado final

**Aprovado com pendências externas** — no que depende de documentação, arquitetura e decisões do produto. Os itens marcados **“verificar na publicação”** só viram “Feito” depois de conferidos na landing/sistema no ar (celular e computador), e as **pendências externas** (imagens reais, Google Meu Negócio, Search Console, Bing — Allan não tem conta —, 2FA de Allan, alerta de queda e logs da hospedagem) dependem de Allan/Allan de Melo Correa ou de terceiros.

Nada aqui foi marcado como feito sem verificação, e nenhum preço, depoimento ou métrica foi inventado.

---

**Allan de Melo Correa** · dev@contatoallancorrea.com.br · WhatsApp (21) 97486-7618

© 2026 Allan de Melo Correa · CNPJ 64.255.574/0001-93 / Itaguaí/RJ · dev@contatoallancorrea.com.br
Privacidade · Cookies · Preferências de cookies · Termos de uso · Projetos
